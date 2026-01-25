# Krishi DB - MongoDB Database Design

## Database: `krishi_db`
**Connection String**: `mongodb://localhost:27017/krishi_db`

## Collections Overview

Based on the project analysis, the following collections are required:

### 1. **users** - User Authentication & Profile
### 2. **user_profiles** - Extended User Information  
### 3. **fields** - Agricultural Field Management
### 4. **soil_health_cards** - SHC Data & Images (with GridFS)
### 5. **weather_cache** - Weather Data Caching
### 6. **crop_recommendations** - AI Crop Suggestions
### 7. **market_prices** - Live Market Data
### 8. **advisories** - Agricultural Advisories
### 9. **chat_conversations** - Chatbot Interactions
### 10. **analytics** - User Activity Tracking
### 11. **crops_master** - Master Crops Reference
### 12. **fertilizer_recommendations** - SHC-based Fertilizer Advice

---

## Detailed Collection Schemas

### 1. **users** Collection
```javascript
{
  _id: ObjectId(),
  mobile: String, // Primary identifier (unique)
  name: String,
  passwordHash: String, // bcrypt hashed password
  email: String, // optional
  createdAt: Date,
  updatedAt: Date,
  isActive: Boolean,
  lastLoginAt: Date,
  // Authentication related fields
  resetToken: String, // optional
  resetTokenExpiry: Date, // optional
}
```

### 2. **user_profiles** Collection  
```javascript
{
  _id: ObjectId(),
  userId: ObjectId(), // Reference to users._id
  about: String,
  location: {
    lat: Number,
    lon: Number,
    address: String, // optional formatted address
    district: String,
    state: String
  },
  preferences: {
    theme: String, // 'light' | 'dark'
    language: String, // 'en' | 'hi' | 'pa' (English, Hindi, Punjabi)
    notifications: {
      weather: Boolean,
      market: Boolean,
      advisory: Boolean,
      chat: Boolean
    }
  },
  hasSHC: Boolean,
  farmingExperience: Number, // years
  primaryCrops: [String], // array of crop names
  farmSize: Number, // in acres
  createdAt: Date,
  updatedAt: Date
}
```

### 3. **fields** Collection
```javascript
{
  _id: ObjectId(),
  userId: ObjectId(), // Reference to users._id
  name: String,
  crop: String,
  area: String, // "2.5 acres" format
  areaInAcres: Number, // numeric value for calculations
  location: {
    latitude: Number,
    longitude: Number,
    address: String // optional
  },
  soilType: String, // 'loamy', 'clay', 'sandy', etc.
  status: String, // 'active' | 'warning' | 'inactive'
  plantingDate: Date,
  expectedHarvestDate: Date,
  notes: String,
  irrigationType: String, // 'drip', 'sprinkler', 'flood', etc.
  createdAt: Date,
  updatedAt: Date,
  lastUpdated: Date // for app compatibility
}
```

### 4. **soil_health_cards** Collection (with GridFS for images)
```javascript
{
  _id: ObjectId(),
  userId: ObjectId(), // Reference to users._id
  fieldId: ObjectId(), // Reference to fields._id (optional)
  
  // Image storage using GridFS
  imageFile: {
    fileId: ObjectId(), // GridFS file reference
    filename: String,
    contentType: String, // 'image/jpeg', 'image/png'
    uploadDate: Date,
    size: Number // file size in bytes
  },
  
  // Parsed SHC data
  parsed: {
    // Soil nutrients
    N: Number, // Nitrogen (kg/ha)
    P: Number, // Phosphorus (kg/ha)  
    K: Number, // Potassium (kg/ha)
    pH: Number,
    EC: Number, // Electrical Conductivity
    OC: Number, // Organic Carbon (%)
    
    // Micronutrients
    S: Number, // Sulphur
    Zn: Number, // Zinc
    Fe: Number, // Iron  
    Mn: Number, // Manganese
    Cu: Number, // Copper
    B: Number, // Boron
    
    // Additional fields
    texture: String,
    salinity: String,
    sodicity: String
  },
  
  // OCR processing info
  ocrProcessed: Boolean,
  ocrConfidence: Number, // 0-100
  ocrError: String, // if processing failed
  
  isActive: Boolean, // most recent SHC for user
  createdAt: Date,
  updatedAt: Date
}
```

