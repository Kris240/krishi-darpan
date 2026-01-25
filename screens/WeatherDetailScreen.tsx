import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { getCompleteWeatherData } from '../src/lib/weather';
import { WeatherData } from '../src/store/useAppStore';

export default function WeatherDetailScreen({ navigation }: { navigation: any }) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async () => {
    try {
      setError(null);
      const data = await getCompleteWeatherData();
      if (data) {
        setWeatherData(data);
      } else {
        setError('Unable to fetch weather data');
      }
    } catch (err) {
      setError('Failed to load weather data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchWeather();
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) return 'sunny';
    if (lowerCondition.includes('cloud') || lowerCondition.includes('overcast')) return 'cloudy';
    if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) return 'rainy';
    if (lowerCondition.includes('snow')) return 'snow';
    if (lowerCondition.includes('thunder')) return 'thunderstorm';
    return 'partly-sunny';
  };

  const formatDay = (dateStr: string, index: number) => {
    if (index === 0) return 'Today';
    if (index === 1) return 'Tomorrow';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en', { weekday: 'long' });
  };

  // Generate hourly data from current weather (simplified for now)
  const generateHourlyData = () => {
    if (!weatherData?.current) return [];
    
    const currentHour = new Date().getHours();
    const hourlyData = [];
    
    for (let i = 0; i < 6; i++) {
      const hour = (currentHour + i) % 24;
      const temp = weatherData.current.temperature + (Math.random() - 0.5) * 4;
      
      hourlyData.push({
        time: new Date().setHours(hour, 0, 0, 0),
        icon: getWeatherIcon(weatherData.current.condition),
        temp: `${Math.round(temp)}°`
      });
    }
    
    return hourlyData.map(item => ({
      ...item,
      time: new Date(item.time).toLocaleTimeString('en', { 
        hour: 'numeric', 
        hour12: true 
      })
    }));
  };

  // Generate 7-day forecast from API response
  const generateWeeklyData = () => {
    if (!weatherData?.daily) return [];
    
    return weatherData.daily.slice(0, 7).map((day, index) => ({
      day: formatDay(day.date, index),
      icon: getWeatherIcon(day.condition),
      wind: `${weatherData.current?.windSpeed || 10} km/h`,
      temp: `${Math.round(day.maxTemp)}° / ${Math.round(day.minTemp)}°`
    }));
  };

  const hourlyData = generateHourlyData();
  const weeklyData = generateWeeklyData();

  // Generate spray windows based on weather data
  const generateSprayWindows = () => {
    if (!weatherData?.daily || !weatherData?.current) return [];
    
    const windows = [];
    const today = weatherData.daily[0];
    const tomorrow = weatherData.daily[1];
    
    // Check if tomorrow has good conditions for spraying
    if (tomorrow && tomorrow.rainChance < 30 && weatherData.current.windSpeed < 15) {
      windows.push({ time: 'Tomorrow 6-8 AM', status: 'optimal' });
    }
    
    // Check day after tomorrow
    const dayAfter = weatherData.daily[2];
    if (dayAfter && dayAfter.rainChance < 30 && weatherData.current.windSpeed < 15) {
      windows.push({ time: 'Day After 7-9 AM', status: 'optimal' });
    }
    
    return windows.length > 0 ? windows : [{ time: 'Check weather conditions', status: 'poor' }];
  };

  // Generate risk bands based on weather data
  const generateRiskBands = () => {
    if (!weatherData?.current || !weatherData?.daily) {
      return [
        { type: 'Heat', level: 'Unknown', color: newTheme.colors.textMuted, progress: 0 },
        { type: 'Rain', level: 'Unknown', color: newTheme.colors.textMuted, progress: 0 },
        { type: 'Pest', level: 'Unknown', color: newTheme.colors.textMuted, progress: 0 },
      ];
    }

    const temp = weatherData.current.temperature;
    const humidity = weatherData.current.humidity;
    const rainChance = weatherData.daily[0]?.rainChance || 0;

    // Heat risk based on temperature
    const heatRisk = temp > 35 ? { level: 'High', progress: 0.9, color: newTheme.colors.danger } :
                   temp > 30 ? { level: 'Medium', progress: 0.6, color: newTheme.colors.warning } :
                   { level: 'Low', progress: 0.3, color: newTheme.colors.success };

    // Rain risk based on precipitation chance
    const rainRisk = rainChance > 70 ? { level: 'High', progress: 0.9, color: newTheme.colors.info } :
                    rainChance > 30 ? { level: 'Medium', progress: 0.6, color: newTheme.colors.warning } :
                    { level: 'Low', progress: 0.2, color: newTheme.colors.success };

    // Pest risk based on temperature and humidity
    const pestRisk = (temp > 25 && humidity > 70) ? { level: 'High', progress: 0.8, color: newTheme.colors.danger } :
                    (temp > 20 && humidity > 50) ? { level: 'Medium', progress: 0.5, color: newTheme.colors.warning } :
                    { level: 'Low', progress: 0.2, color: newTheme.colors.success };

    return [
      { type: 'Heat', ...heatRisk },
      { type: 'Rain', ...rainRisk },
      { type: 'Pest', ...pestRisk },
    ];
  };

  const sprayWindows = generateSprayWindows();
  const riskBands = generateRiskBands();

  const WeatherIcon = ({ iconName, size = 24 }: { iconName: string; size?: number }) => {
    const iconMap: { [key: string]: string } = {
      'sunny': 'sunny',
      'partly-sunny': 'partly-sunny',
      'cloudy': 'cloudy',
      'rainy': 'rainy',
      'snow': 'snow',
      'thunderstorm': 'thunderstorm',
    };
    
    const getIconColor = (icon: string) => {
      switch (icon) {
        case 'sunny': return '#FFA500';
        case 'partly-sunny': return '#FFB84D';
        case 'cloudy': return '#87CEEB';
        case 'rainy': return '#4682B4';
        case 'snow': return '#E6E6FA';
        case 'thunderstorm': return '#483D8B';
        default: return newTheme.colors.warning;
      }
    };
    
    return (
      <Ionicons 
        name={iconMap[iconName] as any || 'partly-sunny'} 
        size={size} 
        color={getIconColor(iconName)} 
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        <ModernText variant="h3" style={styles.title}>Weather</ModernText>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => navigation?.navigate('Profile')}
        >
          <Ionicons name="person-outline" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Current Weather */}
        {loading ? (
          <ModernCard style={styles.currentWeatherCard}>
            <ModernText variant="body" color="secondary" style={styles.location}>
              Loading weather data...
            </ModernText>
          </ModernCard>
        ) : error ? (
          <ModernCard style={styles.currentWeatherCard}>
            <ModernText variant="body" color="secondary" style={styles.location}>
              {error}
            </ModernText>
          </ModernCard>
        ) : weatherData?.current ? (
          <ModernCard style={styles.currentWeatherCard}>
            <ModernText variant="body" color="secondary" style={styles.location}>
              Current Location
            </ModernText>
            <View style={styles.currentWeatherRow}>
              <View style={styles.temperatureSection}>
                <ModernText variant="h1" style={styles.temperature}>
                  {Math.round(weatherData.current.temperature)}°C
                </ModernText>
                <ModernText variant="body" color="secondary">
                  {weatherData.current.condition}
                </ModernText>
              </View>
              <WeatherIcon iconName={getWeatherIcon(weatherData.current.condition)} size={60} />
            </View>
            <View style={styles.weatherDetails}>
              <Ionicons name="flag" size={16} color={newTheme.colors.textMuted} />
              <ModernText variant="body" color="secondary" style={styles.windText}>
                Wind {weatherData.current.windSpeed} km/h
              </ModernText>
            </View>
          </ModernCard>
        ) : null}

        {/* Today's Hourly */}
        <View style={styles.sectionContainer}>
          <ModernText variant="h4" style={styles.sectionTitle}>Today</ModernText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.hourlyContainer}>
              {hourlyData.map((item, index) => (
                <View key={index} style={styles.hourlyItem}>
                  <ModernText variant="caption" color="secondary">{item.time}</ModernText>
                  <WeatherIcon iconName={item.icon} />
                  <ModernText variant="body" style={styles.hourlyTemp}>{item.temp}</ModernText>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* 7-Day Forecast */}
        <View style={styles.sectionContainer}>
          <ModernText variant="h4" style={styles.sectionTitle}>7-Day Forecast</ModernText>
          <View style={styles.weeklyContainer}>
            {weeklyData.map((item, index) => (
              <View key={index} style={styles.weeklyItem}>
                <ModernText variant="body" style={styles.dayText}>{item.day}</ModernText>
                <WeatherIcon iconName={item.icon} />
                <ModernText variant="caption" color="secondary">{item.wind}</ModernText>
                <ModernText variant="body">{item.temp}</ModernText>
              </View>
            ))}
          </View>
        </View>

        {/* Spray Windows */}
        <View style={styles.sectionContainer}>
          <ModernText variant="h4" style={styles.sectionTitle}>Spray Windows</ModernText>
          <View style={styles.sprayContainer}>
            {sprayWindows.map((window, index) => (
              <View key={index} style={{
                ...styles.sprayWindow,
                backgroundColor: window.status === 'optimal' ? newTheme.colors.success + '20' : newTheme.colors.warning + '20'
              }}>
                <Ionicons 
                  name={window.status === 'optimal' ? "checkmark-circle" : "warning"} 
                  size={20} 
                  color={window.status === 'optimal' ? newTheme.colors.success : newTheme.colors.warning} 
                />
                <ModernText 
                  variant="body" 
                  style={{
                    ...styles.sprayText,
                    color: window.status === 'optimal' ? newTheme.colors.success : newTheme.colors.warning
                  }}
                >
                  {window.time}
                </ModernText>
              </View>
            ))}
          </View>
        </View>

        {/* Risk Bands */}
        <View style={styles.sectionContainer}>
          <ModernText variant="h4" style={styles.sectionTitle}>Risk Bands</ModernText>
          <View style={styles.riskContainer}>
            {riskBands.map((risk, index) => (
              <View key={index} style={styles.riskItem}>
                <View style={styles.riskHeader}>
                  <ModernText variant="body">{risk.type}</ModernText>
                  <ModernText variant="body" style={{ ...styles.riskLevel, color: risk.color }}>
                    {risk.level}
                  </ModernText>
                </View>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: `${risk.progress * 100}%`,
                        backgroundColor: risk.color 
                      }
                    ]} 
                  />
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  backButton: {
    padding: newTheme.spacing[2],
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  profileButton: {
    padding: newTheme.spacing[2],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: newTheme.spacing[6],
    paddingBottom: 120,
  },
  currentWeatherCard: {
    padding: newTheme.spacing[6],
    marginBottom: newTheme.spacing[6],
  },
  location: {
    marginBottom: newTheme.spacing[2],
  },
  currentWeatherRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: newTheme.spacing[4],
  },
  temperatureSection: {
    flex: 1,
  },
  temperature: {
    fontSize: 48,
    fontWeight: 'bold',
    color: newTheme.colors.text,
    lineHeight: 56,
  },
  weatherDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
  },
  windText: {
    marginLeft: newTheme.spacing[1],
  },
  sectionContainer: {
    marginBottom: newTheme.spacing[6],
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[4],
  },
  hourlyContainer: {
    flexDirection: 'row',
    gap: newTheme.spacing[4],
    paddingHorizontal: newTheme.spacing[2],
  },
  hourlyItem: {
    alignItems: 'center',
    backgroundColor: newTheme.colors.surface,
    paddingVertical: newTheme.spacing[3],
    paddingHorizontal: newTheme.spacing[4],
    borderRadius: newTheme.borderRadius.lg,
    gap: newTheme.spacing[2],
    minWidth: 70,
  },
  hourlyTemp: {
    fontWeight: '600',
  },
  weeklyContainer: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: newTheme.borderRadius.lg,
    padding: newTheme.spacing[4],
    gap: newTheme.spacing[3],
  },
  weeklyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: newTheme.spacing[2],
  },
  dayText: {
    flex: 1,
    fontWeight: '500',
  },
  sprayContainer: {
    gap: newTheme.spacing[3],
  },
  sprayWindow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: newTheme.spacing[4],
    borderRadius: newTheme.borderRadius.lg,
    gap: newTheme.spacing[3],
  },
  sprayText: {
    color: newTheme.colors.success,
    fontWeight: '600',
  },
  riskContainer: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: newTheme.borderRadius.lg,
    padding: newTheme.spacing[5],
    gap: newTheme.spacing[4],
  },
  riskItem: {
    gap: newTheme.spacing[2],
  },
  riskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  riskLevel: {
    fontWeight: '600',
  },
  progressBar: {
    height: 6,
    backgroundColor: newTheme.colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
});