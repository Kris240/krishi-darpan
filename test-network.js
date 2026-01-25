// Simple network test script
const axios = require('axios');

async function testApis() {
  console.log('Testing API connectivity...');
  
  try {
    // Test crop prediction API health
    console.log('Testing crop prediction API...');
  const healthResponse = await axios.get('http://10.12.41.33:5000/health', {
      timeout: 5000
    });
    console.log('Crop API Health:', healthResponse.data);
  } catch (error) {
    console.log('Crop API Error:', error.message);
  }

  try {
    // Test Google Earth Engine API
    console.log('Testing Google Earth Engine API...');
  const geeResponse = await axios.get('http://10.12.41.33:5001/health', {
      timeout: 5000
    });
    console.log('GEE API Health:', geeResponse.data);
  } catch (error) {
    console.log('GEE API Error:', error.message);
  }

  // Test with POST request similar to the app
  try {
    console.log('Testing crop prediction POST...');
    const testData = {
      ndvi: 0.42,
      lat: 31.326,
      lon: 75.5762,
      temp: 28.64,
      rainfall: 26.37,
      ndwi: -0.4459,
      evi: 0.25,
      season: 'Kharif',
      soil_ph: 7.87,
      clay_pct: 27.41
    };
    
  const response = await axios.post('http://10.12.41.33:5000/predict', testData, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 30000
    });
    console.log('Crop Prediction Success:', response.data.results?.[0]?.top3?.length || 0, 'crops found');
  } catch (error) {
    console.log('Crop Prediction POST Error:', error.message);
  }
}

testApis();