### 5. **weather_cache** Collection
```javascript
{
  _id: ObjectId(),
  locationKey: String, // "lat_lon" format for caching
  location: {
    latitude: Number,
    longitude: Number,
    locationName: String
  },
  
  current: {
    temperature: Number,
    condition: String,
    humidity: Number,
    windSpeed: Number,
    weatherCode: Number,
    time: Date
  },
  
  daily: [{
    date: String, // YYYY-MM-DD format
    maxTemp: Number,
    minTemp: Number,
    rainChance: Number, // percentage
    condition: String,
    weatherCode: Number,
    precipitation: Number, // mm
    windSpeed: Number,
    humidity: Number
  }],
  
  lastUpdated: Date,
  expiresAt: Date, // TTL index for auto-cleanup
  apiSource: String // 'open-meteo'
}
```

### 6. **crop_recommendations** Collection
```javascript
{
  _id: ObjectId(),
  userId: ObjectId(), // Reference to users._id
  location: {
    latitude: Number,
    longitude: Number
  },
  
  // Environmental data used for recommendation
  environmentalData: {
    temperature: Number,
    humidity: Number,
    soilMoisture: Number,
    pH: Number, // from SHC if available
    nitrogen: Number, // from SHC if available
    phosphorus: Number, // from SHC if available
    potassium: Number, // from SHC if available
    // Satellite imagery derived data
    ndvi: Number, // Normalized Difference Vegetation Index
    evi: Number, // Enhanced Vegetation Index
    soilType: String
  },
  
  // AI model recommendations
  recommendations: [{
    crop: String,
    confidence: Number, // 0-100
    suitabilityScore: Number, // 0-100
    expectedYield: Number, // per acre
    estimatedProfit: Number, // rupees per acre
    growthDuration: Number, // days
    waterRequirement: String, // 'low', 'medium', 'high'
    riskFactors: [String],
    advantages: [String]
  }],
  
  modelVersion: String, // ML model version used
  processingTime: Number, // milliseconds
  createdAt: Date
}
```

### 7. **market_prices** Collection
```javascript
{
  _id: ObjectId(),
  crop: String,
  
  // Price information
  currentPrice: Number, // per quintal in INR
  unit: String, // 'quintal', 'kg'
  pricePerKg: Number,
  pricePerQuintal: Number,
  
  // Location data
  district: String,
  state: String,
  market: String, // mandi name
  
  // Price history and trends
  priceChange: Number, // percentage change
  priceChangeValue: Number, // absolute change in INR
  previousPrice: Number,
  
  // Data source
  source: String, // 'agmarknet', 'manual', 'api'
  sourceNote: String,
  
  // Validation
  isVerified: Boolean,
  verifiedBy: String, // admin user
  
  priceDate: Date, // when this price was recorded
  createdAt: Date,
  updatedAt: Date,
  
  // TTL for old prices
  expiresAt: Date // auto-cleanup old price data
}
```

### 8. **advisories** Collection
```javascript
{
  _id: ObjectId(),
  
  title: String,
  subtitle: String,
  description: String,
  fullContent: String, // detailed advisory content
  
  category: String, // 'crop', 'weather', 'market', 'pest', 'fertilizer'
  priority: String, // 'high', 'medium', 'low'
  
  // Targeting
  applicableCrops: [String], // empty array = applicable to all
  applicableRegions: [String], // districts/states
  
  // Timing
  validFrom: Date,
  validUntil: Date,
  
  // Weather-based advisories
  weatherCondition: String, // 'rain', 'drought', 'heatwave'
  temperatureRange: {
    min: Number,
    max: Number
  },
  
  // Action items
  actionItems: [{
    action: String,
    timeline: String, // 'immediate', 'this_week', 'next_week'
    importance: String // 'critical', 'important', 'recommended'
  }],
  
  // Metadata
  author: String, // agricultural expert name
  isActive: Boolean,
  viewCount: Number,
  likes: Number,
  
  createdAt: Date,
  updatedAt: Date
}
```

