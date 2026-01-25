const { MongoClient } = require('mongodb');

async function checkMongoDB() {
  const client = new MongoClient('mongodb://localhost:27017');
  
  try {
    await client.connect();
    console.log('📊 Connected to MongoDB');
    
    const db = client.db('krishi_db');
    const users = await db.collection('users').find({}).toArray();
    
    console.log('👥 Users in database:', users.length);
    console.log('🧑‍💼 User data:', users.map(u => ({ 
      mobile: u.mobile, 
      name: u.name, 
      email: u.email,
      createdAt: u.createdAt 
    })));
    
  } catch (error) {
    console.error('❌ MongoDB Error:', error);
  } finally {
    await client.close();
  }
}

checkMongoDB();