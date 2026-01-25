
import os
import time
import json
from datetime import datetime, timedelta
from typing import List, Dict, Any

import ee
from flask import Flask, request, jsonify
from flask_cors import CORS

# ================== CONFIG (same as original, tuned for API) ==================
EE_PROJECT = os.environ.get("EE_PROJECT", "krishi-darpan-471917")
EE_SA_EMAIL = os.environ.get("EE_SA_EMAIL")   # optional service account email
EE_KEY_FILE = os.environ.get("EE_KEY_FILE")   # optional service account JSON path

SAMPLE_SCALE_M = int(os.environ.get("SAMPLE_SCALE_M", 1000))
DEFAULT_RADIUS_M = int(os.environ.get("DEFAULT_RADIUS_M", 2000))
IST_OFFSET = timedelta(hours=5, minutes=30)

# VI windows (S2 first, then MODIS daily)
NEAR_S2_DAYS    = int(os.environ.get("NEAR_S2_DAYS", 8))
NEAR_MODIS_DAYS = int(os.environ.get("NEAR_MODIS_DAYS", 3))

# Wider windows for weather & LST (to avoid nulls)
NEAR_ERA5_DAYS  = int(os.environ.get("NEAR_ERA5_DAYS", 10))
NEAR_RAIN_DAYS  = int(os.environ.get("NEAR_RAIN_DAYS", 10))
NEAR_LST_DAYS   = int(os.environ.get("NEAR_LST_DAYS", 10))

ERA5_MIN_HOURS  = int(os.environ.get("ERA5_MIN_HOURS", 6))    # accept if ≥6 hourly frames
INCLUDE_LST     = True
VERBOSE         = os.environ.get("VERBOSE", "True").lower() in ("1","true","yes")

GETINFO_SLEEP = float(os.environ.get("GETINFO_SLEEP", 0.1))
GETINFO_RETRIES = int(os.environ.get("GETINFO_RETRIES", 3))
MISSING_VAL = None  # we'll encode missing attributes as null in JSON

# ================== EE init ==================
def ee_initialize():
    # prefer service account if provided (recommended for server deployments)
    try:
        if EE_SA_EMAIL and EE_KEY_FILE and os.path.exists(EE_KEY_FILE):
            creds = ee.ServiceAccountCredentials(EE_SA_EMAIL, EE_KEY_FILE)
            ee.Initialize(credentials=creds, project=EE_PROJECT)
        else:
            ee.Initialize(project=EE_PROJECT)
    except Exception as ex:
        raise RuntimeError(f"Failed to initialize Earth Engine: {ex}")

# call once at startup
ee_initialize()

# ================== time helpers ==================
def ist_day_utc_bounds(date_str: str):
    d_ist = datetime.fromisoformat(date_str)
    start_ist = d_ist.replace(hour=0, minute=0, second=0, microsecond=0)
    end_ist   = start_ist + timedelta(days=1)
    start_utc = start_ist - IST_OFFSET
    end_utc   = end_ist   - IST_OFFSET
    return start_utc.isoformat() + "Z", end_utc.isoformat() + "Z"

def iso_date_only(dt: datetime):
    return dt.strftime("%Y-%m-%d")

def neighbor_offsets_earliest(n: int):
    # return offsets in chronological order from -n .. +n (earliest first)
    return list(range(-n, n+1))

# robust small getInfo wrapper with retries (used for some synchronous checks)
def getinfo_safe(obj, retries=GETINFO_RETRIES, base_wait=0.5):
    last = None
    for attempt in range(1, retries+1):
        try:
            return obj.getInfo()
        except Exception as ex:
            last = ex
            wait = base_wait * (2 ** (attempt-1))
            if VERBOSE: print(f" getInfo attempt {attempt} failed: {ex}; sleep {wait:.1f}s")
            time.sleep(wait)
    raise RuntimeError(f"getInfo failed after {retries} attempts: {last}")

