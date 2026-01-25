// Test script to verify backend API endpoints
const fetch = require('node-fetch');

const BASE_URL = 'http://10.12.41.33:3000';

async function testAPI() {
  try {
    console.log('🧪 Testing Backend API Endpoints...\n');
    
    // Test health endpoint
    console.log('1. Testing Health Check...');
    const healthResponse = await fetch(`${BASE_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health Check:', healthData);
    
    // Test root endpoint
    console.log('\n2. Testing Root Endpoint...');
    const rootResponse = await fetch(BASE_URL);
    const rootData = await rootResponse.json();
    console.log('✅ Root Endpoint:', rootData);
    
    // Test registration endpoint
    console.log('\n3. Testing Registration...');
    const registerData = {
      mobile: '9876543210',
      name: 'Test User',
      password: 'testpass123',
      email: 'test@example.com',
      location: {
        coordinates: [77.5946, 12.9716], // Bangalore coordinates
        address: {
          district: 'Bangalore',
          state: 'Karnataka',
          pincode: '560001'
        }
      }
    };
    
    const registerResponse = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(registerData)
    });
    
    const registerResult = await registerResponse.json();
    console.log('✅ Registration:', registerResult);
    
    if (registerResult.success) {
      console.log('\n4. Testing Login...');
      const loginData = {
        mobile: '9876543210',
        password: 'testpass123'
      };
      
      const loginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(loginData)
      });
      
      const loginResult = await loginResponse.json();
      console.log('✅ Login:', loginResult);
      
      if (loginResult.success && loginResult.data.token) {
        console.log('\n5. Testing Profile Fetch...');
        const profileResponse = await fetch(`${BASE_URL}/api/users/profile`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${loginResult.data.token}`,
            'Content-Type': 'application/json'
          }
        });
        
        const profileResult = await profileResponse.json();
        console.log('✅ Profile Fetch:', profileResult);
      }
    }
    
    console.log('\n🎉 All API tests completed!');
    
  } catch (error) {
    console.error('❌ API Test Error:', error.message);
  }
}

// Run the test
testAPI();