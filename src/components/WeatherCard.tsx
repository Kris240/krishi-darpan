import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import {
    ActivityIndicator,
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';
import { WeatherData } from '../store/useAppStore';

interface WeatherCardProps {
  weather: WeatherData | null;
  onRefresh?: () => void;
  onRetry?: () => void;
  loading?: boolean;
  error?: string;
  style?: ViewStyle;
  compact?: boolean; // if true, keep tighter paddings
}

export const WeatherCard: React.FC<WeatherCardProps> = ({
  weather,
  onRefresh,
  onRetry,
  loading = false,
  error,
  style,
  compact = false,
}) => {
  // Mount animation (fade + slight rise)
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(14)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 500, useNativeDriver: true })
    ]).start();
  }, [opacity, translateY]);
  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.centerContent}>
          <ActivityIndicator size="small" color="#1C7C54" />
          <Text style={styles.loadingText}>Getting weather...</Text>
        </View>
      );
    }

    if (error && !weather) {
      return (
        <View style={styles.centerContent}>
          <Ionicons name="cloud-offline" size={32} color="#999999" />
          <Text style={styles.errorText}>{error}</Text>
          {onRetry && (
            <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          )}
        </View>
      );
    }

    if (!weather || !weather.current) {
      return (
        <View style={styles.centerContent}>
          <Ionicons name="location" size={32} color="#1C7C54" />
          <Text style={styles.placeholderText}>Enable Weather</Text>
          <Text style={styles.placeholderSubtext}>
            Get personalized forecasts for your location
          </Text>
          {onRetry && (
            <TouchableOpacity style={styles.enableButton} onPress={onRetry}>
              <Text style={styles.enableButtonText}>Enable Location</Text>
            </TouchableOpacity>
          )}
        </View>
      );
    }

    return (
      <View style={styles.weatherContent}>
        {/* Header */}
        <View style={styles.weatherHeader}>
          <View style={styles.locationInfo}>
            <Ionicons name="location-outline" size={16} color="#666666" />
            <Text style={styles.locationText}>
              {weather.locationName || 'Your location'}
            </Text>
          </View>
          {onRefresh && (
            <TouchableOpacity onPress={onRefresh}>
              <Ionicons name="refresh" size={18} color="#1C7C54" />
            </TouchableOpacity>
          )}
        </View>

        {/* Current Weather */}
        <View style={styles.currentWeather}>
          <View style={styles.tempContainer}>
            <Text style={styles.temperature}>
              {weather.current.temperature}°
            </Text>
            <Text style={styles.condition}>{weather.current.condition}</Text>
          </View>
          <View style={styles.detailsContainer}>
            <View style={styles.detail}>
              <Ionicons name="water" size={14} color="#666666" />
              <Text style={styles.detailText}>{weather.current.humidity}%</Text>
            </View>
            <View style={styles.detail}>
              <Ionicons name="speedometer" size={14} color="#666666" />
              <Text style={styles.detailText}>
                {weather.current.windSpeed} km/h
              </Text>
            </View>
          </View>
        </View>

        {/* 3-Day Forecast */}
        {weather.daily && weather.daily.length > 0 && (
          <View style={styles.forecast}>
            <Text style={styles.forecastTitle}>3-Day Forecast</Text>
            <View style={styles.forecastDays}>
              {weather.daily.slice(0, 3).map((day, index) => (
                <View key={day.date} style={styles.forecastDay}>
                  <Text style={styles.dayText}>
                    {index === 0 ? 'Today' : getDayName(day.date)}
                  </Text>
                  <View style={styles.forecastTemp}>
                    <Text style={styles.maxTemp}>{day.maxTemp}°</Text>
                    <Text style={styles.minTemp}>{day.minTemp}°</Text>
                  </View>
                  <View style={styles.rain}>
                    <Ionicons name="rainy" size={12} color="#666666" />
                    <Text style={styles.rainText}>{day.rainChance}%</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }], ...style }}>
      <View style={[styles.card, compact && styles.cardCompact]}>
        <Text style={styles.cardTitle}>Weather</Text>
        {renderContent()}
      </View>
    </Animated.View>
  );
};

// Helper function to get day name
function getDayName(dateString: string): string {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  
  if (date.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow';
  }
  
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardCompact: {
    padding: 14,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2A2E',
    marginBottom: 12,
  },
  centerContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    fontSize: 14,
    color: '#666666',
    marginTop: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#F44336',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  placeholderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C7C54',
    marginTop: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  retryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F44336',
  },
  retryButtonText: {
    fontSize: 14,
    color: '#F44336',
    fontWeight: '600',
  },
  enableButton: {
    backgroundColor: '#1C7C54',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  enableButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  weatherContent: {
    flex: 1,
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 4,
  },
  currentWeather: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  tempContainer: {
    flex: 1,
  },
  temperature: {
    fontSize: 42,
    fontWeight: '700',
    color: '#1F2A2E',
  },
  condition: {
    fontSize: 16,
    color: '#666666',
    marginTop: 4,
  },
  detailsContainer: {
    alignItems: 'flex-end',
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  detailText: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 4,
  },
  forecast: {
    borderTopWidth: 1,
    borderTopColor: '#E7ECE9',
    paddingTop: 16,
  },
  forecastTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2A2E',
    marginBottom: 12,
  },
  forecastDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  forecastDay: {
    flex: 1,
    alignItems: 'center',
  },
  dayText: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 8,
  },
  forecastTemp: {
    alignItems: 'center',
    marginBottom: 8,
  },
  maxTemp: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2A2E',
  },
  minTemp: {
    fontSize: 14,
    color: '#666666',
  },
  rain: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rainText: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 2,
  },
});
