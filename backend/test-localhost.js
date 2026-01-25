const fetch = require('node-fetch');

async function testLocalhost() {
  console.log('🚀 Testing with localhost...\n');
  
  try {
    // Test with localhost
  const response = await fetch('http://10.12.41.33:3000/health');
    const data = await response.json();
    console.log('✅ Localhost Health Check:', data);
    
    // Test registration
  const registerResponse = await fetch('http://10.12.41.33:3000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mobile: '8888777666',
        name: 'Localhost Test',
        password: 'test123'
      })
    });
    
    const registerResult = await registerResponse.json();
    console.log('📝 Registration Result:', registerResult.success ? '✅ SUCCESS' : '❌ FAILED');
    
    if (registerResult.success) {
      console.log('🎯 AUTHENTICATION IS WORKING! 🎉');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testLocalhost();