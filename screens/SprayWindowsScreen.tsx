import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

interface SprayWindow {
  id: string;
  date: string;
  time: string;
  window: string;
  suitability: 'optimal' | 'good' | 'poor';
  temperature: number;
  humidity: number;
  windSpeed: number;
  conditions: string[];
  recommendations: string[];
}

const mockSprayWindows: SprayWindow[] = [
  {
    id: '1',
    date: 'Today',
    time: '6:00 AM - 9:00 AM',
    window: 'Morning Window',
    suitability: 'optimal',
    temperature: 25,
    humidity: 75,
    windSpeed: 5,
    conditions: ['Low wind', 'High humidity', 'Cool temperature'],
    recommendations: ['Perfect for fungicide application', 'Ideal for foliar spray', 'Good absorption conditions']
  },
  {
    id: '2',
    date: 'Today',
    time: '6:00 PM - 8:00 PM',
    window: 'Evening Window',
    suitability: 'good',
    temperature: 28,
    humidity: 60,
    windSpeed: 8,
    conditions: ['Moderate wind', 'Medium humidity', 'Warm temperature'],
    recommendations: ['Suitable for pesticide spray', 'Avoid drift-prone chemicals', 'Monitor wind direction']
  },
  {
    id: '3',
    date: 'Tomorrow',
    time: '5:30 AM - 8:30 AM',
    window: 'Early Morning',
    suitability: 'optimal',
    temperature: 23,
    humidity: 80,
    windSpeed: 3,
    conditions: ['Very low wind', 'High humidity', 'Cool temperature'],
    recommendations: ['Excellent for herbicide application', 'Best absorption window', 'Minimal drift risk']
  },
  {
    id: '4',
    date: 'Tomorrow',
    time: '12:00 PM - 3:00 PM',
    window: 'Afternoon',
    suitability: 'poor',
    temperature: 35,
    humidity: 35,
    windSpeed: 15,
    conditions: ['High wind', 'Low humidity', 'Hot temperature'],
    recommendations: ['Avoid spraying', 'High evaporation rate', 'Risk of drift']
  }
];

const sprayTypes = [
  { id: 'pesticide', name: 'Pesticide', icon: 'bug', color: newTheme.colors.danger },
  { id: 'herbicide', name: 'Herbicide', icon: 'leaf', color: newTheme.colors.warning },
  { id: 'fungicide', name: 'Fungicide', icon: 'shield', color: newTheme.colors.info },
  { id: 'fertilizer', name: 'Foliar Fertilizer', icon: 'nutrition', color: newTheme.colors.success }
];

