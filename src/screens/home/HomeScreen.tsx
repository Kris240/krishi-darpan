import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCropRecommendations } from '../../components/CropRecommendationCard';
import { getCompleteWeatherData, isWeatherStale, withRetry } from '../../lib/weather';
import { useAppStore, useCurrentCrop, useSHC, useUser, useWeather } from '../../store/useAppStore';
import { logger } from '../../utils/logger';

interface HomeScreenProps {
  navigation: any;
}

// Enhanced mock data for world-class app experience
const todaysTasks = [
  {
    id: 1,
    title: 'Check soil moisture in Field A',
    field: 'Field A',
    icon: 'water-outline',
    completed: false,
    priority: 'High',
    time: '9:00 AM',
    color: '#FF6B6B',
  },
  {
    id: 2,
    title: 'Monitor crop health',
    field: 'Field B', 
    icon: 'leaf-outline',
    completed: false,
    priority: 'Medium',
    time: '11:30 AM',
    color: '#4ECDC4',
  },
  {
    id: 3,
    title: 'Apply fertilizer',
    field: 'Field A',
    icon: 'flask-outline',
    completed: false,
    priority: 'High',
    time: '2:00 PM',
    color: '#45B7D1',
  },
  {
    id: 4,
    title: 'Irrigation system check',
    field: 'Field C',
    icon: 'settings-outline',
    completed: true,
    priority: 'Low',
    time: '4:30 PM',
    color: '#96CEB4',
  },
];

const fieldData = {
  name: 'Field 1',
  ndvi: 0.75,
  trend: 5, // percentage change
  chartData: [0.6, 0.7, 0.65, 0.8, 0.75], // simplified chart data
};

