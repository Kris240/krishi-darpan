import { z } from 'zod';

// User validation schema
export const UserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long'),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format'),
  location: z.object({
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
  }).optional(),
  hasSHC: z.boolean(),
});

// SHC validation schema
export const SHCSchema = z.object({
  rawImageUri: z.string().optional(),
  parsed: z.record(z.union([z.string(), z.number()])),
});

// SHC parsed field schema with common field mappings
export const SHCFieldSchema = z.object({
  pH: z.number().min(0).max(14).optional(),
  EC: z.number().min(0).optional(), // Electrical Conductivity (dS/m)
  OC: z.number().min(0).max(100).optional(), // Organic Carbon (%)
  OrganicCarbon: z.number().min(0).max(100).optional(),
  N: z.number().min(0).optional(), // Nitrogen (kg/ha)
  Nitrogen: z.number().min(0).optional(),
  P: z.number().min(0).optional(), // Phosphorus (kg/ha)
  Phosphorus: z.number().min(0).optional(),
  K: z.number().min(0).optional(), // Potassium (kg/ha)
  Potassium: z.number().min(0).optional(),
  S: z.number().min(0).optional(), // Sulfur (kg/ha)
  Sulfur: z.number().min(0).optional(),
  Zn: z.number().min(0).optional(), // Zinc (ppm)
  Zinc: z.number().min(0).optional(),
  Fe: z.number().min(0).optional(), // Iron (ppm)
  Iron: z.number().min(0).optional(),
  Cu: z.number().min(0).optional(), // Copper (ppm)
  Copper: z.number().min(0).optional(),
  Mn: z.number().min(0).optional(), // Manganese (ppm)
  Manganese: z.number().min(0).optional(),
  B: z.number().min(0).optional(), // Boron (ppm)
  Boron: z.number().min(0).optional(),
  Ca: z.number().min(0).optional(), // Calcium (ppm)
  Calcium: z.number().min(0).optional(),
  Mg: z.number().min(0).optional(), // Magnesium (ppm)
  Magnesium: z.number().min(0).optional(),
  CEC: z.number().min(0).optional(), // Cation Exchange Capacity
});

// Weather validation schemas
export const WeatherCurrentSchema = z.object({
  temperature: z.number(),
  condition: z.string(),
  humidity: z.number().min(0).max(100),
  windSpeed: z.number().min(0),
});

export const WeatherDailySchema = z.object({
  date: z.string(),
  maxTemp: z.number(),
  minTemp: z.number(),
  rainChance: z.number().min(0).max(100),
  condition: z.string(),
});

export const WeatherDataSchema = z.object({
  current: WeatherCurrentSchema.optional(),
  daily: z.array(WeatherDailySchema).optional(),
  lastUpdated: z.number().optional(),
  locationName: z.string().optional(),
});

// Open-Meteo API response schemas
export const OpenMeteoCurrentSchema = z.object({
  current: z.object({
    time: z.string(),
    temperature_2m: z.number(),
    relative_humidity_2m: z.number(),
    wind_speed_10m: z.number(),
    weather_code: z.number(),
  }),
});

export const OpenMeteoDailySchema = z.object({
  daily: z.object({
    time: z.array(z.string()),
    temperature_2m_max: z.array(z.number()),
    temperature_2m_min: z.array(z.number()),
    precipitation_probability_max: z.array(z.number()),
    weather_code: z.array(z.number()),
  }),
});

export const OpenMeteoResponseSchema = z.object({
  current: OpenMeteoCurrentSchema.shape.current.optional(),
  daily: OpenMeteoDailySchema.shape.daily.optional(),
});

// Crop validation schema
export const CropSchema = z.object({
  selection: z.string().min(1, 'Please select a crop'),
  otherText: z.string().optional(),
  isSupported: z.boolean(),
});

// Chat message schema
export const ChatMessageSchema = z.object({
  id: z.string(),
  text: z.string(),
  sender: z.enum(['user', 'bot']),
  timestamp: z.number(),
  context: z.object({
    crop: z.string().optional(),
    hasSHC: z.boolean().optional(),
    shcMetrics: z.record(z.union([z.string(), z.number()])).optional(),
    location: z.object({
      lat: z.number(),
      lon: z.number(),
    }).optional(),
    weather: WeatherCurrentSchema.optional(),
  }).optional(),
});

// Utility functions for validation
export const validateUser = (data: unknown) => {
  try {
    return { success: true, data: UserSchema.parse(data) };
  } catch (error) {
    return { success: false, error };
  }
};

export const validateSHC = (data: unknown) => {
  try {
    return { success: true, data: SHCSchema.parse(data) };
  } catch (error) {
    return { success: false, error };
  }
};

export const validateWeather = (data: unknown) => {
  try {
    return { success: true, data: WeatherDataSchema.parse(data) };
  } catch (error) {
    return { success: false, error };
  }
};

export const validateOpenMeteoResponse = (data: unknown) => {
  try {
    return { success: true, data: OpenMeteoResponseSchema.parse(data) };
  } catch (error) {
    return { success: false, error };
  }
};

// SHC field synonyms for OCR parsing
export const SHC_FIELD_SYNONYMS: Record<string, string[]> = {
  pH: ['ph', 'p.h', 'hydrogen', 'acidity'],
  EC: ['ec', 'e.c', 'electrical conductivity', 'conductivity', 'salinity'],
  OC: ['oc', 'o.c', 'organic carbon', 'carbon', 'organic matter', 'om'],
  N: ['n', 'nitrogen', 'nitrate', 'ammonium'],
  P: ['p', 'phosphorus', 'phosphate', 'available phosphorus'],
  K: ['k', 'potassium', 'potash', 'available potassium'],
  S: ['s', 'sulfur', 'sulphur', 'available sulfur'],
  Zn: ['zn', 'zinc', 'available zinc'],
  Fe: ['fe', 'iron', 'available iron'],
  Cu: ['cu', 'copper', 'available copper'],
  Mn: ['mn', 'manganese', 'available manganese'],
  B: ['b', 'boron', 'available boron'],
  Ca: ['ca', 'calcium', 'available calcium'],
  Mg: ['mg', 'magnesium', 'available magnesium'],
  CEC: ['cec', 'c.e.c', 'cation exchange capacity', 'exchange capacity'],
};

// Units mapping for SHC fields
export const SHC_FIELD_UNITS: Record<string, string> = {
  pH: '',
  EC: 'dS/m',
  OC: '%',
  N: 'kg/ha',
  P: 'kg/ha',
  K: 'kg/ha',
  S: 'kg/ha',
  Zn: 'ppm',
  Fe: 'ppm',
  Cu: 'ppm',
  Mn: 'ppm',
  B: 'ppm',
  Ca: 'ppm',
  Mg: 'ppm',
  CEC: 'cmol/kg',
};