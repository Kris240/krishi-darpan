import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshControl, SafeAreaView, ScrollView, StatusBar, StyleSheet, TouchableOpacity, View } from 'react-native';
import FloatingChatbotButton from '../components/FloatingChatbotButton';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import { lightTheme } from '../constants/newTheme';
import { useLanguage } from '../src/context/LanguageContext';
import { getCompleteWeatherData } from '../src/lib/weather';
import { WeatherData } from '../src/store/useAppStore';
import responsive from '../src/utils/responsive';
import { t } from '../src/utils/translations';

const { wp, hp, spacing, fontSize, borderRadius, iconSize, moderateScale } = responsive;

export default function NewWeatherScreen() {
  const theme = lightTheme;
  const { language } = useLanguage();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [locationPermission, setLocationPermission] = useState<'granted' | 'denied' | 'pending'>('pending');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  
  // Auto-refresh interval
  const refreshInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const isFirstLoad = useRef(true);

  const fetchWeather = async (forceRefresh = false, isBackground = false) => {
    try {
      setError(null);
      
      // Only show loading on first load or manual refresh
      if (!isBackground || isFirstLoad.current) {
        setLoading(true);
      }
      
      // Clear previous data if force refresh
      if (forceRefresh) {
        setWeatherData(null);
      }
      
      console.log(isBackground ? '🔄 Background weather update...' : '🌤️ Fetching weather data...');
      const data = await getCompleteWeatherData();
      
      if (data) {
        setWeatherData(data);
        setLocationPermission('granted');
        setLastUpdated(new Date());
        isFirstLoad.current = false;
        // Removed success message after location permission is granted
      } else {
        if (!isBackground) {
          setError(t('weather', 'errorFetchWeather', language));
        }
      }
    } catch (err: any) {
      console.error('Weather fetch error:', err);
      
      // Don't show errors for background updates if we already have data
      if (!isBackground || !weatherData) {
        // Check if it's a location permission error
        if (err.message?.includes('permission') || err.message?.includes('location')) {
          setLocationPermission('denied');
          setError('Location access required for weather updates. Please grant location permission and try again.');
        } else {
          setError('Failed to load weather data. Please check your internet connection.');
        }
      }
    } finally {
      if (!isBackground || isFirstLoad.current) {
        setLoading(false);
      }
      setRefreshing(false);
    }
  };

  // Auto-refresh every 15 minutes
  const startAutoRefresh = useCallback(() => {
    if (refreshInterval.current) {
      clearInterval(refreshInterval.current);
    }
    
    refreshInterval.current = setInterval(() => {
      console.log('🔄 Auto-refreshing weather data...');
      fetchWeather(false, true); // Background refresh
    }, 5 * 60 * 1000); // 5 minutes
  }, []);

  const stopAutoRefresh = useCallback(() => {
    if (refreshInterval.current) {
      clearInterval(refreshInterval.current);
      refreshInterval.current = null;
    }
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchWeather(true);
  };

  // Initial load
  useEffect(() => {
    console.log('WeatherScreen mounted, starting initial fetch...');
    fetchWeather(false);
  }, []);

  // Auto-refresh when screen is focused
  useFocusEffect(
    useCallback(() => {
      startAutoRefresh();
      
      // If data is older than 5 minutes, refresh it
      if (lastUpdated) {
        const timeSinceUpdate = Date.now() - lastUpdated.getTime();
        if (timeSinceUpdate > 5 * 60 * 1000) {
          console.log('🔄 Data is stale, refreshing...');
          fetchWeather(false, true);
        }
      }

      return () => {
        stopAutoRefresh();
      };
    }, [lastUpdated, startAutoRefresh, stopAutoRefresh])
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAutoRefresh();
    };
  }, [stopAutoRefresh]);

  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('clear')) return 'sunny';
    if (lowerCondition.includes('cloud') || lowerCondition.includes('overcast')) return 'cloudy';
    if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) return 'rainy';
    if (lowerCondition.includes('snow')) return 'snow';
    if (lowerCondition.includes('thunder')) return 'thunderstorm';
    if (lowerCondition.includes('fog')) return 'cloudy';
    return 'partly-sunny';
  };

  const getWeatherIconColor = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) return '#FFA500';
    if (lowerCondition.includes('cloud')) return '#87CEEB';
    if (lowerCondition.includes('rain')) return '#4682B4';
    if (lowerCondition.includes('snow')) return '#E6E6FA';
    if (lowerCondition.includes('thunder')) return '#483D8B';
    return '#FFA500';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <ModernText variant="h2" weight="bold">Weather</ModernText>
          <ModernText variant="body" color="secondary">
            {weatherData?.locationName || 'Loading location...'}
          </ModernText>
        </View>

        {locationPermission === 'denied' ? (
          <ModernCard style={styles.errorCard}>
            <View style={styles.errorContent}>
              <Ionicons name="location-outline" size={32} color={theme.colors.warning} />
              <ModernText variant="h4" align="center" weight="semibold" style={{...styles.errorText, marginTop: theme.spacing[3]}}>
                Location Access Required
              </ModernText>
              <ModernText variant="body" align="center" color="secondary" style={styles.errorText}>
                Please grant location permission to get accurate weather forecasts for your area.
              </ModernText>
              <TouchableOpacity style={[styles.retryButton, { backgroundColor: theme.colors.primary, paddingHorizontal: theme.spacing[6] }]} onPress={() => fetchWeather(true)}>
                <ModernText variant="body" color="primary" style={{ color: 'white' }}>Grant Permission</ModernText>
              </TouchableOpacity>
            </View>
          </ModernCard>
        ) : loading ? (
          <ModernCard style={styles.loadingCard}>
            <View style={styles.errorContent}>
              <Ionicons name="refresh" size={24} color={theme.colors.primary} />
              <ModernText variant="body" align="center" color="secondary" style={styles.errorText}>
                Getting your location and weather data...
              </ModernText>
            </View>
          </ModernCard>
        ) : error ? (
          <ModernCard style={styles.errorCard}>
            <View style={styles.errorContent}>
              <Ionicons name="warning" size={24} color={theme.colors.danger} />
              <ModernText variant="body" align="center" color="secondary" style={styles.errorText}>
                {error}
              </ModernText>
              <TouchableOpacity style={styles.retryButton} onPress={() => fetchWeather(true)}>
                <ModernText variant="body" color="primary">Tap to retry</ModernText>
              </TouchableOpacity>
            </View>
          </ModernCard>
        ) : weatherData && locationPermission === 'granted' ? (
          <>
            {/* Current Weather */}
            {weatherData.current && (
              <ModernCard style={styles.currentWeatherCard}>
                <View style={styles.currentWeatherContent}>
                  <View style={styles.currentTemp}>
                    <Ionicons 
                      name={getWeatherIcon(weatherData.current.condition)} 
                      size={48} 
                      color={theme.colors.primary} 
                    />
                    <ModernText variant="h1" weight="bold" style={styles.temperature}>
                      {weatherData.current.temperature}°C
                    </ModernText>
                  </View>
                  <ModernText variant="h4" style={styles.condition}>
                    {weatherData.current.condition}
                  </ModernText>
                  <View style={styles.weatherDetails}>
                    <View style={styles.weatherDetail}>
                      <Ionicons name="water" size={16} color={theme.colors.secondary} />
                      <ModernText variant="caption" color="secondary">
                        {weatherData.current.humidity}% Humidity
                      </ModernText>
                    </View>
                    <View style={styles.weatherDetail}>
                      <Ionicons name="flag" size={16} color={theme.colors.secondary} />
                      <ModernText variant="caption" color="secondary">
                        {weatherData.current.windSpeed} km/h Wind
                      </ModernText>
                    </View>
                  </View>
                </View>
              </ModernCard>
            )}

            {/* 7-Day Forecast */}
            {weatherData.daily && weatherData.daily.length > 0 && (
              <ModernCard style={styles.forecastCard}>
                <ModernText variant="h4" weight="semibold" style={styles.forecastTitle}>
                  7-Day Forecast
                </ModernText>
                {weatherData.daily.slice(0, 7).map((day, index) => (
                  <View key={index} style={styles.forecastItem}>
                    <View style={styles.forecastDate}>
                      <ModernText variant="body" weight="medium">
                        {formatDate(day.date)}
                      </ModernText>
                    </View>
                    <View style={styles.forecastWeather}>
                      <Ionicons 
                        name={getWeatherIcon(day.condition)} 
                        size={28} 
                        color={getWeatherIconColor(day.condition)} 
                      />
                    </View>
                    <View style={styles.forecastTemp}>
                      <ModernText variant="body" weight="semibold" style={styles.tempHigh}>
                        {Math.round(day.maxTemp)}° 
                      </ModernText>
                      <ModernText variant="body" color="secondary" style={styles.tempLow}>
                        {Math.round(day.minTemp)}°
                      </ModernText>
                    </View>
                    <View style={styles.forecastMetrics}>
                      <View style={styles.forecastMetric}>
                        <Ionicons name="rainy" size={16} color="#4A90E2" />
                        <ModernText variant="caption" color="secondary">
                          {day.rainChance}%
                        </ModernText>
                      </View>
                      <View style={styles.forecastMetric}>
                        <Ionicons name="thermometer-outline" size={16} color="#FF8C00" />
                        <ModernText variant="caption" color="secondary">
                          {weatherData.current?.humidity || 65}%
                        </ModernText>
                      </View>
                    </View>
                  </View>
                ))}
              </ModernCard>
            )}

            {/* Farm Advisory */}
            <ModernCard style={styles.advisoryCard}>
              <View style={styles.advisoryHeader}>
                <Ionicons name="leaf" size={20} color={theme.colors.success} />
                <ModernText variant="h4" weight="semibold" style={styles.advisoryTitle}>
                  Farm Advisory
                </ModernText>
              </View>
              
              {weatherData.current && weatherData.daily && (
                <View style={styles.advisoryContent}>
                  {/* Irrigation Advisory */}
                  <ModernText variant="body" style={styles.advisoryText}>
                    {weatherData.daily[0]?.rainChance > 60 
                      ? "Good conditions for irrigation. Expected rain in the evening may help with soil moisture. Consider reducing water schedule for next 2-3 days."
                      : weatherData.current.humidity < 40
                      ? "Low humidity detected. Increase irrigation frequency and consider mulching to retain soil moisture."
                      : "Normal irrigation schedule recommended. Monitor soil moisture levels regularly."
                    }
                  </ModernText>
                  
                  {/* Crop Management Advisory */}
                  <View style={styles.advisorySection}>
                    <ModernText variant="body" weight="medium" style={styles.sectionTitle}>
                      Crop Management:
                    </ModernText>
                    {weatherData.current.temperature > 32 ? (
                      <ModernText variant="body" style={styles.advisoryText}>
                        • High temperature stress - provide shade for sensitive crops
                        • Increase irrigation frequency during peak hours (10 AM - 4 PM)
                        • Avoid heavy field operations during midday
                      </ModernText>
                    ) : (
                      <ModernText variant="body" style={styles.advisoryText}>
                        • Optimal temperature for most field operations
                        • Good conditions for transplanting and planting
                        • Regular field monitoring recommended
                      </ModernText>
                    )}
                  </View>
                  
                  {/* Spray and Treatment Advisory */}
                  {weatherData.current.windSpeed > 10 ? (
                    <View style={styles.advisorySection}>
                      <ModernText variant="body" weight="medium" style={styles.sectionTitle}>
                        ⚠️ Spray Operations:
                      </ModernText>
                      <ModernText variant="body" style={styles.advisoryText}>
                        High wind conditions detected. Postpone pesticide/fungicide applications to avoid drift and reduced effectiveness.
                      </ModernText>
                    </View>
                  ) : weatherData.daily[0]?.rainChance > 70 ? (
                    <View style={styles.advisorySection}>
                      <ModernText variant="body" weight="medium" style={styles.sectionTitle}>
                        🌧️ Weather Alert:
                      </ModernText>
                      <ModernText variant="body" style={styles.advisoryText}>
                        Rain expected within 24 hours. Complete any pending spray operations today or wait for clear weather window.
                      </ModernText>
                    </View>
                  ) : (
                    <View style={styles.advisorySection}>
                      <ModernText variant="body" weight="medium" style={styles.sectionTitle}>
                        ✅ Favorable Conditions:
                      </ModernText>
                      <ModernText variant="body" style={styles.advisoryText}>
                        Good weather for field operations including spraying, harvesting, and general farm activities.
                      </ModernText>
                    </View>
                  )}
                </View>
              )}
            </ModernCard>

            {/* Last Updated */}
            {weatherData.lastUpdated && (
              <ModernText variant="caption" color="secondary" align="center" style={styles.lastUpdated}>
                Last updated: {new Date(weatherData.lastUpdated).toLocaleTimeString()}
              </ModernText>
            )}
          </>
        ) : null}
      </ScrollView>
      {/* Force overlay of chatbot icon */}
      <View pointerEvents="box-none" style={{ position: 'absolute', bottom: 0, right: 0, left: 0, zIndex: 999 }}>
        <FloatingChatbotButton />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl * 2,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxl,
  },
  loadingCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    paddingVertical: spacing.xxxl * 2,
  },
  errorCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: '#FFF5F5',
    borderColor: '#FEB2B2',
    borderWidth: moderateScale(1),
  },
  errorContent: {
    alignItems: 'center',
    padding: spacing.lg,
  },
  errorText: {
    marginVertical: spacing.sm,
  },
  retryButton: {
    marginTop: spacing.sm,
    padding: spacing.sm,
  },
  currentWeatherCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.xxl,
  },
  currentWeatherContent: {
    alignItems: 'center',
  },
  currentTemp: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  temperature: {
    marginLeft: spacing.md,
  },
  condition: {
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  weatherDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: spacing.md,
  },
  weatherDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  forecastCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  forecastTitle: {
    marginBottom: spacing.lg,
  },
  forecastItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: moderateScale(1),
    borderBottomColor: lightTheme.colors.surfaceVariant,
    minHeight: moderateScale(60),
  },
  forecastDate: {
    flex: 2,
    paddingRight: spacing.sm,
  },
  forecastWeather: {
    flex: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  forecastCondition: {
    fontSize: fontSize.xs,
  },
  forecastTemp: {
    flex: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  tempHigh: {
    fontSize: fontSize.md,
    marginRight: spacing.sm,
  },
  tempLow: {
    fontSize: fontSize.md,
    opacity: 0.7,
  },
  forecastMetrics: {
    flex: 2.5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: spacing.sm,
  },
  forecastMetric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
    minWidth: moderateScale(50),
  },
  forecastRain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: spacing.xs,
  },
  insightsCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  insightsTitle: {
    marginBottom: spacing.md,
  },
  insight: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  advisoryCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
    backgroundColor: '#F0F8F0',
    borderLeftWidth: moderateScale(4),
    borderLeftColor: lightTheme.colors.success,
  },
  advisoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  advisoryTitle: {
    marginLeft: spacing.xs,
  },
  advisoryContent: {
    gap: spacing.md,
  },
  advisoryText: {
    lineHeight: fontSize.base * 1.5,
    color: '#2D5016',
  },
  advisorySection: {
    marginTop: spacing.sm,
  },
  sectionTitle: {
    marginBottom: spacing.xs,
    color: '#1B4B0C',
  },
  lastUpdated: {
    marginBottom: spacing.xxl,
  },
});