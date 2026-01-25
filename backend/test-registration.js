const fetch = require('node-fetch');

async function testRegistration() {
  try {
    console.log('🧪 Testing Registration API...');
    
    const userData = {
      mobile: '1234567890',
      name: 'Test User',
      password: 'testpass123',
      email: 'test@example.com'
    };

  const response = await fetch('http://10.12.41.33:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });

    const result = await response.json();
    console.log('📝 Registration Response:', result);

    if (result.success) {
      console.log('✅ Registration successful!');
      
      // Test login
      console.log('\n🔐 Testing Login API...');
  const loginResponse = await fetch('http://10.12.41.33:3000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          mobile: '1234567890',
          password: 'testpass123'
        })
      });

      const loginResult = await loginResponse.json();
      console.log('🚪 Login Response:', loginResult);

      if (loginResult.success) {
        console.log('✅ Login successful!');
        console.log('🎯 Authentication flow is working!');
      } else {
        console.log('❌ Login failed');
      }
    } else {
      console.log('❌ Registration failed:', result.message);
    }

  } catch (error) {
    console.error('💥 Test Error:', error.message);
  }
}

testRegistration();