# ================== geometry ==================
def make_region(lon: float, lat: float, radius_m: int):
    return ee.Geometry.Point([lon, lat]).buffer(radius_m)

# ================== Sentinel-2: NDVI, EVI, NDWI ==================
def s2_collection(region, start_iso, end_iso):
    return (ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
            .filterBounds(region)
            .filterDate(start_iso, end_iso)
            .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 50)))

def s2_mask_and_indices(img):
    """
    Server-side safe: works as a mapped function (no getInfo).
    Applies QA60 cloud mask if QA60 exists, otherwise proceeds without QA mask.
    Scales reflectances to 0..1 and computes ndvi,evi,ndwi.
    """
    # server-side test for presence of QA60 band (returns an ee.Boolean)
    has_qa = img.bandNames().contains("QA60")

    # define the mask computation as a server-side image (works even if QA60 missing)
    def masked_version():
        qa = img.select("QA60")
        cloud_bit = 1 << 10
        cirrus_bit = 1 << 11
        mask = qa.bitwiseAnd(cloud_bit).eq(0).And(qa.bitwiseAnd(cirrus_bit).eq(0))
        return img.updateMask(mask).divide(10000.0)

    def unmasked_version():
        return img.divide(10000.0)

    # ee.Algorithms.If returns either branch as a server-side object; wrap in ee.Image
    scaled = ee.Image(ee.Algorithms.If(has_qa, masked_version(), unmasked_version()))

    # compute VIs using safe server-side arithmetic
    ndvi = scaled.normalizedDifference(["B8", "B4"]).rename("ndvi")
    evi = ee.Image(2.5).multiply(scaled.select("B8").subtract(scaled.select("B4"))).divide(
        scaled.select("B8").add(scaled.select("B4").multiply(6.0)).subtract(scaled.select("B2").multiply(7.5)).add(1.0)
    ).rename("evi")
    ndwi = scaled.normalizedDifference(["B3", "B8"]).rename("ndwi")

    return scaled.addBands([ndvi, evi, ndwi])

def try_s2_vi_for_day(date_str: str, region) -> Dict[str, Any]:
    start_iso, end_iso = ist_day_utc_bounds(date_str)
    coll = s2_collection(region, start_iso, end_iso).map(s2_mask_and_indices)
    size = coll.size().getInfo()
    if size == 0:
        return None
    img  = coll.median().select(["ndvi","evi","ndwi"])
    vals = img.reduceRegion(ee.Reducer.mean(), region, scale=SAMPLE_SCALE_M, bestEffort=True, maxPixels=1e8)
    vals_info = vals.getInfo()
    if vals_info and vals_info.get("ndvi") is not None:
        if VERBOSE: print(f"[VI] Using S2 on {date_str}")
        return {"ndvi": vals_info.get("ndvi"), "evi": vals_info.get("evi"),
                "ndwi": vals_info.get("ndwi"), "date": date_str, "source": "S2"}
    return None

# ================== MODIS MOD09GA (fallback): NDVI, EVI, NDWI ==================
def modis_vi_for_day(date_str: str, region):
    start = ee.Date(date_str); end = start.advance(1, "day")
    coll = (ee.ImageCollection("MODIS/061/MOD09GA")
            .filterBounds(region).filterDate(start, end)
            .select(["sur_refl_b01","sur_refl_b02","sur_refl_b03","sur_refl_b04"]))
    size = coll.size().getInfo()
    if size == 0:
        return None
    # mosaic -> rename bands to consistent names: red, nir, blue, green
    img = coll.mosaic().multiply(0.0001).rename(["red","nir","blue","green"])
    ndvi = img.normalizedDifference(["nir","red"]).rename("ndvi")
    evi  = ee.Image(2.5).multiply(img.select("nir").subtract(img.select("red"))).divide(
        img.select("nir").add(img.select("red").multiply(6.0)).subtract(img.select("blue").multiply(7.5)).add(1.0)
    ).rename("evi")
    ndwi = img.normalizedDifference(["green","nir"]).rename("ndwi")
    vi = ee.Image.cat([ndvi, evi, ndwi])
    vals = vi.reduceRegion(ee.Reducer.mean(), region, scale=SAMPLE_SCALE_M, bestEffort=True, maxPixels=1e8).getInfo()
    if vals and vals.get("ndvi") is not None:
        if VERBOSE: print(f"[VI] Using MODIS09GA on {date_str}")
        return {"ndvi": vals.get("ndvi"), "evi": vals.get("evi"),
                "ndwi": vals.get("ndwi"), "date": date_str, "source": "MODIS09GA"}
    return None

