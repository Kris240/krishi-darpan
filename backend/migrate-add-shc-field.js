const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/krishi_db', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const User = require('./models/User');

async function addSHCFieldToExistingUsers() {
  try {
    console.log('🔄 Starting migration to add uploaded_shc field to existing users...');
    
    // Find all users who don't have the uploaded_shc field
    const usersWithoutSHCField = await User.find({
      uploaded_shc: { $exists: false }
    });
    
    console.log(`📊 Found ${usersWithoutSHCField.length} users without uploaded_shc field`);
    
    if (usersWithoutSHCField.length === 0) {
      console.log('✅ All users already have the uploaded_shc field!');
      process.exit(0);
    }
    
    // Update all users without the field to have uploaded_shc: false
    const result = await User.updateMany(
      { uploaded_shc: { $exists: false } },
      { $set: { uploaded_shc: false } }
    );
    
    console.log(`✅ Migration completed successfully!`);
    console.log(`   - Modified ${result.modifiedCount} users`);
    console.log(`   - All users now have uploaded_shc field set to false`);
    
    // Verify the update
    const updatedUsers = await User.find({}, { name: 1, mobile: 1, uploaded_shc: 1 });
    console.log('\n📋 Updated user list:');
    updatedUsers.forEach(user => {
      console.log(`   ${user.name} (${user.mobile}): uploaded_shc = ${user.uploaded_shc}`);
    });
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the migration
addSHCFieldToExistingUsers();