// --- ULTIMATE AGRICULTURE HOME SCREEN ---
export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const user = useUser();
  const currentCrop = useCurrentCrop();
  const shc = useSHC();
  const weather = useWeather();
  const { setWeather } = useAppStore();

  const [refreshing, setRefreshing] = useState(false);
  const [waterStress, setWaterStress] = useState(true);
  const [weatherLoading, setWeatherLoading] = useState(false);

  // Crop recommendations
  const {
    recommendations,
    loading: cropRecsLoading,
    refresh: refreshCropRecommendations,
  } = useCropRecommendations();

  useEffect(() => {
    // Auto-refresh weather if stale
    if (isWeatherStale(weather?.lastUpdated)) {
      handleWeatherRefresh();
    }
    
    // Mock water stress detection
    checkWaterStress();
  }, []);

  const hapticFeedback = () => {
    Vibration.vibrate(50);
  };

  const checkWaterStress = () => {
    // Mock water stress detection logic
    // In real app, this would analyze soil moisture, weather, and crop data
    setWaterStress(true);
  };

  const handleWeatherRefresh = async () => {
    if (weatherLoading) return;

    setWeatherLoading(true);
    try {
      logger.info('Fetching weather data');
      const weatherData = await withRetry(getCompleteWeatherData, 3, 1000);
      
      if (weatherData) {
        setWeather(weatherData);
        logger.info('weather_fetched_success', {
          location: weatherData.locationName,
          hasCurrentWeather: !!weatherData.current,
        });
      }
    } catch (error) {
      logger.error('Weather fetch failed', error as Error);
      Alert.alert('Weather Error', 'Unable to get weather data');
    } finally {
      setWeatherLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      handleWeatherRefresh(),
      refreshCropRecommendations(),
    ]);
    setRefreshing(false);
  };

  const handleCropRecommendationPress = (recommendation: any) => {
    hapticFeedback();
    Alert.alert(
      recommendation.name,
      `Suitability: ${recommendation.suitabilityScore}%\n\n${recommendation.reason}\n\nExpected Yield: ${recommendation.expectedYield}\nMarket Price: ${recommendation.marketPrice}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Learn More', onPress: () => {
          // Navigate to crop details or agricultural advisory
          navigation.navigate('Advisory', { cropId: recommendation.id });
        }},
      ]
    );
  };

  // Enhanced navigation handlers
  const handleNavigateToWeather = () => {
    hapticFeedback();
    logger.info('Navigation: Weather screen');
    navigation.navigate('Weather');
  };

  const handleNavigateToFields = () => {
    hapticFeedback();
    logger.info('Navigation: Fields screen');
    // Navigate to Fields screen once implemented
    Alert.alert(
      'My Fields',
      'Field management coming soon! This will show:\n• Field health monitoring\n• Crop progress tracking\n• Irrigation scheduling\n• Pest detection alerts',
      [{ text: 'OK' }]
    );
  };

  const handleNavigateToAdvisory = () => {
    hapticFeedback();
    logger.info('Navigation: Advisory screen');
    // Navigate to Advisory screen once implemented
    Alert.alert(
      'Agricultural Advisory',
      'Expert advice system coming soon! This will provide:\n• Personalized farming tips\n• Seasonal guidance\n• Disease prevention\n• Market insights',
      [{ text: 'OK' }]
    );
  };

  const handleNavigateToProfile = () => {
    hapticFeedback();
    logger.info('Navigation: Profile screen');
    // Navigate to Profile screen once implemented
    Alert.alert(
      'Profile Settings',
      'User profile coming soon! This will include:\n• Farm details management\n• Notification preferences\n• Data export options\n• Support & feedback',
      [{ text: 'OK' }]
    );
  };

  const handleAddField = () => {
    hapticFeedback();
    Alert.alert(
      'Add New Field',
      'Add a new field to monitor? This will allow you to:\n• Set field boundaries\n• Define crop types\n• Monitor health metrics\n• Track progress',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Add Field', onPress: () => {
          logger.info('User action: Add new field');
          // TODO: Navigate to Add Field screen
        }},
      ]
    );
  };

  const handleTaskPress = (task: any) => {
    hapticFeedback();
    Alert.alert(
      task.title,
      `Priority: ${task.priority}\nTime: ${task.time}\n\nWould you like to mark this task as completed?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Complete', onPress: () => {
          logger.info('Task completed', { taskTitle: task.title });
          Alert.alert('Task Completed', 'Great job! Task marked as completed.');
        }},
      ]
    );
  };

  const handleNotificationPress = () => {
    hapticFeedback();
    Alert.alert(
      'Notifications',
      '• Weather alert: Rain expected tonight\n• Irrigation reminder: Field A needs watering\n• Market update: Wheat prices up 5%\n• Advisory: Pest control recommended',
      [{ text: 'OK' }]
    );
  };

  const handleWaterStressPress = () => {
    hapticFeedback();
    Alert.alert(
      'Water Stress Detected',
      'High water stress detected in Field A. Immediate action recommended:\n\n• Check irrigation system\n• Increase watering frequency\n• Monitor soil moisture\n• Consider mulching',
      [
        { text: 'Dismiss', style: 'cancel' },
        { text: 'View Details', onPress: () => navigation.navigate('Fields') },
      ]
    );
  };

  const handleQuickAction = (action: string) => {
    hapticFeedback();
    switch (action) {
      case 'irrigation':
        Alert.alert('Quick Irrigation', 'Start irrigation for which field?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Field A', onPress: () => Alert.alert('Success', 'Irrigation started for Field A') },
        ]);
        break;
      case 'spray':
        Alert.alert('Schedule Spray', 'Schedule pesticide spray for optimal conditions?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Schedule', onPress: () => Alert.alert('Scheduled', 'Spray scheduled for tomorrow morning') },
        ]);
        break;
      case 'harvest':
        Alert.alert('Harvest Planner', 'Check harvest readiness for your crops?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Check', onPress: () => Alert.alert('Harvest Status', 'Wheat in Field A: 85% ready (5 days remaining)') },
        ]);
        break;
      case 'market':
        Alert.alert('Market Prices', 'Current market rates:\n• Wheat: ₹25/kg (↑5%)\n• Rice: ₹22/kg (↓2%)\n• Maize: ₹20/kg (→0%)', [
          { text: 'OK' }
        ]);
        break;
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const renderNDVIChart = () => (
    <View style={styles.chartContainer}>
      <View style={styles.chartBars}>
        {fieldData.chartData.map((value, index) => (
          <View 
            key={index}
            style={[
              styles.chartBar,
              { height: value * 60 }, // Scale to max 60px
            ]}
          />
        ))}
      </View>
      <View style={styles.chartLabels}>
        <Text style={styles.chartLabel}>4W ago</Text>
        <Text style={styles.chartLabel}>3W ago</Text>
        <Text style={styles.chartLabel}>2W ago</Text>
        <Text style={styles.chartLabel}>1W ago</Text>
        <Text style={styles.chartLabel}>Today</Text>
      </View>
    </View>
  );

  // AI-powered insights (mock)
  const aiInsights = [
    {
      title: 'Optimal Irrigation Time',
      value: '6:30 AM',
      icon: 'water',
      color: '#4ECDC4',
      description: 'Based on soil moisture and weather forecast, early morning is best for irrigation today.'
    },
    {
      title: 'Crop Health Alert',
      value: 'Field B: 92%',
      icon: 'leaf',
      color: '#81C784',
      description: 'Your wheat crop in Field B is thriving. No disease detected.'
    },
    {
      title: 'Market Price Spike',
      value: 'Wheat ↑ 7%',
      icon: 'trending-up',
      color: '#FFA726',
      description: 'Wheat prices have increased. Consider harvesting soon for best returns.'
    },
  ];

  // Smart automation actions
  const automationActions = [
    { label: 'Start Irrigation', icon: 'water', color: '#4ECDC4', onPress: () => Alert.alert('Irrigation started!') },
    { label: 'Schedule Spray', icon: 'leaf', color: '#81C784', onPress: () => Alert.alert('Spray scheduled!') },
    { label: 'Harvest Planner', icon: 'cut', color: '#FFA726', onPress: () => Alert.alert('Harvest planning started!') },
    { label: 'Sync Data', icon: 'cloud-upload', color: '#45B7D1', onPress: () => Alert.alert('Data synced!') },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Clean Header - matches your image */}
        <View style={styles.header}>
          <Text style={styles.appName}>Krishi-Darpan</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity 
              style={styles.headerButton}
              onPress={() => {
                hapticFeedback();
                navigation.navigate('Analytics');
              }}
            >
              <Ionicons name="analytics-outline" size={24} color="#333333" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.headerButton}
              onPress={handleNotificationPress}
            >
              <Ionicons name="notifications-outline" size={24} color="#333333" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Content Card */}
        <View style={styles.mainCard}>
          {/* Greeting Section */}
          <View style={styles.greetingSection}>
            <Text style={styles.greeting}>
              Good morning, Harpreet
            </Text>
            <Text style={styles.lastUpdated}>Last updated: {getCurrentTime()}</Text>
          </View>

          {/* Water Stress Alert - matches your image */}
          {waterStress && (
            <TouchableOpacity 
              style={styles.alertCard}
              onPress={handleWaterStressPress}
            >
              <View style={styles.alertIcon}>
                <Ionicons name="warning" size={20} color="#D32F2F" />
              </View>
              <View style={styles.alertContent}>
                <Text style={styles.alertTitle}>Water stress detected</Text>
                <Text style={styles.alertSubtitle}>
                  Check the advisory section for more details.
                </Text>
              </View>
            </TouchableOpacity>
          )}

          {/* Today's Tasks - Clean design */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Today's Tasks</Text>
            <View style={styles.tasksList}>
              {todaysTasks.map((task, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.taskItem}
                  onPress={() => handleTaskPress(task)}
                >
                  <View style={[styles.taskIcon, { backgroundColor: task.color + '20' }]}>
                    <Ionicons name={task.icon as any} size={20} color={task.color} />
                  </View>
                  <View style={styles.taskContent}>
                    <Text style={styles.taskTitle}>{task.title}</Text>
                    <Text style={styles.taskSubtitle}>{task.field}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#CCCCCC" />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Field Health (NDVI) - matches your image exactly */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Field Health (NDVI)</Text>
            <View style={styles.fieldHealthCard}>
              <View style={styles.fieldHeader}>
                <View>
                  <Text style={styles.fieldName}>Field 1</Text>
                  <View style={styles.ndviContainer}>
                    <Text style={styles.ndviValue}>0.75</Text>
                    <View style={styles.trendContainer}>
                      <Ionicons name="trending-up" size={16} color="#4CAF50" />
                      <Text style={styles.trendText}>5%</Text>
                    </View>
                  </View>
                </View>
              </View>
              
              {renderNDVIChart()}
            </View>
          </View>

          {/* Add Field Button */}
          <TouchableOpacity 
            style={styles.addFieldButton}
            onPress={handleAddField}
          >
            <Text style={styles.addFieldText}>Add Field</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Single Bottom Navigation - matches your image */}
      <View style={styles.bottomTabs}>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="home" size={24} color="#4CAF50" />
          <Text style={[styles.tabLabel, styles.activeTabLabel]}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tabItem} onPress={handleNavigateToFields}>
          <Ionicons name="layers-outline" size={24} color="#999999" />
          <Text style={styles.tabLabel}>My Fields</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tabItem} onPress={handleNavigateToWeather}>
          <Ionicons name="sunny-outline" size={24} color="#999999" />
          <Text style={styles.tabLabel}>Weather</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tabItem} onPress={handleNavigateToAdvisory}>
          <Ionicons name="bulb-outline" size={24} color="#999999" />
          <Text style={styles.tabLabel}>Advisory</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tabItem} onPress={handleNavigateToProfile}>
          <Ionicons name="person-outline" size={24} color="#999999" />
          <Text style={styles.tabLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    margin: 16,
    marginBottom: 8,
  },
  appName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  headerButton: {
    padding: 4,
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
  },
  greetingSection: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 4,
  },
  lastUpdated: {
    fontSize: 14,
    color: '#666666',
  },
  alertCard: {
    flexDirection: 'row',
    backgroundColor: '#FFE8E8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  alertIcon: {
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D32F2F',
    marginBottom: 4,
  },
  alertSubtitle: {
    fontSize: 14,
    color: '#B71C1C',
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 16,
  },
  tasksList: {
    gap: 0,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  taskIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 2,
  },
  taskSubtitle: {
    fontSize: 14,
    color: '#666666',
  },
  fieldHealthCard: {
    backgroundColor: '#FFFFFF',
  },
  fieldHeader: {
    marginBottom: 20,
  },
  fieldName: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 8,
  },
  ndviContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  ndviValue: {
    fontSize: 48,
    fontWeight: '700',
    color: '#333333',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  trendText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
    marginLeft: 4,
  },
  chartContainer: {
    marginTop: 20,
  },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 80,
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  chartBar: {
    width: 40,
    backgroundColor: '#81C784',
    borderRadius: 4,
    minHeight: 20,
  },
  chartLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  chartLabel: {
    fontSize: 12,
    color: '#666666',
    width: 40,
    textAlign: 'center',
  },
  addFieldButton: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  addFieldText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666666',
  },
  bottomTabs: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: 12,
    color: '#999999',
    marginTop: 4,
  },
  activeTabLabel: {
    color: '#4CAF50',
    fontWeight: '600',
  },
});