def get_vi_earliest(lat: float, lon: float, radius_m: int, target_date: str):
    region = make_region(lon, lat, radius_m)
    # search earliest-first: from target_date - NEAR_S2_DAYS up to +NEAR_S2_DAYS
    for off in neighbor_offsets_earliest(NEAR_S2_DAYS):
        cand = iso_date_only(datetime.fromisoformat(target_date) + timedelta(days=off))
        out = try_s2_vi_for_day(cand, region)
        if out:
            return out
    # then try MODIS earlier to later
    for off in neighbor_offsets_earliest(NEAR_MODIS_DAYS):
        cand = iso_date_only(datetime.fromisoformat(target_date) + timedelta(days=off))
        out = modis_vi_for_day(cand, region)
        if out:
            return out
    if VERBOSE: print("[VI] No data found in search window. Returning zeros fallback.")
    return {"ndvi": 0.0, "evi": 0.0, "ndwi": 0.0, "date": None, "source": "NONE"}

# ================== ERA5-Land T2M (°C) ==================
def era5_t2m_for_day(date_str: str, region):
    start_iso, end_iso = ist_day_utc_bounds(date_str)
    coll = (ee.ImageCollection("ECMWF/ERA5_LAND/HOURLY")
            .filterBounds(region).filterDate(start_iso, end_iso)
            .select("temperature_2m"))
    n = coll.size().getInfo()
    if n == 0:
        return None, 0
    mean_img = coll.mean().rename("t2m_mean_k")
    min_img  = coll.min().rename("t2m_min_k")
    max_img  = coll.max().rename("t2m_max_k")
    img_c = ee.Image.cat([
        mean_img.subtract(273.15).rename("t2m_mean_c"),
        min_img.subtract(273.15).rename("t2m_min_c"),
        max_img.subtract(273.15).rename("t2m_max_c"),
    ])
    vals_info = img_c.reduceRegion(ee.Reducer.mean(), region, scale=SAMPLE_SCALE_M, bestEffort=True, maxPixels=1e8).getInfo()
    return (vals_info if vals_info else None), n

def get_era5_t2m_earliest(lat: float, lon: float, radius_m: int, target_date: str):
    region = make_region(lon, lat, radius_m)
    for off in neighbor_offsets_earliest(NEAR_ERA5_DAYS):
        cand = iso_date_only(datetime.fromisoformat(target_date) + timedelta(days=off))
        vals, hours = era5_t2m_for_day(cand, region)
        if vals and hours >= ERA5_MIN_HOURS:
            if VERBOSE: print(f"[T2M] Using ERA5-LAND on {cand} ({hours} hourly frames)")
            return {"t2m_mean_c": vals.get("t2m_mean_c"),
                    "t2m_min_c":  vals.get("t2m_min_c"),
                    "t2m_max_c":  vals.get("t2m_max_c"),
                    "date": cand, "source": "ERA5-LAND"}
    if VERBOSE: print("[T2M] No acceptable ERA5 day found; returning zeros.")
    return {"t2m_mean_c": 0.0, "t2m_min_c": 0.0, "t2m_max_c": 0.0, "date": None, "source": "ERA5-LAND"}

