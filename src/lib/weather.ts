import * as Location from 'expo-location';
import { WeatherData } from '../store/useAppStore';
import { log } from './logger';
import { validateOpenMeteoResponse } from './validators';

// Weather API configuration
const OPEN_METEO_BASE_URL = 'https://api.open-meteo.com/v1';
const WEATHER_CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

// Weather code mappings for Open-Meteo
const WEATHER_CODE_MAP: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
};

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

export interface WeatherApiResponse {
  current?: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  daily?: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    weather_code: number[];
  };
}

/**
 * Request location permission and get current position
 */
export async function getCurrentLocation(): Promise<LocationData | null> {
  try {
    log.info('Starting location acquisition process');
    
    // Check if location services are enabled first
    const serviceEnabled = await Location.hasServicesEnabledAsync();
    if (!serviceEnabled) {
      log.warn('Location services are disabled');
      throw new Error('Location services are disabled. Please enable location services and try again.');
    }

    // Check current permission status
    const currentPermission = await Location.getForegroundPermissionsAsync();
    log.info('Current permission status', { status: currentPermission.status });

    // Request permission if not already granted
    if (currentPermission.status !== 'granted') {
      log.info('Requesting location permission...');
      const { status } = await Location.requestForegroundPermissionsAsync();
      log.info('Permission request result', { status });
      
      if (status !== 'granted') {
        log.warn('Location permission denied', { status });
        throw new Error('Location permission denied. Please grant location access to get weather updates.');
      }
    }

    log.info('Getting current position with high accuracy...');
    
    // Get current position with high accuracy and timeout
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
      timeInterval: 5000, // 5 seconds timeout
      distanceInterval: 0,
    });

    const locationData: LocationData = {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      accuracy: location.coords.accuracy || undefined,
    };

    log.info('Location obtained successfully', locationData);
    
    // Validate coordinates are reasonable
    if (Math.abs(locationData.latitude) > 90 || Math.abs(locationData.longitude) > 180) {
      log.error('Invalid coordinates received', new Error('Invalid coordinates'), locationData);
      throw new Error('Invalid location coordinates received');
    }

    return locationData;

  } catch (error) {
    log.error('Failed to get location', error as Error);
    return null;
  }
}

/**
 * Reverse geocode coordinates to get location name
 */
export async function getLocationName(latitude: number, longitude: number): Promise<string | null> {
  try {
    const addresses = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });

    if (addresses.length > 0) {
      const address = addresses[0];
      const parts = [
        address.city || address.subregion,
        address.region,
        address.country,
      ].filter(Boolean);
      
      return parts.join(', ') || 'Unknown location';
    }

    return null;
  } catch (error) {
    log.warn('Failed to reverse geocode location', error as Error);
    return null;
  }
}

/**
 * Fetch weather data from Open-Meteo API
 */
