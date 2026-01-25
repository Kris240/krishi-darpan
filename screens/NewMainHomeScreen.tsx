import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

const { width } = Dimensions.get('window');

export default function NewHomeScreen({ navigation, route }: { navigation: any, route?: any }) {
  const [greeting] = useState(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  });

  // Loading states
  const [isLoading, setIsLoading] = useState(true);
  const [marketLoading, setMarketLoading] = useState(false);

  // Animation values
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(50))[0];

  // Check if user has uploaded SHC
  const hasShc = route?.params?.hasShc || false;

  // Initialize animations
  useEffect(() => {
    const initAnimations = () => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        })
      ]).start();
    };

    // Simulate loading data
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsLoading(false);
      initAnimations();
    };

    loadData();
  }, [fadeAnim, slideAnim]);

  // Camera functionality for pest detection
  const handlePestDetection = async () => {
    try {
      // Request camera permissions
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Camera permission is required for pest detection');
        return;
      }

      // Launch camera
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        // Navigate to diagnosis result screen
        navigation?.navigate('PhotoDiagnosisResult', { 
          imageUri: result.assets[0].uri 
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open camera');
    }
  };

  // Permanent SHC Banner
  const SHCBanner = () => (
    <ModernCard style={styles.shcBanner}>
      <View style={styles.shcContent}>
        <Ionicons name="document-text" size={20} color={newTheme.colors.primary} />
        <View style={styles.shcTextContainer}>
          <ModernText variant="body" style={styles.shcTitle}>
            Add Soil Health Card
          </ModernText>
          <ModernText variant="caption" color="secondary" style={styles.shcDescription}>
            Get personalized recommendations
          </ModernText>
        </View>
      </View>
      <TouchableOpacity 
        style={styles.uploadButton}
        onPress={() => navigation?.navigate('SHCUpload')}
      >
        <ModernText variant="caption" style={styles.uploadButtonText}>
          Add Now
        </ModernText>
        <Ionicons name="arrow-forward" size={14} color={newTheme.colors.surface} />
      </TouchableOpacity>
    </ModernCard>
  );

  // Advisory Alert Banner
  const AdvisoryBanner = () => (
    <ModernCard style={styles.advisoryBanner}>
      <View style={styles.advisoryContent}>
        <Ionicons name="warning" size={20} color={newTheme.colors.danger} />
        <View style={styles.advisoryTextContainer}>
          <ModernText variant="body" style={styles.advisoryTitle}>
            Water stress detected
          </ModernText>
          <ModernText variant="caption" color="secondary">
            Check the advisory section for more details.
          </ModernText>
        </View>
      </View>
    </ModernCard>
  );

  // Market Prices Component with Loading
  const MarketPricesCard = () => {
    const topCrops = [
      { name: 'Wheat', price: '₹2,125', unit: '/quintal', change: '+5%', trend: 'up' },
      { name: 'Rice', price: '₹2,183', unit: '/quintal', change: '+2%', trend: 'up' },
      { name: 'Cotton', price: '₹6,620', unit: '/quintal', change: '-1%', trend: 'down' },
    ];

    const refreshMarketData = async () => {
      setMarketLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setMarketLoading(false);
    };

    return (
      <ModernCard style={styles.marketCard}>
        <View style={styles.marketHeader}>
          <View style={styles.marketTitleContainer}>
            <Ionicons name="trending-up" size={20} color={newTheme.colors.primary} />
            <ModernText variant="body" weight="bold" style={styles.marketTitle}>
              Mandi Prices
            </ModernText>
          </View>
          <View style={styles.marketActions}>
            <TouchableOpacity 
              style={styles.refreshButton}
              onPress={refreshMarketData}
              disabled={marketLoading}
            >
              {marketLoading ? (
                <ActivityIndicator size="small" color={newTheme.colors.primary} />
              ) : (
                <Ionicons name="refresh" size={16} color={newTheme.colors.primary} />
              )}
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.viewMoreButton}
              onPress={() => navigation?.navigate('Market')}
            >
              <ModernText variant="caption" style={styles.viewMoreText}>
                View More
              </ModernText>
              <Ionicons name="chevron-forward" size={14} color={newTheme.colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {marketLoading ? (
          <View style={styles.marketLoadingContainer}>
            <ActivityIndicator size="large" color={newTheme.colors.primary} />
            <ModernText variant="caption" color="secondary" style={styles.loadingText}>
              Updating prices...
            </ModernText>
          </View>
        ) : (
          <View style={styles.cropsContainer}>
            {topCrops.map((crop, index) => (
              <Animated.View 
                key={index} 
                style={[
                  styles.cropRow,
                  {
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }]
                  }
                ]}
              >
                <View style={styles.cropInfo}>
                  <ModernText variant="body" weight="semibold" style={styles.cropName}>
                    {crop.name}
                  </ModernText>
                  <ModernText variant="caption" color="muted">
                    MSP Price
                  </ModernText>
                </View>
                <View style={styles.priceInfo}>
                  <ModernText variant="body" weight="bold" style={styles.cropPrice}>
                    {crop.price}
                    <ModernText variant="caption" color="muted">{crop.unit}</ModernText>
                  </ModernText>
                  <View style={styles.changeContainer}>
                    <Ionicons 
                      name={crop.trend === 'up' ? 'trending-up' : 'trending-down'} 
                      size={12} 
                      color={crop.trend === 'up' ? newTheme.colors.success : newTheme.colors.danger} 
                    />
                    <ModernText 
                      variant="caption" 
                      style={{
                        ...styles.changeText,
                        color: crop.trend === 'up' ? newTheme.colors.success : newTheme.colors.danger
                      }}
                    >
                      {crop.change}
                    </ModernText>
                  </View>
                </View>
              </Animated.View>
            ))}
          </View>
        )}
      </ModernCard>
    );
  };

  // Today's Tasks
  const TodaysTasksCard = () => (
    <ModernCard style={styles.tasksCard}>
      <ModernText variant="h4" style={styles.cardTitle}>Today's Tasks</ModernText>
      
      <View style={styles.tasksList}>
        <TouchableOpacity style={styles.taskItem}>
          <View style={styles.taskIcon}>
            <Ionicons name="water-outline" size={20} color={newTheme.colors.info} />
          </View>
          <View style={styles.taskContent}>
            <ModernText variant="body" style={styles.taskTitle}>Check soil moisture</ModernText>
            <ModernText variant="caption" color="secondary">Field 1</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.taskItem}>
          <View style={[styles.taskIcon, { backgroundColor: newTheme.colors.success + '20' }]}>
            <Ionicons name="leaf-outline" size={20} color={newTheme.colors.success} />
          </View>
          <View style={styles.taskContent}>
            <ModernText variant="body" style={styles.taskTitle}>Monitor crop health</ModernText>
            <ModernText variant="caption" color="secondary">Field 2</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>
      </View>
    </ModernCard>
  );

  // Cool NDVI Field Health Chart with Animations
  const FieldHealthCard = () => {
    const [chartData] = useState([
      { value: 0.4, week: '4W', label: '4W ago' },
      { value: 0.6, week: '3W', label: '3W ago' },
      { value: 0.45, week: '2W', label: '2W ago' },
      { value: 0.7, week: '1W', label: '1W ago' },
      { value: 0.75, week: 'Now', label: 'Today' },
    ]);

    const barAnimations = chartData.map(() => useState(new Animated.Value(0))[0]);
    const pulseAnim = useState(new Animated.Value(1))[0];

    useEffect(() => {
      // Animate bars
      const animations = barAnimations.map((anim, index) => 
        Animated.timing(anim, {
          toValue: 1,
          duration: 800,
          delay: index * 150,
          useNativeDriver: false,
        })
      );

      // Pulse animation for current value
      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );

      Animated.parallel(animations).start();
      pulseAnimation.start();

      return () => pulseAnimation.stop();
    }, [barAnimations, pulseAnim]);

    const getHealthColor = (value: number) => {
      if (value >= 0.7) return newTheme.colors.success;
      if (value >= 0.5) return newTheme.colors.warning;
      return newTheme.colors.danger;
    };

    const getHealthStatus = (value: number) => {
      if (value >= 0.7) return 'Excellent';
      if (value >= 0.5) return 'Good';
      return 'Needs Attention';
    };

    return (
      <ModernCard style={styles.fieldHealthCard}>
        <View style={styles.fieldHealthHeader}>
          <ModernText variant="h4" style={styles.cardTitle}>Field Health (NDVI)</ModernText>
          <View style={styles.healthStats}>
            <ModernText variant="caption" color="secondary">Field 1</ModernText>
            <View style={styles.healthChange}>
              <Ionicons name="trending-up" size={12} color={newTheme.colors.success} />
              <ModernText variant="caption" style={styles.healthChangeText}>+7.1%</ModernText>
            </View>
          </View>
        </View>
        
        {/* Current NDVI Value with Pulse Animation */}
        <View style={styles.currentValueContainer}>
          <Animated.View style={[styles.ndviCircle, { transform: [{ scale: pulseAnim }] }]}>
            <ModernText variant="h1" style={{ ...styles.ndviValue, color: getHealthColor(0.75) }}> 
              0.75 
            </ModernText>
            <ModernText variant="caption" style={styles.healthStatus}>
              {getHealthStatus(0.75)}
            </ModernText>
          </Animated.View>
        </View>
        
        {/* Cool Animated Chart */}
        <View style={styles.coolChartContainer}>
          <View style={styles.chartGrid}>
            {/* Grid lines */}
            {[0.2, 0.4, 0.6, 0.8, 1.0].map((line, index) => (
              <View key={index} style={[styles.gridLine, { bottom: `${line * 80}%` }]} />
            ))}
          </View>
          
          <View style={styles.animatedChartArea}>
            {chartData.map((item, index) => {
              const heightPercentage = item.value * 100;
              return (
                <View key={index} style={styles.barContainer}>
                  <Animated.View
                    style={[
                      styles.coolChartBar,
                      {
                        height: barAnimations[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, heightPercentage],
                        }),
                        backgroundColor: getHealthColor(item.value),
                        shadowColor: getHealthColor(item.value),
                      }
                    ]}
                  >
                    {/* Gradient overlay */}
                    <View style={[styles.barGradient, { backgroundColor: `${getHealthColor(item.value)}40` }]} />
                  </Animated.View>
                  <ModernText variant="caption" style={styles.barLabel}> 
                    {item.week} 
                  </ModernText> 
                  <ModernText variant="caption" style={styles.barValue}> 
                    {item.value.toFixed(2)} 
                  </ModernText>
                </View>
              );
            })}
          </View>
        </View>

        {/* Health Indicators */}
        <View style={styles.healthIndicators}>
          <View style={styles.indicator}>
            <View style={[styles.indicatorDot, { backgroundColor: newTheme.colors.success }]} />
            <ModernText variant="caption" color="secondary">Healthy (≥0.7)</ModernText>
          </View>
          <View style={styles.indicator}>
            <View style={[styles.indicatorDot, { backgroundColor: newTheme.colors.warning }]} />
            <ModernText variant="caption" color="secondary">Moderate (0.5-0.7)</ModernText>
          </View>
          <View style={styles.indicator}>
            <View style={[styles.indicatorDot, { backgroundColor: newTheme.colors.danger }]} />
            <ModernText variant="caption" color="secondary">Poor (≤0.5)</ModernText>
          </View>
        </View>
      </ModernCard>
    );
  };

  // Bottom Action Buttons


  return (
    <SafeAreaView style={styles.safeAreaContainer} edges={["top","left","right"]}>
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={newTheme.colors.primary} />
          <ModernText variant="body" color="secondary" style={styles.loadingText}>
            Loading your dashboard...
          </ModernText>
        </View>
      ) : (
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <ModernText variant="h1" style={styles.appTitle}>Krishi-Darpan</ModernText>
            </View>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.notificationButton}>
                <Ionicons name="notifications-outline" size={24} color={newTheme.colors.text} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.profileButton}
                onPress={() => navigation?.navigate('Profile')}
              >
                <Ionicons name="person-outline" size={24} color={newTheme.colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Permanent SHC Banner - Only show if user hasn't uploaded SHC */}
          {!hasShc && (
            <View style={styles.bannerContainer}>
              <SHCBanner />
            </View>
          )}

          <ScrollView 
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.scrollContent, { paddingBottom: 32 }]}
          >
            {/* Greeting */}
            <View style={styles.greetingSection}>
              <ModernText variant="h2" style={styles.greeting}>
                {greeting}, Harpreet
              </ModernText>
              <ModernText variant="body" color="secondary" style={styles.lastSync}>
                Last updated: 10:30 AM
              </ModernText>
            </View>

            {/* Advisory Banner */}
            <AdvisoryBanner />

        {/* Market Prices */}
        <MarketPricesCard />

        {/* Today's Tasks */}
        <TodaysTasksCard />

        {/* Field Health Chart */}
        <FieldHealthCard />
      </ScrollView>

  {/* Bottom Action Buttons removed */}
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
    paddingTop: 0, // fallback in case SafeAreaView doesn't work
  },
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
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    gap: newTheme.spacing[2],
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: newTheme.colors.text,
  },
  notificationButton: {
    padding: newTheme.spacing[2],
  },
  profileButton: {
    padding: newTheme.spacing[2],
  },
  bannerContainer: {
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[2],
    backgroundColor: newTheme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  shcBanner: {
    padding: newTheme.spacing[3],
    backgroundColor: newTheme.colors.primary + '10',
    borderRadius: newTheme.borderRadius.md,
    borderWidth: 1,
    borderColor: newTheme.colors.primary + '20',
  },
  shcContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: newTheme.spacing[2],
  },
  shcTextContainer: {
    flex: 1,
    marginLeft: newTheme.spacing[2],
  },
  shcTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: 2,
  },
  shcDescription: {
    lineHeight: 16,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: newTheme.colors.primary,
    paddingVertical: newTheme.spacing[2],
    paddingHorizontal: newTheme.spacing[3],
    borderRadius: newTheme.borderRadius.sm,
    gap: newTheme.spacing[1],
    alignSelf: 'flex-end',
  },
  uploadButtonText: {
    color: newTheme.colors.surface,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: newTheme.spacing[6],
    paddingBottom: newTheme.spacing[8],
  },
  greetingSection: {
    paddingVertical: newTheme.spacing[4],
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[1],
  },
  lastSync: {
    fontSize: 14,
  },
  advisoryBanner: {
    padding: newTheme.spacing[4],
    backgroundColor: newTheme.colors.danger + '10',
    borderRadius: newTheme.borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: newTheme.colors.danger,
    marginBottom: newTheme.spacing[5],
  },
  advisoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  advisoryTextContainer: {
    marginLeft: newTheme.spacing[3],
  },
  advisoryTitle: {
    color: newTheme.colors.danger,
    fontWeight: '600',
    marginBottom: newTheme.spacing[1],
  },
  tasksCard: {
    padding: newTheme.spacing[5],
    marginBottom: newTheme.spacing[5],
  },
  cardTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[4],
  },
  tasksList: {
    gap: newTheme.spacing[3],
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: newTheme.spacing[3],
  },
  taskIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: newTheme.colors.info + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: newTheme.spacing[3],
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    color: newTheme.colors.text,
    fontWeight: '500',
    marginBottom: newTheme.spacing[1],
  },
  fieldHealthCard: {
    padding: newTheme.spacing[5],
    marginBottom: newTheme.spacing[5],
  },
  fieldHealthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: newTheme.spacing[4],
  },
  healthStats: {
    alignItems: 'flex-end',
  },
  healthChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[1],
    marginTop: newTheme.spacing[1],
  },
  healthChangeText: {
    color: newTheme.colors.success,
    fontWeight: '600',
  },
  ndviValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[4],
  },
  chartContainer: {
    marginBottom: newTheme.spacing[5],
  },
  chartArea: {
    height: 80,
    marginBottom: newTheme.spacing[2],
  },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: '100%',
    paddingHorizontal: newTheme.spacing[2],
  },
  chartBar: {
    width: 8,
    backgroundColor: newTheme.colors.primary,
    borderRadius: 4,
    opacity: 0.7,
  },
  chartLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: newTheme.spacing[1],
  },
  addFieldButton: {
    alignItems: 'center',
    paddingVertical: newTheme.spacing[3],
  },
  addFieldText: {
    color: newTheme.colors.primary,
    fontWeight: '600',
  },
  bottomActionContainer: {
    flexDirection: 'row',
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[3],
    backgroundColor: newTheme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border,
    gap: newTheme.spacing[3],
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: newTheme.spacing[3],
    paddingHorizontal: newTheme.spacing[2],
    borderRadius: newTheme.borderRadius.lg,
    gap: newTheme.spacing[2],
  },
  chatButton: {
    backgroundColor: newTheme.colors.success,
  },
  addFieldButtonBottom: {
    backgroundColor: newTheme.colors.surfaceVariant,
    borderWidth: 1,
    borderColor: newTheme.colors.border,
  },
  pestDetectionButton: {
    backgroundColor: newTheme.colors.primary,
  },
  actionButtonText: {
    color: newTheme.colors.surface,
    fontWeight: '600',
    fontSize: 12,
  },
  addFieldButtonBottomText: {
    color: newTheme.colors.text,
    fontWeight: '600',
    fontSize: 12,
  },
  // Market Prices Styles
  marketCard: {
    marginBottom: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[4],
    paddingHorizontal: newTheme.spacing[4],
  },
  marketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: newTheme.spacing[4],
  },
  marketTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
  },
  marketTitle: {
    color: newTheme.colors.text,
  },
  viewMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[1],
  },
  viewMoreText: {
    color: newTheme.colors.primary,
    fontWeight: '600',
  },
  cropsContainer: {
    gap: newTheme.spacing[3],
  },
  cropRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: newTheme.spacing[2],
  },
  cropInfo: {
    flex: 1,
  },
  cropName: {
    color: newTheme.colors.text,
    marginBottom: 2,
  },
  priceInfo: {
    alignItems: 'flex-end',
  },
  cropPrice: {
    color: newTheme.colors.text,
    marginBottom: 2,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  // New styles for enhanced features
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: newTheme.colors.background,
    gap: newTheme.spacing[4],
  },
  marketActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
  },
  refreshButton: {
    padding: newTheme.spacing[2],
    borderRadius: newTheme.borderRadius.sm,
  },
  marketLoadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: newTheme.spacing[6],
    gap: newTheme.spacing[2],
  },
  loadingText: {
    marginTop: newTheme.spacing[2],
  },
  // Cool NDVI Chart Styles
  currentValueContainer: {
    alignItems: 'center',
    marginBottom: newTheme.spacing[6],
  },
  ndviCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: newTheme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: newTheme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 3,
    borderColor: newTheme.colors.primary + '30',
  },
  healthStatus: {
    color: newTheme.colors.textSecondary,
    fontWeight: '600',
    marginTop: 4,
  },
  coolChartContainer: {
    height: 120,
    marginBottom: newTheme.spacing[4],
    position: 'relative',
  },
  chartGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: newTheme.colors.border + '40',
  },
  animatedChartArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: '100%',
    paddingBottom: 20,
    gap: 8,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  coolChartBar: {
    width: '80%',
    borderRadius: 4,
    shadowOpacity: 0.6,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    position: 'relative',
  },
  barGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 4,
  },
  barLabel: {
    marginTop: 4,
    fontWeight: '600',
    color: newTheme.colors.textSecondary,
  },
  barValue: {
    marginTop: 2,
    fontWeight: '400',
    color: newTheme.colors.textMuted,
    fontSize: 10,
  },
  healthIndicators: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: newTheme.spacing[4],
  },
  indicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[1],
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  // Cool Action Buttons Styles
  coolBottomContainer: {
    flexDirection: 'row',
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[6],
    backgroundColor: newTheme.colors.background,
    gap: newTheme.spacing[3],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  coolActionButton: {
    flex: 1,
    backgroundColor: newTheme.colors.primary,
    borderRadius: newTheme.borderRadius.lg,
    padding: newTheme.spacing[4],
    alignItems: 'center',
    position: 'relative',
    shadowColor: newTheme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonGradient: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: newTheme.colors.primary + '20',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: newTheme.spacing[2],
  },
  coolButtonText: {
    color: newTheme.colors.surface,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  coolButtonSubtext: {
    color: newTheme.colors.surface + 'CC',
    fontSize: 12,
    textAlign: 'center',
  },
  buttonGlow: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    backgroundColor: newTheme.colors.primary + '30',
    borderRadius: newTheme.borderRadius.lg + 2,
    zIndex: -1,
  },
  aiAssistantButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: newTheme.colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    position: 'relative',
    shadowColor: newTheme.colors.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 12,
  },
  aiButtonGradient: {
    alignItems: 'center',
  },
  aiIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: newTheme.colors.accent + '30',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  aiButtonText: {
    color: newTheme.colors.surface,
    fontSize: 10,
    fontWeight: 'bold',
  },
  aiButtonPulse: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    backgroundColor: newTheme.colors.accent + '20',
    borderRadius: 44,
    zIndex: -1,
  },
  pestDetectionCoolButton: {
    flex: 1,
    backgroundColor: newTheme.colors.danger,
    borderRadius: newTheme.borderRadius.lg,
    padding: newTheme.spacing[4],
    alignItems: 'center',
    position: 'relative',
    shadowColor: newTheme.colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  pestButtonGradient: {
    alignItems: 'center',
  },
  pestButtonGlow: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    backgroundColor: newTheme.colors.danger + '30',
    borderRadius: newTheme.borderRadius.lg + 2,
    zIndex: -1,
  },
});