# ================== Rain: CHIRPS → ERA5 fallback (mm) ==================
def chirps_for_date(date_str: str, region):
    start = ee.Date(date_str); end = start.advance(1, "day")
    coll = (ee.ImageCollection("UCSB-CHG/CHIRPS/DAILY")
            .filterBounds(region).filterDate(start, end).select("precipitation"))
    size = coll.size().getInfo()
    if size == 0:
        return None
    img  = coll.mosaic()
    vals = img.reduceRegion(ee.Reducer.mean(), region, scale=SAMPLE_SCALE_M, bestEffort=True, maxPixels=1e8).getInfo()
    v = vals.get("precipitation") if vals else None
    return None if v is None else {"rain_mm": v, "date": date_str, "source": "CHIRPS"}

def era5_rain_for_date(date_str: str, region):
    start_iso, end_iso = ist_day_utc_bounds(date_str)
    coll = (ee.ImageCollection("ECMWF/ERA5_LAND/HOURLY")
            .filterBounds(region).filterDate(start_iso, end_iso)
            .select("total_precipitation"))
    size = coll.size().getInfo()
    if size == 0:
        return None
    rain_mm = coll.sum().multiply(1000.0).rename("rain_mm")
    vals = rain_mm.reduceRegion(ee.Reducer.mean(), region, scale=SAMPLE_SCALE_M, bestEffort=True, maxPixels=1e8).getInfo()
    v = vals.get("rain_mm") if vals else None
    return None if v is None else {"rain_mm": v, "date": date_str, "source": "ERA5-LAND tp"}

def get_rain_earliest(lat: float, lon: float, radius_m: int, target_date: str):
    region = make_region(lon, lat, radius_m)
    # CHIRPS earliest-first
    for off in neighbor_offsets_earliest(NEAR_RAIN_DAYS):
        cand = iso_date_only(datetime.fromisoformat(target_date) + timedelta(days=off))
        out = chirps_for_date(cand, region)
        if out:
            if VERBOSE: print(f"[RAIN] Using CHIRPS on {cand}")
            return out
    # ERA5 fallback earliest-first
    for off in neighbor_offsets_earliest(NEAR_RAIN_DAYS):
        cand = iso_date_only(datetime.fromisoformat(target_date) + timedelta(days=off))
        out = era5_rain_for_date(cand, region)
        if out:
            if VERBOSE: print(f"[RAIN] Using ERA5-LAND total_precipitation on {cand}")
            return out
    if VERBOSE: print("[RAIN] No rain found; returning 0.0 mm.")
    return {"rain_mm": 0.0, "date": None, "source": "none"}

# ================== LST: MOD11A1 → MYD11A1 → ERA5 skin temp ==================
def lst_from_modis(date_str: str, region, product_id: str):
    start = ee.Date(date_str); end = start.advance(1, "day")
    coll = (ee.ImageCollection(product_id).filterBounds(region).filterDate(start, end).select("LST_Day_1km"))
    size = coll.size().getInfo()
    if size == 0:
        return None
    img  = coll.mosaic().multiply(0.02).subtract(273.15).rename("lst_day_c")
    vals = img.reduceRegion(ee.Reducer.mean(), region, scale=SAMPLE_SCALE_M, bestEffort=True, maxPixels=1e8).getInfo()
    v = vals.get("lst_day_c") if vals else None
    return None if v is None else {"lst_day_c": v, "date": date_str, "source": product_id.split("/")[-1]}

def lst_from_era5_skin(date_str: str, region):
    start_iso, end_iso = ist_day_utc_bounds(date_str)
    coll = (ee.ImageCollection("ECMWF/ERA5_LAND/HOURLY").filterBounds(region).filterDate(start_iso, end_iso).select("skin_temperature"))
    size = coll.size().getInfo()
    if size == 0:
        return None
    img_c = coll.mean().subtract(273.15).rename("lst_day_c")
    vals = img_c.reduceRegion(ee.Reducer.mean(), region, scale=SAMPLE_SCALE_M, bestEffort=True, maxPixels=1e8).getInfo()
    v = vals.get("lst_day_c") if vals else None
    return None if v is None else {"lst_day_c": v, "date": date_str, "source": "ERA5-LAND skin_temp"}

