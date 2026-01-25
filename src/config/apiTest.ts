/**
 * API Test Utility
 * Use this to test if the Flask API is working properly
 */

import { getApiEndpoint } from './apiConfig';

export interface APITestResult {
  success: boolean;
  message: string;
  details?: any;
  timestamp: string;
}

/**
 * Test API health endpoint with fallback URLs
 */
export const testAPIHealth = async (): Promise<APITestResult> => {
  const timestamp = new Date().toISOString();
  const { getAllApiUrls } = await import('./apiConfig');
  const urls = getAllApiUrls();
  
  for (const baseUrl of urls) {
    try {
      console.log('Testing API health at:', baseUrl);
      
  const response = await fetch(`${baseUrl}/health`, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      
      console.log('✅ API Health Check Success at:', baseUrl);
      
      return {
        success: true,
        message: `API is healthy and responding at ${baseUrl}`,
        details: { ...data, apiUrl: baseUrl },
        timestamp
      };
      
    } catch (error) {
      console.warn(`❌ API Health Check Failed at ${baseUrl}:`, error);
      continue; // Try next URL
    }
  }
  
  // All URLs failed
  return {
    success: false,
    message: `API health check failed on all URLs: ${urls.join(', ')}`,
    details: {
      triedUrls: urls,
      error: 'All connection attempts failed'
    },
    timestamp
  };
};

/**
 * Test API model info endpoint
 */
export const testAPIModelInfo = async (): Promise<APITestResult> => {
  const timestamp = new Date().toISOString();
  
  try {
    const response = await fetch(getApiEndpoint('MODEL_INFO'), {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    
    return {
      success: true,
      message: 'Model info retrieved successfully',
      details: data,
      timestamp
    };
    
  } catch (error) {
    return {
      success: false,
      message: `Model info test failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      timestamp
    };
  }
};

/**
 * Test image classification with a base64 test image
 */
export const testAPIClassification = async (imageBase64: string): Promise<APITestResult> => {
  const timestamp = new Date().toISOString();
  
  try {
    const response = await fetch(getApiEndpoint('CLASSIFY'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image: imageBase64,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (data.success && data.predictions) {
      return {
        success: true,
        message: `Classification successful. Found ${data.predictions.length} predictions.`,
        details: data,
        timestamp
      };
    } else {
      return {
        success: false,
        message: data.error || 'Classification returned no results',
        details: data,
        timestamp
      };
    }
    
  } catch (error) {
    return {
      success: false,
      message: `Classification test failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      timestamp
    };
  }
};

/**
 * Run all API tests in sequence
 */
export const runFullAPITest = async (imageBase64?: string): Promise<{
  health: APITestResult;
  modelInfo: APITestResult;
  classification?: APITestResult;
}> => {
  console.log('🧪 Starting full API test suite...');
  
  const health = await testAPIHealth();
  console.log('Health test:', health.success ? '✅' : '❌', health.message);
  
  const modelInfo = await testAPIModelInfo();
  console.log('Model info test:', modelInfo.success ? '✅' : '❌', modelInfo.message);
  
  let classification: APITestResult | undefined;
  if (imageBase64) {
    classification = await testAPIClassification(imageBase64);
    console.log('Classification test:', classification.success ? '✅' : '❌', classification.message);
  }
  
  return { health, modelInfo, classification };
};