export async function fetchWeatherData(latitude: number, longitude: number): Promise<WeatherApiResponse | null> {
  try {
    log.info('Fetching weather data', { latitude, longitude });

    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code',
      timezone: 'auto',
      forecast_days: '7',
    });

    const url = `${OPEN_METEO_BASE_URL}/forecast?${params}`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Weather API request failed: ${response.status}`);
    }

    const data = await response.json();
    
    // Validate response
    const validation = validateOpenMeteoResponse(data);
    if (!validation.success) {
      throw new Error('Invalid weather API response format');
    }

    log.info('Weather data fetched successfully');
    return data;

  } catch (error) {
    log.error('Failed to fetch weather data', error as Error, { latitude, longitude });
    return null;
  }
}

/**
 * Transform Open-Meteo response to app weather format
 */
export function transformWeatherData(
  apiResponse: WeatherApiResponse,
  locationName?: string
): WeatherData {
  const weatherData: WeatherData = {
    lastUpdated: Date.now(),
    locationName,
  };

  // Transform current weather
  if (apiResponse.current) {
    weatherData.current = {
      temperature: Math.round(apiResponse.current.temperature_2m),
      condition: WEATHER_CODE_MAP[apiResponse.current.weather_code] || 'Unknown',
      humidity: Math.round(apiResponse.current.relative_humidity_2m),
      windSpeed: Math.round(apiResponse.current.wind_speed_10m * 10) / 10, // Round to 1 decimal
    };
  }

  // Transform daily forecast
  if (apiResponse.daily) {
    weatherData.daily = apiResponse.daily.time.slice(0, 7).map((date, index) => ({
      date,
      maxTemp: Math.round(apiResponse.daily!.temperature_2m_max[index]),
      minTemp: Math.round(apiResponse.daily!.temperature_2m_min[index]),
      rainChance: Math.round(apiResponse.daily!.precipitation_probability_max[index]),
      condition: WEATHER_CODE_MAP[apiResponse.daily!.weather_code[index]] || 'Unknown',
    }));
  }

  return weatherData;
}

/**
 * Check if weather data is stale and needs refresh
 */
export function isWeatherStale(lastUpdated?: number): boolean {
  if (!lastUpdated) return true;
  return Date.now() - lastUpdated > WEATHER_CACHE_DURATION;
}

/**
 * Clear any cached weather data (for testing/debugging)
 */
export function clearWeatherCache(): void {
  log.info('Weather cache cleared');
  // This function can be used to clear any cached weather data if needed
}

/**
 * Complete weather fetch flow with location and transformation
 */
export async function getCompleteWeatherData(): Promise<WeatherData | null> {
  try {
    log.info('Starting weather fetch process');
    
    // First, explicitly check location permissions
    const permissionStatus = await Location.getForegroundPermissionsAsync();
    log.info('Current location permission status', { status: permissionStatus.status });
    
    if (permissionStatus.status !== 'granted') {
      log.warn('Location permission not granted, cannot fetch weather');
      throw new Error('Location permission denied. Please grant location access to get weather updates.');
    }

    // Check if location services are enabled
    const serviceEnabled = await Location.hasServicesEnabledAsync();
    if (!serviceEnabled) {
      log.warn('Location services are disabled');
      throw new Error('Location services are disabled. Please enable location services and try again.');
    }

    // Get location
    log.info('Getting current location...');
    const location = await getCurrentLocation();
    if (!location) {
      throw new Error('Unable to get current location. Please check location settings.');
    }

    log.info('Location obtained', { lat: location.latitude, lon: location.longitude });

    // Get location name
    const locationName = await getLocationName(location.latitude, location.longitude);
    log.info('Location name resolved', { locationName });

    // Fetch weather data
    log.info('Fetching weather data from API...');
    const weatherResponse = await fetchWeatherData(location.latitude, location.longitude);
    if (!weatherResponse) {
      throw new Error('Unable to fetch weather data from API');
    }

    // Transform and return
    const weatherData = transformWeatherData(weatherResponse, locationName || undefined);
    
    log.event('weather_fetched', {
      location: locationName,
      hasCurrentWeather: !!weatherData.current,
      dailyForecastDays: weatherData.daily?.length || 0,
      timestamp: weatherData.lastUpdated
    });

    log.info('Weather data successfully processed');
    return weatherData;

  } catch (error) {
    log.error('Complete weather fetch failed', error as Error);
    return null;
  }
}

/**
 * Retry wrapper for network calls with exponential backoff
 */
export async function withRetry<T>(
  operation: () => Promise<T>,
  maxRetries = 3,
  baseDelayMs = 1000
): Promise<T | null> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt === maxRetries) {
        log.error(`Operation failed after ${maxRetries} attempts`, error as Error);
        return null;
      }

      const delay = baseDelayMs * Math.pow(2, attempt - 1);
      log.warn(`Operation failed, retrying in ${delay}ms (attempt ${attempt}/${maxRetries})`, error as Error);
      
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  return null;
}