def get_lst_earliest(lat: float, lon: float, radius_m: int, target_date: str):
    region = make_region(lon, lat, radius_m)
    if not INCLUDE_LST:
        return {"lst_day_c": 0.0, "date": None, "source": None}
    # Terra earliest-first
    for off in neighbor_offsets_earliest(NEAR_LST_DAYS):
        cand = iso_date_only(datetime.fromisoformat(target_date) + timedelta(days=off))
        out = lst_from_modis(cand, region, "MODIS/061/MOD11A1")
        if out:
            if VERBOSE: print(f"[LST] Using MOD11A1 on {cand}")
            return out
    # Aqua earliest-first
    for off in neighbor_offsets_earliest(NEAR_LST_DAYS):
        cand = iso_date_only(datetime.fromisoformat(target_date) + timedelta(days=off))
        out = lst_from_modis(cand, region, "MODIS/061/MYD11A1")
        if out:
            if VERBOSE: print(f"[LST] Using MYD11A1 on {cand}")
            return out
    # ERA5 skin earliest-first
    for off in neighbor_offsets_earliest(NEAR_LST_DAYS):
        cand = iso_date_only(datetime.fromisoformat(target_date) + timedelta(days=off))
        out = lst_from_era5_skin(cand, region)
        if out:
            if VERBOSE: print(f"[LST] Using ERA5-LAND skin_temperature on {cand}")
            return out
    if VERBOSE: print("[LST] No LST found; returning 0.0 °C.")
    return {"lst_day_c": 0.0, "date": None, "source": "none"}

# ================== OpenLandMap soil (static) ==================
def get_soil(lat: float, lon: float, radius_m: int):
    region = make_region(lon, lat, radius_m)
    ph   = ee.Image("OpenLandMap/SOL/SOL_PH-H2O_USDA-4C1A2A_M/v02").select("b0").multiply(0.1).rename("ph_h2o_0cm")
    soc5 = ee.Image("OpenLandMap/SOL/SOL_ORGANIC-CARBON_USDA-6A1C_M/v02").select("b0").multiply(5.0).rename("soc_gkg_0cm")
    clay = ee.Image("OpenLandMap/SOL/SOL_CLAY-WFRACTION_USDA-3A1A1A_M/v02").select("b0").rename("clay_pct_0cm")
    soil = ee.Image.cat([ph, soc5, soc5.divide(10.0).rename("soc_pct_0cm"), clay])
    vals_info = soil.reduceRegion(ee.Reducer.mean(), region, scale=SAMPLE_SCALE_M, bestEffort=True, maxPixels=1e8).getInfo()
    return {
        "ph_h2o_0cm":  vals_info.get("ph_h2o_0cm") if vals_info else None,
        "soc_gkg_0cm": vals_info.get("soc_gkg_0cm") if vals_info else None,
        "soc_pct_0cm": vals_info.get("soc_pct_0cm") if vals_info else None,
        "clay_pct_0cm":vals_info.get("clay_pct_0cm") if vals_info else None,
        "source": "OpenLandMap"
    }

