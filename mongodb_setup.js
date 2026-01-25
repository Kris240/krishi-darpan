// MongoDB Setup Script for Krishi DB
// Run this script in MongoDB Compass or mongo shell after connecting to localhost:27017

// Switch to krishi_db database (creates if doesn't exist)
use krishi_db;

// 1. Create users collection
db.createCollection("users");

// 2. Create user_profiles collection
db.createCollection("user_profiles");

// 3. Create fields collection
db.createCollection("fields");

// 4. Create soil_health_cards collection
db.createCollection("soil_health_cards");

// 5. Create weather_cache collection
db.createCollection("weather_cache");

// 6. Create crop_recommendations collection
db.createCollection("crop_recommendations");

// 7. Create market_prices collection
db.createCollection("market_prices");

// 8. Create advisories collection
db.createCollection("advisories");

// 9. Create chat_conversations collection
db.createCollection("chat_conversations");

// 10. Create analytics collection
db.createCollection("analytics");

// 11. Create crops_master collection
db.createCollection("crops_master");

// 12. Create fertilizer_recommendations collection
db.createCollection("fertilizer_recommendations");

// Create all necessary indexes for performance

// Users collection indexes
db.users.createIndex({ "mobile": 1 }, { unique: true, name: "mobile_unique" });
db.users.createIndex({ "email": 1 }, { sparse: true, name: "email_sparse" });
db.users.createIndex({ "createdAt": -1 }, { name: "created_at_desc" });

// User profiles collection indexes
db.user_profiles.createIndex({ "userId": 1 }, { unique: true, name: "user_id_unique" });
db.user_profiles.createIndex({ "location": "2dsphere" }, { name: "location_geo" });

// Fields collection indexes
db.fields.createIndex({ "userId": 1 }, { name: "user_id" });
db.fields.createIndex({ "location": "2dsphere" }, { name: "field_location_geo" });
db.fields.createIndex({ "userId": 1, "createdAt": -1 }, { name: "user_fields_recent" });
db.fields.createIndex({ "crop": 1 }, { name: "crop_name" });

// Soil Health Cards collection indexes
db.soil_health_cards.createIndex({ "userId": 1 }, { name: "shc_user_id" });
db.soil_health_cards.createIndex({ "fieldId": 1 }, { name: "shc_field_id" });
db.soil_health_cards.createIndex({ "isActive": 1, "userId": 1 }, { name: "active_shc_by_user" });
db.soil_health_cards.createIndex({ "createdAt": -1 }, { name: "shc_recent" });

// Weather cache collection indexes
db.weather_cache.createIndex({ "locationKey": 1 }, { unique: true, name: "location_key_unique" });
db.weather_cache.createIndex({ "expiresAt": 1 }, { expireAfterSeconds: 0, name: "weather_ttl" });
db.weather_cache.createIndex({ "location": "2dsphere" }, { name: "weather_location_geo" });

// Crop recommendations collection indexes
db.crop_recommendations.createIndex({ "userId": 1, "createdAt": -1 }, { name: "user_recommendations" });
db.crop_recommendations.createIndex({ "location": "2dsphere" }, { name: "recommendations_geo" });

// Market prices collection indexes
db.market_prices.createIndex({ "crop": 1, "district": 1, "priceDate": -1 }, { name: "crop_district_price_date" });
db.market_prices.createIndex({ "crop": 1, "priceDate": -1 }, { name: "crop_recent_prices" });
db.market_prices.createIndex({ "expiresAt": 1 }, { expireAfterSeconds: 0, name: "market_prices_ttl" });
db.market_prices.createIndex({ "createdAt": -1 }, { name: "price_updates" });

// Advisories collection indexes
db.advisories.createIndex({ "category": 1, "isActive": 1 }, { name: "active_advisories_by_category" });
db.advisories.createIndex({ "priority": 1, "validFrom": -1 }, { name: "priority_advisories" });
db.advisories.createIndex({ "applicableCrops": 1, "isActive": 1 }, { name: "crop_specific_advisories" });
db.advisories.createIndex({ "validFrom": -1, "validUntil": -1 }, { name: "advisory_validity" });

// Chat conversations collection indexes
db.chat_conversations.createIndex({ "userId": 1, "lastActivity": -1 }, { name: "user_conversations" });
db.chat_conversations.createIndex({ "sessionId": 1 }, { name: "session_lookup" });
db.chat_conversations.createIndex({ "isActive": 1, "lastActivity": -1 }, { name: "active_sessions" });

// Analytics collection indexes
db.analytics.createIndex({ "userId": 1, "timestamp": -1 }, { name: "user_analytics" });
db.analytics.createIndex({ "eventType": 1, "timestamp": -1 }, { name: "event_analytics" });
db.analytics.createIndex({ "screenName": 1, "timestamp": -1 }, { name: "screen_analytics" });

// Crops master collection indexes
db.crops_master.createIndex({ "name": 1 }, { unique: true, name: "crop_name_unique" });
db.crops_master.createIndex({ "aliases": 1 }, { name: "crop_aliases" });
db.crops_master.createIndex({ "category": 1, "season": 1 }, { name: "crop_category_season" });
db.crops_master.createIndex({ "isActive": 1 }, { name: "active_crops" });

// Fertilizer recommendations collection indexes
db.fertilizer_recommendations.createIndex({ "userId": 1, "createdAt": -1 }, { name: "user_fertilizer_recs" });
db.fertilizer_recommendations.createIndex({ "shcId": 1 }, { name: "shc_fertilizer_recs" });
db.fertilizer_recommendations.createIndex({ "fieldId": 1 }, { name: "field_fertilizer_recs" });
db.fertilizer_recommendations.createIndex({ "crop": 1, "validUntil": -1 }, { name: "crop_valid_recs" });

print("✅ Krishi DB database and collections created successfully!");
print("✅ All indexes have been set up for optimal performance!");
print("");
print("📊 Database Summary:");
print("- Database: krishi_db");
print("- Collections: 12");
print("- Indexes: " + db.runCommand("listCollections").cursor.firstBatch.length * 3 + "+ (estimated)");
print("");
print("🔗 Collections created:");
print("1. users - User authentication & basic info");
print("2. user_profiles - Extended user information & preferences");
print("3. fields - Agricultural field management");
print("4. soil_health_cards - SHC data & images (use GridFS for images)");
print("5. weather_cache - Weather data caching with TTL");
print("6. crop_recommendations - AI-powered crop suggestions");
print("7. market_prices - Live market price data with TTL");  
print("8. advisories - Agricultural advisories & alerts");
print("9. chat_conversations - Chatbot interaction history");
print("10. analytics - User activity & feature usage tracking");
print("11. crops_master - Master reference for all crops");
print("12. fertilizer_recommendations - SHC-based fertilizer advice");
print("");
print("🎯 Next Steps:");
print("1. Set up GridFS for SHC image storage");
print("2. Populate crops_master collection with crop data");
print("3. Configure application to connect to this database");
print("4. Set up data validation schemas (optional but recommended)");
print("");
print("💡 Ready to store all Krishi Darpan app data!");