### 9. **chat_conversations** Collection
```javascript
{
  _id: ObjectId(),
  userId: ObjectId(), // Reference to users._id
  sessionId: String, // unique session identifier
  
  messages: [{
    messageId: String,
    text: String,
    sender: String, // 'user' | 'bot'
    timestamp: Date,
    
    // Context at time of message
    context: {
      crop: String,
      hasSHC: Boolean,
      location: {
        lat: Number,
        lon: Number
      },
      weather: {
        temperature: Number,
        condition: String
      }
    },
    
    // Bot response metadata
    responseType: String, // 'weather', 'fertilizer', 'crop_recommendation'
    confidence: Number, // 0-100 for AI responses
    processingTime: Number // milliseconds
  }],
  
  // Session metadata
  isActive: Boolean,
  startedAt: Date,
  lastActivity: Date,
  messageCount: Number,
  
  // Analytics
  userSatisfaction: Number, // 1-5 rating if provided
  resolved: Boolean, // if user's query was resolved
  
  createdAt: Date,
  updatedAt: Date
}
```

### 10. **analytics** Collection
```javascript
{
  _id: ObjectId(),
  userId: ObjectId(), // Reference to users._id
  
  // Event tracking
  eventType: String, // 'screen_view', 'action', 'feature_usage'
  screenName: String,
  actionName: String,
  featureName: String,
  
  // Event data
  eventData: {}, // flexible object for event-specific data
  
  // Session info
  sessionId: String,
  deviceInfo: {
    platform: String, // 'ios' | 'android'
    version: String, // app version
    deviceModel: String
  },
  
  // Location (if available)
  location: {
    lat: Number,
    lon: Number
  },
  
  timestamp: Date,
  createdAt: Date
}
```

### 11. **crops_master** Collection
```javascript
{
  _id: ObjectId(),
  name: String, // Standard crop name
  aliases: [String], // Alternative names
  
  // Classification
  category: String, // 'cereals', 'pulses', 'oilseeds', 'commercial', 'horticultural'
  season: String, // 'kharif', 'rabi', 'zaid', 'perennial'
  
  // Growing information
  growthDuration: {
    min: Number, // minimum days
    max: Number // maximum days
  },
  
  // Requirements
  waterRequirement: String, // 'low', 'medium', 'high'
  soilTypes: [String], // suitable soil types
  climateRequirement: {
    minTemp: Number,
    maxTemp: Number,
    rainfall: {
      min: Number, // mm
      max: Number // mm
    }
  },
  
  // Nutrition requirements (per acre)
  nutrients: {
    N: Number, // kg
    P: Number, // kg  
    K: Number // kg
  },
  
  // Economic data
  averageYield: Number, // per acre
  marketDemand: String, // 'high', 'medium', 'low'
  
  // Additional info
  description: String,
  benefits: [String],
  challenges: [String],
  
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 12. **fertilizer_recommendations** Collection
```javascript
{
  _id: ObjectId(),
  userId: ObjectId(), // Reference to users._id
  shcId: ObjectId(), // Reference to soil_health_cards._id
  fieldId: ObjectId(), // Reference to fields._id (optional)
  crop: String,
  
  // Soil analysis summary
  soilAnalysis: {
    N: Number, // Current levels
    P: Number,
    K: Number,
    pH: Number,
    OC: Number,
    
    // Nutrient status
    nitrogenStatus: String, // 'deficient', 'adequate', 'excess'
    phosphorusStatus: String,
    potassiumStatus: String,
    pHStatus: String // 'acidic', 'neutral', 'alkaline'
  },
  
  // Fertilizer recommendations
  recommendations: [{
    fertilizerType: String, // 'Urea', 'DAP', 'MOP', 'NPK'
    composition: String, // '46-0-0', '18-46-0', etc.
    quantityPerAcre: Number, // kg
    applicationStage: String, // 'basal', 'first_top_dress', 'second_top_dress'
    applicationTiming: String, // 'at_sowing', 'after_30_days'
    applicationMethod: String, // 'broadcast', 'drilling', 'foliar'
    
    // Nutrient contribution
    nutrientContribution: {
      N: Number, // kg per acre
      P: Number,
      K: Number
    }
  }],
  
  // Additional recommendations
  organicRecommendations: [{
    material: String, // 'FYM', 'Compost', 'Vermicompost'
    quantity: Number, // tonnes per acre
    benefits: [String]
  }],
  
  // Soil correction
  soilCorrection: [{
    amendment: String, // 'Lime', 'Gypsum'
    quantity: Number, // kg per acre
    purpose: String, // 'pH_correction', 'sodicity_correction'
  }],
  
  // Cost estimation
  estimatedCost: {
    totalCost: Number, // INR
    costBreakdown: [{
      item: String,
      quantity: Number,
      unitCost: Number,
      totalCost: Number
    }]
  },
  
  // Validity
  validUntil: Date, // recommendations valid for current season
  
  generatedBy: String, // 'ai_model', 'expert'
  confidence: Number, // 0-100
  createdAt: Date
}
```

---

## Indexes Required

### Performance Indexes
```javascript
// users collection
db.users.createIndex({ "mobile": 1 }, { unique: true })
db.users.createIndex({ "email": 1 }, { sparse: true })

