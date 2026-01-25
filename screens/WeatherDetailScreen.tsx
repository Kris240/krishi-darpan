import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

export default function WeatherDetailScreen({ navigation }: { navigation: any }) {
  const hourlyData = [
    { time: '10 AM', icon: 'sunny', temp: '28°' },
    { time: '11 AM', icon: 'sunny', temp: '29°' },
    { time: '12 PM', icon: 'sunny', temp: '30°' },
    { time: '1 PM', icon: 'partly-sunny', temp: '31°' },
  ];

  const weeklyData = [
    { day: 'Tomorrow', icon: 'sunny', wind: '10 km/h', temp: '29° / 18°' },
    { day: 'Wednesday', icon: 'partly-sunny', wind: '15 km/h', temp: '30° / 19°' },
    { day: 'Thursday', icon: 'cloudy', wind: '8 km/h', temp: '31° / 20°' },
    { day: 'Friday', icon: 'rainy', wind: '12 km/h', temp: '32° / 21°' },
  ];

  const sprayWindows = [
    { time: 'Tomorrow 6-8 AM', status: 'optimal' },
    { time: 'Day After 7-9 AM', status: 'optimal' },
  ];

  const riskBands = [
    { type: 'Heat', level: 'High', color: newTheme.colors.danger, progress: 0.9 },
    { type: 'Rain', level: 'Low', color: newTheme.colors.success, progress: 0.2 },
    { type: 'Pest', level: 'Medium', color: newTheme.colors.warning, progress: 0.6 },
  ];

  const WeatherIcon = ({ iconName }: { iconName: string }) => {
    const iconMap: { [key: string]: string } = {
      'sunny': 'sunny',
      'partly-sunny': 'partly-sunny',
      'cloudy': 'cloudy',
      'rainy': 'rainy',
    };
    
    return (
      <Ionicons 
        name={iconMap[iconName] as any} 
        size={24} 
        color={newTheme.colors.warning} 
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
      >
        {/* Current Weather */}
        <ModernCard style={styles.currentWeatherCard}>
          <ModernText variant="body" color="secondary" style={styles.location}>
            Patiala, Punjab
          </ModernText>
          <View style={styles.currentWeatherRow}>
            <View style={styles.temperatureSection}>
              <ModernText variant="h1" style={styles.temperature}>28°C</ModernText>
              <ModernText variant="body" color="secondary">Sunny</ModernText>
            </View>
            <Ionicons name="sunny" size={60} color={newTheme.colors.warning} />
          </View>
          <View style={styles.weatherDetails}>
            <Ionicons name="flag" size={16} color={newTheme.colors.textMuted} />
            <ModernText variant="body" color="secondary" style={styles.windText}>
              Wind 12 km/h
            </ModernText>
          </View>
        </ModernCard>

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
              <View key={index} style={styles.sprayWindow}>
                <Ionicons name="checkmark-circle" size={20} color={newTheme.colors.success} />
                <ModernText variant="body" style={styles.sprayText}>{window.time}</ModernText>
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
    backgroundColor: newTheme.colors.success + '20',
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