export default function SprayWindowsScreen({ navigation }: { navigation: any }) {
  const [selectedSprayType, setSelectedSprayType] = useState('pesticide');
  const [selectedWindow, setSelectedWindow] = useState<string | null>(null);

  const getSuitabilityColor = (suitability: string) => {
    switch (suitability) {
      case 'optimal': return newTheme.colors.success;
      case 'good': return newTheme.colors.warning;
      case 'poor': return newTheme.colors.danger;
      default: return newTheme.colors.textMuted;
    }
  };

  const getSuitabilityIcon = (suitability: string) => {
    switch (suitability) {
      case 'optimal': return 'checkmark-circle';
      case 'good': return 'warning';
      case 'poor': return 'close-circle';
      default: return 'help-circle';
    }
  };

  const handleScheduleSpray = (window: SprayWindow) => {
    Alert.alert(
      'Schedule Spray',
      `Set reminder for ${window.window} on ${window.date}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Schedule', onPress: () => Alert.alert('Reminder Set', `You'll be notified for ${window.window}`) }
      ]
    );
  };

  const SprayTypeSelector = () => (
    <ModernCard style={styles.sprayTypeCard}>
      <ModernText variant="h4" style={styles.cardTitle}>Select Spray Type</ModernText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.sprayTypes}>
          {sprayTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.sprayTypeButton,
                selectedSprayType === type.id && styles.sprayTypeButtonActive
              ]}
              onPress={() => setSelectedSprayType(type.id)}
            >
              <View style={[styles.sprayTypeIcon, { backgroundColor: type.color + '20' }]}>
                <Ionicons name={type.icon as any} size={20} color={type.color} />
              </View>
              <ModernText 
                variant="caption" 
                style={{
                  ...(selectedSprayType === type.id ? styles.sprayTypeTextActive : styles.sprayTypeText)
                }}
              >
                {type.name}
              </ModernText>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ModernCard>
  );

  const SprayWindowCard = ({ window }: { window: SprayWindow }) => (
    <ModernCard style={styles.windowCard}>
      <View style={styles.windowHeader}>
        <View style={styles.windowInfo}>
          <ModernText variant="h4" style={styles.windowTitle}>{window.window}</ModernText>
          <ModernText variant="body" color="secondary">{window.date} • {window.time}</ModernText>
        </View>
        
        <View style={styles.suitabilityBadge}>
          <Ionicons 
            name={getSuitabilityIcon(window.suitability) as any} 
            size={16} 
            color={getSuitabilityColor(window.suitability)} 
          />
          <ModernText 
            variant="caption" 
            style={{ color: getSuitabilityColor(window.suitability), textTransform: 'capitalize' }}
          >
            {window.suitability}
          </ModernText>
        </View>
      </View>

      <View style={styles.weatherConditions}>
        <View style={styles.weatherMetric}>
          <Ionicons name="thermometer" size={16} color={newTheme.colors.textMuted} />
          <ModernText variant="caption" color="secondary">{window.temperature}°C</ModernText>
        </View>
        
        <View style={styles.weatherMetric}>
          <Ionicons name="water" size={16} color={newTheme.colors.textMuted} />
          <ModernText variant="caption" color="secondary">{window.humidity}%</ModernText>
        </View>
        
        <View style={styles.weatherMetric}>
          <Ionicons name="leaf" size={16} color={newTheme.colors.textMuted} />
          <ModernText variant="caption" color="secondary">{window.windSpeed} km/h</ModernText>
        </View>
      </View>

      <View style={styles.conditions}>
        <ModernText variant="body" style={styles.conditionsTitle}>Conditions:</ModernText>
        <View style={styles.conditionsList}>
          {window.conditions.map((condition, index) => (
            <View key={index} style={styles.conditionItem}>
              <View style={[styles.conditionDot, { backgroundColor: getSuitabilityColor(window.suitability) }]} />
              <ModernText variant="caption" color="secondary">{condition}</ModernText>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.recommendations}>
        <ModernText variant="body" style={styles.recommendationsTitle}>Recommendations:</ModernText>
        {window.recommendations.map((rec, index) => (
          <View key={index} style={styles.recommendationItem}>
            <Ionicons name="checkmark" size={14} color={newTheme.colors.success} />
            <ModernText variant="caption" color="secondary" style={styles.recommendationText}>
              {rec}
            </ModernText>
          </View>
        ))}
      </View>

      {window.suitability !== 'poor' && (
        <ModernButton
          title="Schedule Reminder"
          onPress={() => handleScheduleSpray(window)}
          variant="outline"
          style={styles.scheduleButton}
        />
      )}
    </ModernCard>
  );

  const QuickTipsCard = () => (
    <ModernCard style={styles.tipsCard}>
      <View style={styles.tipsHeader}>
        <Ionicons name="bulb" size={20} color={newTheme.colors.warning} />
        <ModernText variant="h4" style={styles.cardTitle}>Quick Tips</ModernText>
      </View>
      
      <View style={styles.tipsList}>
        <View style={styles.tipItem}>
          <ModernText variant="body" style={styles.tipText}>
            🌤️ Best conditions: 15-25°C, 60-80% humidity, less than 10 km/h wind
          </ModernText>
        </View>
        
        <View style={styles.tipItem}>
          <ModernText variant="body" style={styles.tipText}>
            ⏰ Spray early morning or evening to reduce evaporation
          </ModernText>
        </View>
        
        <View style={styles.tipItem}>
          <ModernText variant="body" style={styles.tipText}>
            💨 Check wind direction to avoid spray drift to other crops
          </ModernText>
        </View>
        
        <View style={styles.tipItem}>
          <ModernText variant="body" style={styles.tipText}>
            ☔ Avoid spraying if rain is expected within 6 hours
          </ModernText>
        </View>
      </View>
    </ModernCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        
        <ModernText variant="h3" style={styles.title}>
          Spray Windows
        </ModernText>
        
        <TouchableOpacity style={styles.helpButton}>
          <Ionicons name="help-circle" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <SprayTypeSelector />
        
        <View style={styles.windowsList}>
          {mockSprayWindows.map((window) => (
            <SprayWindowCard key={window.id} window={window} />
          ))}
        </View>

        <QuickTipsCard />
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surface,
    ...newTheme.shadows.sm,
  },
  backButton: {
    padding: newTheme.spacing[2],
  },
  title: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
  },
  helpButton: {
    padding: newTheme.spacing[2],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: newTheme.spacing[6],
  },
  sprayTypeCard: {
    padding: newTheme.spacing[5],
    marginBottom: newTheme.spacing[6],
  },
  cardTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[4],
  },
  sprayTypes: {
    flexDirection: 'row',
    gap: newTheme.spacing[3],
  },
  sprayTypeButton: {
    alignItems: 'center',
    padding: newTheme.spacing[3],
    borderRadius: newTheme.borderRadius.md,
    borderWidth: 1,
    borderColor: newTheme.colors.border,
    backgroundColor: newTheme.colors.background,
    minWidth: 80,
  },
  sprayTypeButtonActive: {
    borderColor: newTheme.colors.primary,
    backgroundColor: newTheme.colors.primary + '10',
  },
  sprayTypeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: newTheme.spacing[2],
  },
  sprayTypeText: {
    color: newTheme.colors.textMuted,
    textAlign: 'center',
  },
  sprayTypeTextActive: {
    color: newTheme.colors.primary,
    fontWeight: '600',
  },
  windowsList: {
    gap: newTheme.spacing[4],
    marginBottom: newTheme.spacing[6],
  },
  windowCard: {
    padding: newTheme.spacing[5],
  },
  windowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: newTheme.spacing[4],
  },
  windowInfo: {
    flex: 1,
  },
  windowTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[1],
  },
  suitabilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[1],
    paddingHorizontal: newTheme.spacing[3],
    paddingVertical: newTheme.spacing[1],
    borderRadius: newTheme.borderRadius.full,
    backgroundColor: newTheme.colors.background,
  },
  weatherConditions: {
    flexDirection: 'row',
    gap: newTheme.spacing[4],
    marginBottom: newTheme.spacing[4],
    paddingBottom: newTheme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  weatherMetric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[1],
  },
  conditions: {
    marginBottom: newTheme.spacing[4],
  },
  conditionsTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[2],
  },
  conditionsList: {
    gap: newTheme.spacing[1],
  },
  conditionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
  },
  conditionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  recommendations: {
    marginBottom: newTheme.spacing[4],
  },
  recommendationsTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[2],
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: newTheme.spacing[2],
    marginBottom: newTheme.spacing[1],
  },
  recommendationText: {
    flex: 1,
  },
  scheduleButton: {
    marginTop: newTheme.spacing[2],
  },
  tipsCard: {
    padding: newTheme.spacing[5],
    backgroundColor: newTheme.colors.warning + '10',
    borderLeftWidth: 4,
    borderLeftColor: newTheme.colors.warning,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
    marginBottom: newTheme.spacing[4],
  },
  tipsList: {
    gap: newTheme.spacing[3],
  },
  tipItem: {
    paddingLeft: newTheme.spacing[3],
  },
  tipText: {
    color: newTheme.colors.text,
    lineHeight: 20,
  },
});