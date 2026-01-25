# backend/app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import os, json, pickle
import numpy as np
import xgboost as xgb

# --------- CONFIG ---------
MODEL_PATH = "xgb_crop_model.json"
LABEL_ENCODER_PATH = "label_encoder.pkl"   # optional but recommended
PEST_JSON_PATH = "pests_pesticides.json"

MODEL_FEATURES = ["ndvi", "lat", "lon", "temp", "rainfall", "ndwi", "evi", "season_enc", "soil_ph", "clay_pct"]
SEASON_MAP = {"Kharif": 0, "Rabi": 1, "Zaid": 2}
# --------------------------

app = Flask(__name__)
CORS(app)

def load_model_and_assets():
    # load model
    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(f"Model file not found at {MODEL_PATH}")
    model = xgb.XGBClassifier()
    model.load_model(MODEL_PATH)

    # try load label encoder (optional)
    label_encoder = None
    if os.path.exists(LABEL_ENCODER_PATH):
        try:
            with open(LABEL_ENCODER_PATH, "rb") as f:
                label_encoder = pickle.load(f)
        except Exception:
            label_encoder = None

    # load pests/pesticides mapping
    pest_map = {}
    if os.path.exists(PEST_JSON_PATH):
        with open(PEST_JSON_PATH, "r") as f:
            pest_map = json.load(f)

    # Build a stable mapping from model.class_value -> human_readable_name
    # Cases:
    # - If model.classes_ are integers but label_encoder exists, use label_encoder.inverse_transform on those ints.
    # - Otherwise, treat model.classes_ as already human-readable strings.
    model_classes = np.array(model.classes_)
    class_name_map = {}
    try:
        if label_encoder is not None and np.issubdtype(model_classes.dtype, np.integer):
            # model.classes_ are encoded ints -> decode them to original string labels
            decoded = label_encoder.inverse_transform(model_classes.astype(int))
            for val, name in zip(model_classes, decoded):
                class_name_map[val] = str(name)
        else:
            # model.classes_ are already strings (or label_encoder not available). Use string form.
            for val in model_classes:
                class_name_map[val] = str(val)
    except Exception:
        # ultimate fallback - string-ify
        for val in model_classes:
            class_name_map[val] = str(val)

    return model, label_encoder, pest_map, class_name_map

model, label_encoder, pest_map, class_name_map = load_model_and_assets()

def preprocess_row(d):
    """Normalize input names and return feature array (1, n_features)."""
    s = dict(d)
    # normalize common alternative column names
    if "centroid_lat" in s and "lat" not in s:
        s["lat"] = s.pop("centroid_lat")
    if "centroid_lon" in s and "lon" not in s:
        s["lon"] = s.pop("centroid_lon")
    if "mean_temp_C" in s and "temp" not in s:
        s["temp"] = s.pop("mean_temp_C")
    if "precip_mm_sum" in s and "rainfall" not in s:
        s["rainfall"] = s.pop("precip_mm_sum")
    if "precip_cum_mm" in s and "rainfall" not in s:
        s["rainfall"] = s.pop("precip_cum_mm")

    season_enc = SEASON_MAP.get(s.get("season"), np.nan)
    vals = []
    for feat in MODEL_FEATURES:
        if feat == "season_enc":
            vals.append(season_enc if season_enc is not None else np.nan)
        else:
            vals.append(s.get(feat, np.nan))
    return np.array([vals], dtype=float)

@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "model_loaded": True,
        "n_classes": int(len(class_name_map)),
    })

@app.route("/predict", methods=["POST"])
def predict():
    payload = request.get_json(force=True)
    if payload is None:
        return jsonify({"error": "No JSON payload"}), 400

    # support single object or {"data": [..]}
    if "data" in payload and isinstance(payload["data"], list):
        inputs = payload["data"]
    else:
        inputs = [payload]

    results = []
    for i, inp in enumerate(inputs):
        try:
            X = preprocess_row(inp)
            probs = model.predict_proba(X)[0]        # probabilities vector aligned with model.classes_
            classes = model.classes_
            top_k_idx = np.argsort(probs)[::-1][:3]
            top3 = []
            for idx in top_k_idx:
                class_val = classes[idx]
                crop_name = class_name_map.get(class_val, str(class_val))
                prob = float(probs[idx])
                pests = pest_map.get(crop_name, {}).get("pests", [])
                pesticides = pest_map.get(crop_name, {}).get("pesticides", [])
                top3.append({
                    "crop": crop_name,
                    "probability": prob,
                    "pests": pests,
                    "pesticides": pesticides
                })
            results.append({
                "input_index": i,
                "top3": top3
            })
        except Exception as e:
            results.append({
                "input_index": i,
                "error": str(e)
            })

    return jsonify({"results": results})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
