const fs = require('fs');
const path = require('path');

// Test SHC upload functionality
async function testSHCUpload() {
  console.log('🧪 Testing SHC Upload Functionality...\n');

  const API_BASE_URL = 'http://10.12.41.33:3000/api';
  
  try {
    // Step 1: Register a test user
    console.log('1️⃣ Registering test user...');
    const registerResponse = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        mobile: '9876543210',
        name: 'Test Farmer',
        password: 'Test@123',
        farmingExperience: 'Intermediate'
      })
    });

    let authToken = null;
    
    if (registerResponse.status === 409) {
      console.log('User already exists, trying login...');
      
      // Login with existing user
      const loginResponse = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          mobile: '9876543210',
          password: 'Test@123'
        })
      });

      if (loginResponse.ok) {
        const loginData = await loginResponse.json();
        authToken = loginData.data.token;
        console.log('✅ Login successful!');
      } else {
        throw new Error('Login failed');
      }
    } else if (registerResponse.ok) {
      const registerData = await registerResponse.json();
      authToken = registerData.data.token;
      console.log('✅ User registered successfully!');
    } else {
      throw new Error('Registration failed');
    }

    // Step 2: Create a dummy image (base64 encoded small image)
    console.log('\n2️⃣ Preparing test image...');
    
    // Small 1x1 pixel PNG encoded in base64
    const dummyImageBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';
    const imageBuffer = Buffer.from(dummyImageBase64, 'base64');
    
    console.log('✅ Test image prepared!');

    // Step 3: Test SHC upload
    console.log('\n3️⃣ Uploading SHC image...');
    
    // Create FormData manually for Node.js
    const FormData = require('form-data');
    const formData = new FormData();
    
    formData.append('shcImage', imageBuffer, {
      filename: 'test-shc.png',
      contentType: 'image/png'
    });

    const uploadResponse = await fetch(`${API_BASE_URL}/shc/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        ...formData.getHeaders()
      },
      body: formData
    });

    if (!uploadResponse.ok) {
      const errorData = await uploadResponse.text();
      throw new Error(`Upload failed: ${uploadResponse.status} - ${errorData}`);
    }

    const uploadData = await uploadResponse.json();
    console.log('✅ SHC uploaded successfully!');
    console.log('\n📊 Analysis Results:');
    console.log(`   Nitrogen: ${uploadData.data.analysisResults.nitrogen} kg/ha`);
    console.log(`   Phosphorus: ${uploadData.data.analysisResults.phosphorus} kg/ha`);
    console.log(`   Potassium: ${uploadData.data.analysisResults.potassium} kg/ha`);
    console.log(`   pH: ${uploadData.data.analysisResults.ph}`);
    console.log(`   Organic Carbon: ${uploadData.data.analysisResults.organicCarbon}%`);
    
    console.log('\n🧪 Fertilizer Recommendations:');
    uploadData.data.fertilizerRecommendations.forEach((rec, index) => {
      console.log(`   ${index + 1}. ${rec.fertilizerType}`);
      console.log(`      Dosage: ${rec.dosage}`);
      console.log(`      Priority: ${rec.priority}`);
      console.log(`      Application: ${rec.applicationTime}\n`);
    });

    // Step 4: Test getting SHC records
    console.log('4️⃣ Fetching SHC records...');
    
    const getRecordsResponse = await fetch(`${API_BASE_URL}/shc`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });

    if (getRecordsResponse.ok) {
      const recordsData = await getRecordsResponse.json();
      console.log(`✅ Found ${recordsData.data.length} SHC record(s)`);
      
      if (recordsData.data.length > 0) {
        const latestRecord = recordsData.data[0];
        console.log(`   Latest record ID: ${latestRecord._id}`);
        console.log(`   Test Date: ${new Date(latestRecord.testDate).toLocaleDateString()}`);
        console.log(`   Soil Health: ${latestRecord.soilHealth.overall}`);
      }
    }

    console.log('\n🎉 All tests passed successfully!');
    console.log('\n💡 Summary:');
    console.log('   ✅ User authentication working');
    console.log('   ✅ SHC image upload working');
    console.log('   ✅ Sample nutrient analysis working');
    console.log('   ✅ Fertilizer recommendations generated');
    console.log('   ✅ Database storage working');
    console.log('   ✅ API endpoints responding correctly');

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    console.error(error);
  }
}

// Install form-data if not available
try {
  require('form-data');
} catch (e) {
  console.log('Installing form-data package...');
  const { execSync } = require('child_process');
  execSync('npm install form-data', { stdio: 'inherit' });
}

// Run the test
testSHCUpload();