// user_profiles collection  
db.user_profiles.createIndex({ "userId": 1 }, { unique: true })

// fields collection
db.fields.createIndex({ "userId": 1 })
db.fields.createIndex({ "location": "2dsphere" }) // for geo queries

// soil_health_cards collection
db.soil_health_cards.createIndex({ "userId": 1 })
db.soil_health_cards.createIndex({ "fieldId": 1 })
db.soil_health_cards.createIndex({ "isActive": 1, "userId": 1 })

// weather_cache collection
db.weather_cache.createIndex({ "locationKey": 1 }, { unique: true })
db.weather_cache.createIndex({ "expiresAt": 1 }, { expireAfterSeconds: 0 }) // TTL

// market_prices collection
db.market_prices.createIndex({ "crop": 1, "district": 1, "priceDate": -1 })
db.market_prices.createIndex({ "expiresAt": 1 }, { expireAfterSeconds: 0 }) // TTL

// chat_conversations collection
db.chat_conversations.createIndex({ "userId": 1, "lastActivity": -1 })
db.chat_conversations.createIndex({ "sessionId": 1 })

// analytics collection
db.analytics.createIndex({ "userId": 1, "timestamp": -1 })
db.analytics.createIndex({ "eventType": 1, "timestamp": -1 })

// crops_master collection
db.crops_master.createIndex({ "name": 1 }, { unique: true })
db.crops_master.createIndex({ "aliases": 1 })

// fertilizer_recommendations collection
db.fertilizer_recommendations.createIndex({ "userId": 1, "createdAt": -1 })
db.fertilizer_recommendations.createIndex({ "shcId": 1 })
```

---

## GridFS Collections (for file storage)

### fs.files & fs.chunks
Used for storing SHC images and other files:
- SHC images (JPEG, PNG)
- User profile photos (optional)
- Field photos (optional)
- Advisory attachments (optional)

---

## Data Relationships

1. **users** ↔ **user_profiles** (1:1)
2. **users** ↔ **fields** (1:many)  
3. **users** ↔ **soil_health_cards** (1:many)
4. **fields** ↔ **soil_health_cards** (1:many, optional)
5. **users** ↔ **chat_conversations** (1:many)
6. **users** ↔ **crop_recommendations** (1:many)
7. **soil_health_cards** ↔ **fertilizer_recommendations** (1:many)

---

## Implementation Notes

1. **GridFS**: Use for SHC images to handle large files efficiently
2. **TTL Indexes**: Auto-cleanup for weather cache and old market prices  
3. **Geospatial Queries**: 2dsphere index for location-based features
4. **Text Search**: Consider text indexes for crop names and advisory content
5. **Aggregation Pipelines**: For analytics and reporting features
6. **Sharding**: Consider for future scalability on large collections
7. **Replica Sets**: For high availability in production

---

## Security Considerations

1. **Password Hashing**: Use bcrypt with salt rounds ≥ 12
2. **Data Validation**: Mongoose schemas with validation
3. **Index Security**: Ensure proper access controls
4. **File Upload Security**: Validate file types and sizes for GridFS
5. **Rate Limiting**: For API endpoints accessing the database
6. **Audit Logging**: Track sensitive operations

This comprehensive design supports all features identified in the Krishi Darpan mobile app with room for future expansion.