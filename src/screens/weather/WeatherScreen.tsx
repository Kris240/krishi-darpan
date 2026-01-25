import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Linking,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FloatingChatbotButton from '../../../components/FloatingChatbotButton';
import { getCompleteWeatherData, withRetry } from '../../lib/weather';
import { useAppStore, useWeather } from '../../store/useAppStore';
import { logger } from '../../utils/logger';

interface WeatherScreenProps {
  navigation: any;
}

interface HourlyForecast {
  time: string;
  temperature: number;
  icon: string;
  precipitation: number;
}

interface DailyForecast {
  day: string;
  high: number;
  low: number;
  icon: string;
  precipitation: number;
  humidity: number;
}

import * as Location from 'expo-location';

export const WeatherScreen: React.FC<WeatherScreenProps> = ({ navigation }) => {
  const weather = useWeather();
  const { setWeather, user } = useAppStore();

  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [apiWeather, setApiWeather] = useState<any>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  // Enhanced mock data for demonstration
  const hourlyForecast: HourlyForecast[] = [
    { time: '12 PM', temperature: 28, icon: 'sunny', precipitation: 0 },
    { time: '1 PM', temperature: 30, icon: 'sunny', precipitation: 0 },
    { time: '2 PM', temperature: 32, icon: 'partly-sunny', precipitation: 10 },
    { time: '3 PM', temperature: 31, icon: 'cloudy', precipitation: 20 },
    { time: '4 PM', temperature: 29, icon: 'rainy', precipitation: 60 },
    { time: '5 PM', temperature: 27, icon: 'rainy', precipitation: 80 },
  ];

  const dailyForecast: DailyForecast[] = [
    { day: 'Today', high: 32, low: 24, icon: 'partly-sunny', precipitation: 40, humidity: 65 },
    { day: 'Tomorrow', high: 30, low: 23, icon: 'rainy', precipitation: 80, humidity: 75 },
    { day: 'Wed', high: 28, low: 22, icon: 'rainy', precipitation: 90, humidity: 80 },
    { day: 'Thu', high: 31, low: 24, icon: 'cloudy', precipitation: 30, humidity: 60 },
    { day: 'Fri', high: 33, low: 25, icon: 'sunny', precipitation: 10, humidity: 55 },
    { day: 'Sat', high: 34, low: 26, icon: 'sunny', precipitation: 5, humidity: 50 },
    { day: 'Sun', high: 35, low: 27, icon: 'sunny', precipitation: 0, humidity: 45 },
  ];

  useEffect(() => {
    // Check if user already has location stored
    if (user?.location) {
      setLocation({ latitude: user.location.lat, longitude: user.location.lon });
      return;
    }
    // If no stored location, request permission and get location
    (async () => {
      setLocationError(null);
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setLocationError('Location permission is required to fetch weather data.');
          return;
        }
        let loc = await Location.getCurrentPositionAsync({});
        setLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      } catch (e) {
        setLocationError('Failed to get location. Please check your device settings.');
      }
    })();
  }, [user]);

  useEffect(() => {
    if (location) {
      fetchWeatherFromAPI(location.latitude, location.longitude);
    }
  }, [location]);

  // Auto-update weather every 5 minutes while screen is open
  useEffect(() => {
    if (!location) return;
    const interval = setInterval(() => {
      fetchWeatherFromAPI(location.latitude, location.longitude);
    }, 5 * 60 * 1000); // 5 minutes
    return () => clearInterval(interval);
  }, [location]);

  const fetchWeatherFromAPI = async (latitude: number, longitude: number) => {
    setLoading(true);
    try {
  const api = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=646824f2b7b86caffec1d0b16ea77f79&units=metric`; // external API, not backend
      const response = await fetch(api);
      const data = await response.json();
      setApiWeather(data);
    } catch (error) {
      Alert.alert('Weather Error', 'Unable to fetch weather from OpenWeatherMap.');
    } finally {
      setLoading(false);
    }
  };

  const handleWeatherRefresh = async () => {
    if (loading) return;

    setLoading(true);
    try {
      logger.info('Fetching detailed weather data');
      const weatherData = await withRetry(getCompleteWeatherData, 3, 1000);
      
      if (weatherData) {
        setWeather(weatherData);
        logger.info('weather_detailed_fetch_success', {
          location: weatherData.locationName,
          hasCurrentWeather: !!weatherData.current,
        });
      }
    } catch (error) {
      logger.error('Detailed weather fetch failed', error as Error);
      Alert.alert('Weather Error', 'Unable to get detailed weather data');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await handleWeatherRefresh();
    setRefreshing(false);
  };

  const requestLocationPermission = async () => {
    console.log('Allow Location button pressed');
    setLocationError(null);
    setLoading(true);
    
    try {
      console.log('Requesting location permission...');
      
      // First check current permission status
      let { status } = await Location.getForegroundPermissionsAsync();
      console.log('Current permission status:', status);
      
      // If permission is denied or undetermined, request it
      if (status !== 'granted') {
        console.log('Requesting new permission...');
        const result = await Location.requestForegroundPermissionsAsync();
        status = result.status;
        console.log('New permission status:', status);
      }
      
      if (status !== 'granted') {
        if (status === 'denied') {
          // User denied permission, show message to go to settings
          Alert.alert(
            'Location Permission Required',
            'This app needs location access to provide weather information. Please enable location permission in your device settings.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: () => {
                // On Android/iOS, this will open the app settings
                Linking.openSettings();
              }}
            ]
          );
          setLocationError('Location permission denied. Tap "Allow Location" again or enable in device settings.');
        } else {
          setLocationError('Location permission is required to fetch weather data.');
        }
        setLoading(false);
        return;
      }
      
      console.log('Permission granted, getting location...');
      let loc = await Location.getCurrentPositionAsync({});
      console.log('Location obtained:', loc.coords);
      
      const newLocation = { 
        latitude: loc.coords.latitude, 
        longitude: loc.coords.longitude 
      };
      setLocation(newLocation);
      
      // Fetch weather data with the new location
      await fetchWeatherFromAPI(newLocation.latitude, newLocation.longitude);
      
    } catch (e) {
      console.log('Error in requestLocationPermission:', e);
      setLocationError('Failed to get location. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getWeatherIcon = (iconName: string): any => {
    const iconMap: { [key: string]: any } = {
      'sunny': 'sunny',
      'partly-sunny': 'partly-sunny',
      'cloudy': 'cloudy',
      'rainy': 'rainy',
    };
    return iconMap[iconName] || 'sunny';
  };

  const renderCurrentWeather = () => {
    console.log('📍 renderCurrentWeather - locationError:', locationError, 'loading:', loading);
    
    if (locationError) {
      return (
        <View style={styles.currentWeatherCard}>
          <Text style={{ color: 'red', textAlign: 'center', marginVertical: 20 }}>{locationError}</Text>
          <TouchableOpacity 
            style={styles.allowLocationButton}
            onPress={() => {
              console.log('🔥 Button touched! Loading state:', loading);
              if (!loading) {
                requestLocationPermission();
              }
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="location-outline" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={styles.allowLocationButtonText}>
              {loading ? 'Requesting...' : 'Allow Location'}
            </Text>
          </TouchableOpacity>
        </View>
      );
    }
    if (loading && !apiWeather) {
      return (
        <View style={styles.currentWeatherCard}>
          <Text style={{ textAlign: 'center', marginVertical: 20 }}>Fetching location and weather...</Text>
        </View>
      );
    }
    if (!apiWeather) {
      return (
        <View style={styles.currentWeatherCard}>
          <Text style={{ textAlign: 'center', marginVertical: 20 }}>Weather data not available.</Text>
        </View>
      );
    }
    return (
      <View style={styles.currentWeatherCard}>
        <View style={styles.currentWeatherHeader}>
          <View>
            <Text style={styles.locationText}>
              {weather?.locationName || apiWeather?.name || 'Current Location'}
            </Text>
            <Text style={styles.lastUpdatedText}>
              Last updated: {getCurrentTime()}
            </Text>
          </View>
          <TouchableOpacity onPress={() => location && fetchWeatherFromAPI(location.latitude, location.longitude)} disabled={loading}>
            <Ionicons 
              name="refresh" 
              size={24} 
              color={loading ? '#999999' : '#1C7C54'} 
            />
          </TouchableOpacity>
        </View>

        <View style={styles.currentWeatherContent}>
          <View style={styles.temperatureSection}>
            <Text style={styles.currentTemperature}>
              {apiWeather?.main?.temp ? `${apiWeather.main.temp}°C` : '--°C'}
            </Text>
            <Text style={styles.weatherDescription}>
              {apiWeather?.weather?.[0]?.description || 'Partly Cloudy'}
            </Text>
          </View>
          <View style={styles.weatherIcon}>
            <Ionicons 
              name={getWeatherIcon(apiWeather?.weather?.[0]?.main?.toLowerCase() || 'partly-sunny')} 
              size={80} 
              color="#FFA726" 
            />
          </View>
        </View>

        <View style={styles.weatherMetrics}>
          <View style={styles.metricItem}>
            <Ionicons name="water" size={20} color="#2196F3" />
            <Text style={styles.metricLabel}>Humidity</Text>
            <Text style={styles.metricValue}>
              {apiWeather?.main?.humidity ?? '--'}%
            </Text>
          </View>
          <View style={styles.metricItem}>
            <Ionicons name="eye" size={20} color="#2196F3" />
            <Text style={styles.metricLabel}>Visibility</Text>
            <Text style={styles.metricValue}>{apiWeather?.visibility ? `${apiWeather.visibility / 1000} km` : '--'}</Text>
          </View>
          <View style={styles.metricItem}>
            <Ionicons name="speedometer" size={20} color="#2196F3" />
            <Text style={styles.metricLabel}>Pressure</Text>
            <Text style={styles.metricValue}>{apiWeather?.main?.pressure ?? '--'} hPa</Text>
          </View>
          <View style={styles.metricItem}>
            <Ionicons name="leaf" size={20} color="#2196F3" />
            <Text style={styles.metricLabel}>Wind</Text>
            <Text style={styles.metricValue}>
              {apiWeather?.wind?.speed ? `${apiWeather.wind.speed} m/s` : '--'}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const renderHourlyForecast = () => (
    <View style={styles.forecastCard}>
      <Text style={styles.forecastTitle}>Hourly Forecast</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.hourlyScroll}
      >
        {hourlyForecast.map((hour, index) => (
          <View key={index} style={styles.hourlyItem}>
            <Text style={styles.hourlyTime}>{hour.time}</Text>
            <Ionicons 
              name={getWeatherIcon(hour.icon)} 
              size={32} 
              color="#FFA726" 
              style={styles.hourlyIcon}
            />
            <Text style={styles.hourlyTemp}>{hour.temperature}°</Text>
            <View style={styles.precipitationContainer}>
              <Ionicons name="water" size={12} color="#2196F3" />
              <Text style={styles.precipitationText}>{hour.precipitation}%</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const renderDailyForecast = () => (
    <View style={styles.forecastCard}>
      <Text style={styles.forecastTitle}>7-Day Forecast</Text>
      {dailyForecast.map((day, index) => (
        <View key={index} style={styles.dailyItem}>
          <Text style={styles.dayText}>{day.day}</Text>
          <View style={styles.dailyWeatherInfo}>
            <Ionicons 
              name={getWeatherIcon(day.icon)} 
              size={24} 
              color="#FFA726" 
            />
            <View style={styles.dailyDetails}>
              <View style={styles.temperatureRange}>
                <Text style={styles.highTemp}>{day.high}°</Text>
                <Text style={styles.lowTemp}>{day.low}°</Text>
              </View>
              <View style={styles.dailyMetrics}>
                <View style={styles.dailyMetric}>
                  <Ionicons name="water" size={14} color="#2196F3" />
                  <Text style={styles.dailyMetricText}>{day.precipitation}%</Text>
                </View>
                <View style={styles.dailyMetric}>
                  <Ionicons name="thermometer" size={14} color="#FF9800" />
                  <Text style={styles.dailyMetricText}>{day.humidity}%</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Weather</Text>
  <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {renderCurrentWeather()}
        {renderHourlyForecast()}
        {renderDailyForecast()}

        {/* Agricultural Advisory */}
        <View style={styles.advisoryCard}>
          <View style={styles.advisoryHeader}>
            <Ionicons name="leaf" size={24} color="#4CAF50" />
            <Text style={styles.advisoryTitle}>Farm Advisory</Text>
          </View>
          <Text style={styles.advisoryText}>
            Good conditions for irrigation. Expected rain in the evening may help with soil moisture.
            Consider delaying pesticide application due to high humidity forecast.
          </Text>
        </View>
      </ScrollView>
      <FloatingChatbotButton />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  currentWeatherCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  currentWeatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  lastUpdatedText: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
  },
  currentWeatherContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  temperatureSection: {
    flex: 1,
  },
  currentTemperature: {
    fontSize: 48,
    fontWeight: '300',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  weatherDescription: {
    fontSize: 16,
    color: '#666666',
    textTransform: 'capitalize',
  },
  weatherIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricLabel: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
    marginBottom: 2,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  forecastCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  forecastTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  hourlyScroll: {
    marginBottom: 8,
  },
  hourlyItem: {
    alignItems: 'center',
    marginRight: 20,
    padding: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    minWidth: 80,
  },
  hourlyTime: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 8,
  },
  hourlyIcon: {
    marginBottom: 8,
  },
  hourlyTemp: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  precipitationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  precipitationText: {
    fontSize: 10,
    color: '#2196F3',
    marginLeft: 2,
  },
  dailyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    width: 80,
  },
  dailyWeatherInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dailyDetails: {
    flex: 1,
    marginLeft: 12,
  },
  temperatureRange: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  highTemp: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginRight: 8,
  },
  lowTemp: {
    fontSize: 14,
    color: '#666666',
  },
  dailyMetrics: {
    flexDirection: 'row',
    gap: 12,
  },
  dailyMetric: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dailyMetricText: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 2,
  },
  advisoryCard: {
    backgroundColor: '#E8F5E8',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  advisoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  advisoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginLeft: 8,
  },
  advisoryText: {
    fontSize: 14,
    color: '#1B5E20',
    lineHeight: 20,
  },
  allowLocationButton: {
    backgroundColor: '#2196F3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 12,
    alignSelf: 'center',
    minHeight: 44, // Ensure minimum touch target
    zIndex: 1000, // Ensure it's above other elements
  },
  allowLocationButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});