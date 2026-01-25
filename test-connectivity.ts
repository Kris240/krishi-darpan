// Test API connectivity from the mobile app environment
import apiService from './src/services/apiService';

async function testApiConnectivity() {
  console.log('🧪 Testing API connectivity...');
  
  try {
    // Test a simple API call to check if the backend is reachable
  const response = await fetch('http://10.12.41.33:3000/health');
    const data = await response.json();
    console.log('✅ Backend Health Check:', data);
    
    // Test user authentication status
    const isAuth = await apiService.isAuthenticated();
    console.log('🔐 Authentication Status:', isAuth);
    
    return true;
  } catch (error) {
    console.error('❌ API Test Error:', error);
    return false;
  }
}

// Export for use in development
export { testApiConnectivity };
