// Simple test to verify API connection
const axios = require('axios');

const API_URL = 'http://10.12.41.33:3000/api';

async function testConnection() {
  try {
    console.log('🧪 Testing API connection...');
    console.log('📡 URL:', API_URL);
    
    // Test basic connection
  const healthResponse = await axios.get(`http://10.12.41.33:3000/health`);
    console.log('✅ Health check:', healthResponse.data);
    
    // Test login endpoint
    console.log('\n🔐 Testing login endpoint...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      mobile: '5555555555',
      password: 'test123'
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Login response:', loginResponse.data);
    
  } catch (error) {
    console.error('❌ Connection test failed:');
    console.error('   Error:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Data:', error.response.data);
    }
  }
}

testConnection();