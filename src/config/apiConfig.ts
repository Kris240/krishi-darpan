
import { API_HOST, PEST_CLASSIFICATION_PORT } from '@env';

/**
 * API Configuration
 * Update these values based on your deployment environment
 */

export const API_CONFIG = {
  // Local development (when running Flask API on same machine)
  LOCAL_URL: `http://${API_HOST}:${PEST_CLASSIFICATION_PORT}`,
  // For testing on physical device (replace with your computer's IP)
  DEVELOPMENT_URL: `http://${API_HOST}:${PEST_CLASSIFICATION_PORT}`,
  // Production server (replace with your production server URL)
  PRODUCTION_URL: 'https://your-production-server.com',
  // Current environment - change this based on your setup
  CURRENT_ENV: 'DEVELOPMENT' as 'LOCAL' | 'DEVELOPMENT' | 'PRODUCTION',
  
  // API endpoints
  ENDPOINTS: {
    CLASSIFY: '/api/classify',
    HEALTH: '/health',
    MODEL_INFO: '/api/model-info',
    PEST_INFO: '/api/pest-info',
  },
  
  TIMEOUT: 30000,
};

/**
 * Get the current API base URL based on environment
 */
export const getApiBaseUrl = (): string => {
  switch (API_CONFIG.CURRENT_ENV) {
    case 'DEVELOPMENT':
      return API_CONFIG.DEVELOPMENT_URL;
    case 'PRODUCTION':
      return API_CONFIG.PRODUCTION_URL;
    case 'LOCAL':
    default:
      return API_CONFIG.LOCAL_URL;
  }
};

/**
 * Get all possible API URLs to try (for fallback)
 */
export const getAllApiUrls = (): string[] => {
  return [
    API_CONFIG.DEVELOPMENT_URL, // Try network IP first
    API_CONFIG.LOCAL_URL,       // Then localhost
  ];
};

/**
 * Get full API endpoint URL
 */
export const getApiEndpoint = (endpoint: keyof typeof API_CONFIG.ENDPOINTS): string => {
  return `${getApiBaseUrl()}${API_CONFIG.ENDPOINTS[endpoint]}`;
};