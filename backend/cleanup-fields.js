const mongoose = require('mongoose');
require('dotenv').config();

async function cleanupFieldCollection() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const db = mongoose.connection.db;
    const fieldsCollection = db.collection('fields');

    // Drop any geo indexes
    try {
      const indexes = await fieldsCollection.indexes();
      console.log('📋 Current indexes:', indexes.map(idx => idx.name));
      
      for (const index of indexes) {
        if (index.name.includes('location') || index.name.includes('2dsphere')) {
          console.log(`🗑️ Dropping geo index: ${index.name}`);
          await fieldsCollection.dropIndex(index.name);
        }
      }
    } catch (error) {
      console.log('ℹ️ No geo indexes to drop or error dropping:', error.message);
    }

    // Remove location field from all existing documents
    const updateResult = await fieldsCollection.updateMany(
      { location: { $exists: true } },
      { $unset: { location: "" } }
    );
    
    console.log(`📝 Updated ${updateResult.modifiedCount} documents to remove location field`);

    // Count remaining documents
    const count = await fieldsCollection.countDocuments();
    console.log(`📊 Total fields in collection: ${count}`);

    console.log('✅ Cleanup completed');
    
  } catch (error) {
    console.error('❌ Cleanup error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

cleanupFieldCollection();