# ================== MASTER that returns earliest non-null per attribute ==================
def get_features_earliest(lat: float, lon: float, date_str: str, radius_m: int = DEFAULT_RADIUS_M):
    vi   = get_vi_earliest(lat, lon, radius_m, date_str)
    t2m  = get_era5_t2m_earliest(lat, lon, radius_m, date_str)
    rain = get_rain_earliest(lat, lon, radius_m, date_str)
    soil = get_soil(lat, lon, radius_m)
    lst  = get_lst_earliest(lat, lon, radius_m, date_str)

    return {
        "input": {"lat": lat, "lon": lon, "target_date_ist": date_str, "radius_m": radius_m},
        "features": {
            "ndvi": vi.get("ndvi"),
            "evi":  vi.get("evi"),
            "ndwi": vi.get("ndwi"),
            "vi_effective_date": vi.get("date"),
            "t2m_mean_c": t2m.get("t2m_mean_c"),
            "t2m_min_c":  t2m.get("t2m_min_c"),
            "t2m_max_c":  t2m.get("t2m_max_c"),
            "t2m_effective_date": t2m.get("date"),
            "rain_mm": rain.get("rain_mm"),
            "rain_effective_date": rain.get("date"),
            "lst_day_c": lst.get("lst_day_c"),
            "lst_effective_date": lst.get("date"),
            "soil_ph_h2o_0cm":  soil.get("ph_h2o_0cm"),
            "soil_soc_gkg_0cm": soil.get("soc_gkg_0cm"),
            "soil_soc_pct_0cm": soil.get("soc_pct_0cm"),
            "soil_clay_pct_0cm":soil.get("clay_pct_0cm"),
        },
        "sources": {
            "vi":   vi.get("source"),
            "t2m":  t2m.get("source"),
            "rain": rain.get("source"),
            "lst":  lst.get("source"),
            "soil": soil.get("source")
        }
    }

# ================== Flask API ==================
app = Flask(__name__)
CORS(app)

@app.route("/v1/point/features", methods=["POST"])
def point_features():
    """
    POST JSON body:
    {
      "lat": 31.326,
      "lon": 75.5762,
      "date": "2025-09-18",   # IST day
      "radius_m": 2000        # optional
    }
    Response: JSON with earliest non-null features (see get_features_earliest)
    """
    payload = request.get_json(silent=True)
    if not payload:
        return jsonify({"status": "error", "message": "Invalid or missing JSON body"}), 400

    try:
        lat = float(payload.get("lat"))
        lon = float(payload.get("lon"))
    except Exception:
        return jsonify({"status": "error", "message": "lat and lon are required numeric fields"}), 400

    if not (-90 <= lat <= 90 and -180 <= lon <= 180):
        return jsonify({"status": "error", "message": "lat/lon out of range"}), 400

    date_str = payload.get("date")
    if not date_str:
        return jsonify({"status": "error", "message": "date (YYYY-MM-DD, IST day) is required"}), 400
    # simple date format validation
    try:
        datetime.fromisoformat(date_str)
    except Exception:
        return jsonify({"status": "error", "message": "date must be YYYY-MM-DD"}), 400

    radius_m = int(payload.get("radius_m", DEFAULT_RADIUS_M))

    try:
        if VERBOSE: print(f"Processing point lat={lat}, lon={lon}, date={date_str}, r={radius_m}")
        res = get_features_earliest(lat, lon, date_str, radius_m)
        return jsonify({"status": "ok", "result": res})
    except Exception as ex:
        # Check if it's a network connectivity issue
        error_str = str(ex)
        if "Failed to resolve" in error_str or "NameResolutionError" in error_str or "Max retries exceeded" in error_str:
            msg = "Unable to connect to Google Earth Engine. Please check your internet connection and try again."
            if VERBOSE:
                print(f"Network error: {ex}")
            return jsonify({
                "status": "error", 
                "message": msg,
                "error_type": "network_error",
                "details": "The server cannot reach Google Earth Engine services. This may be due to network issues, firewall settings, or DNS problems."
            }), 503
        else:
            # Other processing errors
            msg = f"Processing error: {ex}"
            if VERBOSE:
                print(msg)
            return jsonify({"status": "error", "message": msg, "error_type": "processing_error"}), 500

if __name__ == "__main__":
    # default dev server
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5001)))
