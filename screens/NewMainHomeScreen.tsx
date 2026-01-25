import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { Audio } from 'expo-av';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Animated,
    Dimensions,
    PixelRatio,
    Platform,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { SafeAreaView } from 'react-native-safe-area-context';
import FloatingChatbotButton from '../components/FloatingChatbotButton';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import { NotificationPopup } from '../components/NotificationPopup';
import newTheme from '../constants/newTheme';
import { WeatherCard } from '../src/components/WeatherCard';
import { useLanguage } from '../src/context/LanguageContext';
import { useCurrentUser } from '../src/hooks/useCurrentUser';
import { getCompleteWeatherData } from '../src/lib/weather';
import apiService from '../src/services/apiService';
import { Notification, notificationService } from '../src/services/notificationService';
import { SHCStorage } from '../src/storage/shcStorage';
import { useAppStore, WeatherData } from '../src/store/useAppStore';
import { t } from '../src/utils/translations';

// Responsive utilities
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
// Reuse width for chart components expecting a 'width' variable name
const width = screenWidth;
const scale = screenWidth / 375; // Base scale on iPhone 8 width
const isTablet = screenWidth >= 768;
const isSmallDevice = screenWidth < 350;

// Responsive helper functions
const wp = (percentage: number) => {
  const value = (percentage * screenWidth) / 100;
  return Math.round(PixelRatio.roundToNearestPixel(value));
};

const hp = (percentage: number) => {
  const value = (percentage * screenHeight) / 100;
  return Math.round(PixelRatio.roundToNearestPixel(value));
};

const normalize = (size: number) => {
  const newSize = size * scale;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
};

export default function NewHomeScreen({ navigation, route }: { navigation: any, route?: any }) {
  // Import environment variables with fallback
  let API_HOST = '10.12.32.177';
  let STT_PORT = '5005';
  try {
    const env = require('@env');
    API_HOST = env.API_HOST || API_HOST;
    STT_PORT = env.STT_PORT || STT_PORT;
  } catch (error) {
    console.log('⚠️ Using default API configuration');
  }

  // --- MIC BUTTON & VOICE LOGIC ---
  const [micLoading, setMicLoading] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [micPermission, setMicPermission] = useState<'granted' | 'denied' | 'undetermined'>('undetermined');

  // Request mic permission after location
  const askMicPermission = async () => {
    const { status } = await Audio.requestPermissionsAsync();
    setMicPermission(status);
    if (status !== 'granted') {
      Alert.alert('Microphone Permission', 'Microphone access is required for voice commands.');
    }
  };

  useEffect(() => {
    askMicPermission();
  }, []);

  // Mic button logic
  const handleMicPress = async () => {
    try {
      setMicLoading(true);
      const { status } = await Audio.getPermissionsAsync();
      if (status !== 'granted') {
        await askMicPermission();
        setMicLoading(false);
        return;
      }
      const rec = new Audio.Recording();
      const recordingOptions = {
        android: {
          extension: '.wav',
          outputFormat: 1, // DEFAULT
          audioEncoder: 1, // DEFAULT
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
        },
        ios: {
          extension: '.wav',
          audioQuality: 0, // HIGH
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {
          mimeType: 'audio/webm',
          bitsPerSecond: 128000,
        },
      };
      await rec.prepareToRecordAsync(recordingOptions);
      await rec.startAsync();
      setRecording(rec);
      setMicLoading(false);
      // Automatically stop after 2 seconds
      setTimeout(async () => {
        if (rec) {
          setRecording(null);
          setMicLoading(true);
          try {
            await rec.stopAndUnloadAsync();
            const uri = rec.getURI();
            if (!uri) throw new Error('No audio URI');
            // Send to Whisper server
            const formData = new FormData();
            formData.append('file', {
              uri,
              name: 'voice.wav',
              type: 'audio/wav',
            } as any);
            console.log('🎤 Sending audio to STT API:', `http://${API_HOST}:${STT_PORT}/transcribe`);
            const response = await axios.post(`http://${API_HOST}:${STT_PORT}/transcribe`, formData, {
              headers: { 'Content-Type': 'multipart/form-data' },
            });
            console.log('📡 STT Response:', response.data);
            setMicLoading(false);
            const text = response.data?.text?.trim();
            if (!text) {
              console.log('❌ No text detected in response');
              Alert.alert('No command detected', 'Try again.');
              return;
            }
            console.log('✅ Transcribed text:', text);
            // Parse and perform action
            handleVoiceCommand(text);
          } catch (err: any) {
            console.error('❌ STT Error:', err);
            console.error('Error details:', err.message, err.response?.data);
            setMicLoading(false);
            Alert.alert('Error', `Voice command failed: ${err.message}`);
          }
        }
      }, 2000);
    } catch (err) {
      setMicLoading(false);
      Alert.alert('Error', 'Could not start recording.');
    }
  };

  // Stop recording and send to Whisper
  const handleMicStop = async () => {
    if (!recording) return;
    setMicLoading(true);
    try {
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      setRecording(null);
      if (!uri) throw new Error('No audio URI');
      // Send to Whisper server
      const formData = new FormData();
      formData.append('file', {
        uri,
        name: 'voice.wav',
        type: 'audio/wav',
      } as any);
      console.log('🎤 Sending audio to STT API:', `http://${API_HOST}:${STT_PORT}/transcribe`);
      const response = await axios.post(`http://${API_HOST}:${STT_PORT}/transcribe`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log('📡 STT Response:', response.data);
      setMicLoading(false);
      const text = response.data?.text?.trim();
      if (!text) {
        console.log('❌ No text detected in response');
        Alert.alert('No command detected', 'Try again.');
        return;
      }
      console.log('✅ Transcribed text:', text);
      // Parse and perform action
      handleVoiceCommand(text);
    } catch (err: any) {
      console.error('❌ STT Error:', err);
      console.error('Error details:', err.message, err.response?.data);
      setMicLoading(false);
      Alert.alert('Error', `Voice command failed: ${err.message}`);
    }
  };

  // Parse command and perform action
  const handleVoiceCommand = (text: string) => {
    const cmd = text.toLowerCase();
    if (cmd.includes('advisory')) navigation?.navigate('Advisory');
    else if (cmd.includes('weather')) navigation?.navigate('Weather');
    else if (cmd.includes('market')) navigation?.navigate('Market');
    else if (cmd.includes('fertilizer')) navigation?.navigate('Fertilizer');
    else if (cmd.includes('add field')) navigation?.navigate('AddFieldDetails');
    else Alert.alert('Voice Command', `Recognized: ${text}`);
  };
  const { user } = useCurrentUser();
  const { updateUser } = useAppStore();
  const { language } = useLanguage();
  
  // Memoized greeting function for performance
  const getGreeting = useCallback(() => {
    const hour = new Date().getHours();
    if (hour < 12) return t('home', 'goodMorning', language) || 'Good morning';
    if (hour < 18) return t('home', 'goodAfternoon', language) || 'Good afternoon';
    return t('home', 'goodEvening', language) || 'Good evening';
  }, [language]);

  // Memoized time function
  const getCurrentTime = useCallback(() => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  }, []);

  // Loading states
  const [isLoading, setIsLoading] = useState(true);
  const [marketLoading, setMarketLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  
  // Weather state
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  // Notification state
  const [unreadCount, setUnreadCount] = useState(0);
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  
  // Time state for dynamic updates
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Location state
  const [locationPermissionRequested, setLocationPermissionRequested] = useState(false);

  // Optimized animation values with better performance
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(hp(5)))[0];
  const cardAnimations = useMemo(() => 
    Array.from({ length: 4 }, () => new Animated.Value(0)), []
  );
  const pulseAnim = useState(new Animated.Value(1))[0];

  // Update time every minute for dynamic greetings
  useEffect(() => {
    const timer = setInterval(() => {
 
      setCurrentTime(new Date());
    }, 60000); // Update every minute
    
    return () => clearInterval(timer);
  }, []);

  // Notification effects
  useEffect(() => {
    // Subscribe to notification events
    const handleNewNotification = (notification: Notification) => {
      setCurrentNotification(notification);
      setShowNotificationPopup(true);
    };

    const handleUnreadCountChanged = (count: number) => {
      setUnreadCount(count);
    };

    notificationService.on('notificationAdded', handleNewNotification);
    notificationService.on('unreadCountChanged', handleUnreadCountChanged);

    // Initial load of unread count
    setUnreadCount(notificationService.getUnreadCount());

    return () => {
      notificationService.off('notificationAdded', handleNewNotification);
      notificationService.off('unreadCountChanged', handleUnreadCountChanged);
    };
  }, []);

  // Optimized staggered animation for cards
  const startStaggeredAnimations = useCallback(() => {
    const animations = [
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      ...cardAnimations.map((anim: Animated.Value, index: number) =>
        Animated.timing(anim, {
          toValue: 1,
          duration: 600,
          delay: index * 150,
          useNativeDriver: true,
        })
      )
    ];

    Animated.parallel(animations).start();

    // Pulse animation for special elements
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [fadeAnim, slideAnim, cardAnimations, pulseAnim]);

  // Pull to refresh handler
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        fetchWeatherData(),
        new Promise(resolve => setTimeout(resolve, 1000)) // Minimum refresh time
      ]);
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  // Check if user has uploaded SHC
  const [hasUploadedSHC, setHasUploadedSHC] = useState(false);
  const hasShc = route?.params?.hasShc || false;

  // Weather fetch function
  const fetchWeatherData = async () => {
    try {
      setWeatherLoading(true);
      setWeatherError(null);
      const data = await getCompleteWeatherData();
      if (data) {
        setWeatherData(data);
      } else {
        setWeatherError('Unable to fetch weather data');
      }
    } catch (error) {
      console.error('Weather fetch error:', error);
      setWeatherError('Failed to load weather data');
    } finally {
      setWeatherLoading(false);
    }
  };

  // Handle weather refresh
  const handleWeatherRefresh = () => {
    fetchWeatherData();
  };

  // Handle weather retry (for enabling location)
  const handleWeatherRetry = () => {
    requestLocationPermission();
  };

  // Initialize animations and check SHC status
  useEffect(() => {
    // Check SHC upload status and load data
    const loadData = async () => {
      try {
        const shcUploaded = await SHCStorage.hasUploadedSHC();
        console.log('🏠 Home Screen: SHC status from database:', shcUploaded);
        const finalStatus = shcUploaded || hasShc;
        setHasUploadedSHC(finalStatus);
        
        // Fetch weather data
        await fetchWeatherData();
      } catch (error) {
        console.error('Error checking SHC status:', error);
      }
      
      await new Promise(resolve => setTimeout(resolve, 800));
      setIsLoading(false);
      startStaggeredAnimations();
    };

    loadData();

    // Add focus listener to refresh SHC status when returning to screen
    const unsubscribe = navigation?.addListener('focus', async () => {
      try {
        const shcUploaded = await SHCStorage.hasUploadedSHC();
        console.log('🏠 Home Screen Focus: SHC status from database:', shcUploaded);
        const finalStatus = shcUploaded || hasShc;
        setHasUploadedSHC(finalStatus);
      } catch (error) {
        console.error('Error checking SHC status:', error);
      }
    });

    return unsubscribe;
  }, [fadeAnim, slideAnim, hasShc, navigation]);

  // Request location permission after initial load
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    
    const requestLocationWithDelay = () => {
      if (!isLoading && !locationPermissionRequested) {
        timeoutId = setTimeout(() => {
          requestLocationPermission();
        }, 1500); // Wait 1.5s after loading finishes to show location prompt
      }
    };
    
    requestLocationWithDelay();
    
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isLoading, locationPermissionRequested]);

  // Request location permission
  const requestLocationPermission = async () => {
    if (locationPermissionRequested) return; // Only ask once per session
    
    try {
      setLocationPermissionRequested(true);
      Alert.alert(
        'Location Access',
        'Krishi-Darpan needs your location to provide weather updates and location-based recommendations. Would you like to grant permission?',
        [
          {
            text: 'Not Now',
            style: 'cancel',
            onPress: () => {
              console.log('❌ Location permission denied by user');
            }
          },
          {
            text: 'Allow',
            onPress: async () => {
              try {
                const { status } = await Location.requestForegroundPermissionsAsync();
                if (status === 'granted') {
                  const location = await Location.getCurrentPositionAsync({});
                  console.log('📍 Location obtained:', location);
                  
                  // Update user profile in API
                  await apiService.updateProfile({
                    location: {
                      type: 'Point',
                      coordinates: [location.coords.longitude, location.coords.latitude]
                    }
                  });
                  
                  // Update local state
                  updateUser({
                    location: {
                      lat: location.coords.latitude,
                      lon: location.coords.longitude,
                    }
                  });
                  
                  // Removed success message after location access is granted
                } else {
                  Alert.alert('Permission Denied', 'You can enable location access later in app settings.');
                }
              } catch (error) {
                console.error('❌ Error requesting location:', error);
                Alert.alert('Error', 'Failed to request location permission.');
              }
            }
          }
        ]
      );
    } catch (error) {
      console.error('Error showing location permission dialog:', error);
    }
  };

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

  // SHC Banner removed as requested

  // Advisory Alert Banner - Now conditional on actual data
  const AdvisoryBanner = () => {
    // Instead of hardcoding, this should be based on actual water stress data
    const [hasWaterStress, setHasWaterStress] = useState(false);
    
    // Fetch water stress data or other advisory alerts when component mounts
    useEffect(() => {
      // This would normally fetch data from your API or calculations
      // For now, we're setting it to false to remove the hardcoded alert
      setHasWaterStress(false);
    }, []);
    
    // Only render if there's an actual advisory alert
    if (!hasWaterStress) return null;
    
    return (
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
  };

  // Market Prices Component with Loading
  const MarketPricesCard = () => {
    const topCrops = [
      { name: 'Wheat', price: '₹2,125 /quintal', change: '+5%', trend: 'up' },
      { name: 'Rice', price: '₹2,183 /quintal', change: '+2%', trend: 'up' },
      { name: 'Cotton', price: '₹6,620 /quintal', change: '-1%', trend: 'down' },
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
            <View>
              <ModernText variant="body" weight="bold" style={styles.marketTitle}>
                Mandi Prices
              </ModernText>
              <ModernText variant="caption" color="muted" style={styles.marketSubtitle}>
                Showing 3 popular crops
              </ModernText>
            </View>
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
            <ModernText variant="body" style={styles.taskTitle}>Water Field</ModernText>
            <ModernText variant="caption" color="secondary">Field A</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.taskItem}>
          <View style={[styles.taskIcon, { backgroundColor: newTheme.colors.success + '20' }]}> 
            <Ionicons name="flask-outline" size={20} color={newTheme.colors.success} />
          </View>
          <View style={styles.taskContent}>
            <ModernText variant="body" style={styles.taskTitle}>Apply Fertilizer</ModernText>
            <ModernText variant="caption" color="secondary">Field B</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.taskItem}>
          <View style={[styles.taskIcon, { backgroundColor: newTheme.colors.warning + '20' }]}> 
            <Ionicons name="leaf-outline" size={20} color={newTheme.colors.warning} />
          </View>
          <View style={styles.taskContent}>
            <ModernText variant="body" style={styles.taskTitle}>Remove Weeds</ModernText>
            <ModernText variant="caption" color="secondary">Field C</ModernText>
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
        
        {/* NDVI Value Display */}
        <View style={styles.ndviValueSection}>
          <Animated.View style={[styles.ndviMainValueContainer, { transform: [{ scale: pulseAnim }] }]}>
            <ModernText variant="h1" style={[styles.ndviMainValue, { color: getHealthColor(0.78) }] as any}>
              0.78
            </ModernText>
            <View style={[styles.ndviHealthBadge, { backgroundColor: getHealthColor(0.78) + '20' }]}>
              <ModernText variant="caption" style={[styles.ndviHealthText, { color: getHealthColor(0.78) }] as any}>
                {getHealthStatus(0.78)}
              </ModernText>
            </View>
          </Animated.View>
          <ModernText variant="body" color="secondary" style={styles.ndviLabel}>
            Current NDVI Index
          </ModernText>
          <View style={styles.ndviStatsRow}>
            <View style={styles.ndviStat}>
              <Ionicons name="trending-up" size={16} color={newTheme.colors.success} />
              <ModernText variant="caption" style={[styles.ndviTrendText, { color: newTheme.colors.success }] as any}>
                +12% vs last month
              </ModernText>
            </View>
            <View style={styles.ndviStat}>
              <Ionicons name="leaf-outline" size={16} color={newTheme.colors.info} />
              <ModernText variant="caption" color="secondary">
                Field 1 • 2.5 acres
              </ModernText>
            </View>
          </View>
        </View>
        
        {/* Professional NDVI Line Chart - Android Optimized */}
        <View style={styles.ndviChartContainer}>
          <LineChart
            data={{
              labels: ['Jul 1', 'Jul 5', 'Jul 10', 'Jul 15', 'Jul 20', 'Jul 25', 'Jul 30'],
              datasets: [{
                data: [0.65, 0.72, 0.68, 0.78, 0.75, 0.82, 0.78],
                strokeWidth: 3,
                color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
              }]
            }}
            width={screenWidth * 0.85}
            height={130}
            chartConfig={{
              backgroundColor: 'transparent',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientFromOpacity: 0,
              backgroundGradientTo: '#ffffff',
              backgroundGradientToOpacity: 0,
              decimalPlaces: 2,
              color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
              style: {
                borderRadius: 12,
              },
              propsForBackgroundLines: {
                strokeDasharray: "0",
                strokeOpacity: 0.08,
                stroke: '#E2E8F0',
                strokeWidth: 1,
              },
              propsForDots: {
                r: "4",
                strokeWidth: "2",
                stroke: "#22C55E",
                fill: "#ffffff",
                fillOpacity: 1,
                strokeOpacity: 1,
              },
              fillShadowGradient: '#22C55E',
              fillShadowGradientFrom: '#22C55E',
              fillShadowGradientTo: '#86EFAC',
              fillShadowGradientOpacity: 0.15,
            }}
            bezier
            style={{
              marginVertical: 8,
              borderRadius: 12,
              backgroundColor: 'transparent',
              paddingRight: 15,
              paddingLeft: 5,
            }}
            withDots={true}
            withShadow={false}
            withInnerLines={true}
            withOuterLines={false}
            withVerticalLabels={true}
            withHorizontalLabels={true}
            fromZero={false}
            segments={3}
            yAxisSuffix=""
            yAxisInterval={1}
          />
        </View>

        {/* Enhanced Health Indicators - Android Optimized */}
        <View style={styles.healthIndicators}>
          <View style={styles.indicatorRow}>
            <View style={styles.indicator}>
              <View style={[styles.indicatorDot, { backgroundColor: newTheme.colors.success }]} />
              <ModernText variant="caption" color="secondary">Excellent (≥0.7)</ModernText>
            </View>
            <View style={styles.indicator}>
              <View style={[styles.indicatorDot, { backgroundColor: newTheme.colors.warning }]} />
              <ModernText variant="caption" color="secondary">Good (0.5-0.7)</ModernText>
            </View>
            <View style={styles.indicator}>
              <View style={[styles.indicatorDot, { backgroundColor: newTheme.colors.danger }]} />
              <ModernText variant="caption" color="secondary">Poor (≤0.5)</ModernText>
            </View>
          </View>
          <View style={styles.healthInsights}>
            <View style={styles.insightItem}>
              <Ionicons name="water-outline" size={14} color={newTheme.colors.info} />
              <ModernText variant="caption" color="secondary" style={styles.insightText}>
                Optimal moisture
              </ModernText>
            </View>
            <View style={styles.insightItem}>
              <Ionicons name="sunny-outline" size={14} color={newTheme.colors.warning} />
              <ModernText variant="caption" color="secondary" style={styles.insightText}>
                Good sunlight
              </ModernText>
            </View>
          </View>
        </View>
      </ModernCard>
    );
  };

  // Field Analysis Summary Card with all environmental data
  const FieldAnalysisSummaryCard = () => {
    const analysisData = {
      location: {
        coordinates: "31.326°N, 75.5762°E",
        icon: "location-outline"
      },
      temperature: {
        value: "28.53°C",
        icon: "thermometer-outline",
        color: "#FF6B6B"
      },
      rainfall: {
        value: "65.04mm",
        icon: "rainy-outline", 
        color: "#4FC3F7"
      },
      ndvi: {
        value: "0.1599",
        label: "Vegetation Health",
        icon: "leaf-outline",
        color: "#4CAF50"
      },
      ndwi: {
        value: "-0.1253",
        label: "Water Content", 
        icon: "water-outline",
        color: "#2196F3"
      },
      season: {
        value: "Kharif",
        icon: "sunny-outline",
        color: "#FF9800"
      },
      soilPh: {
        value: "7.71",
        icon: "flask-outline", 
        color: "#9C27B0"
      },
      clayContent: {
        value: "26.42%",
        icon: "layers-outline",
        color: "#795548"
      }
    };

    const MetricItem = ({ data, label }: any) => (
      <View style={styles.analysisMetricItem}>
        <View style={[styles.analysisMetricIcon, { backgroundColor: data.color + '20' }]}>
          <Ionicons name={data.icon} size={16} color={data.color} />
        </View>
        <View style={styles.analysisMetricContent}>
          <ModernText variant="caption" color="secondary" style={styles.analysisMetricLabel}>
            {label || data.label}
          </ModernText>
          <ModernText variant="body" weight="semibold" style={styles.analysisMetricValue}>
            {data.value}
          </ModernText>
        </View>
      </View>
    );

    return (
      <ModernCard style={styles.fieldAnalysisCard}>
        <View style={styles.analysisHeader}>
          <View style={styles.analysisHeaderLeft}>
            <Ionicons name="analytics-outline" size={20} color={newTheme.colors.primary} />
            <ModernText variant="h4" style={styles.cardTitle}>Field Analysis Summary</ModernText>
          </View>
          <View style={styles.aiIndicator}>
            <Ionicons name="sparkles" size={16} color="#4FC3F7" />
            <ModernText variant="caption" style={styles.aiText}>AI Assistant Ready</ModernText>
          </View>
        </View>

        <View style={styles.analysisGrid}>
          {/* Location */}
          <MetricItem data={analysisData.location} label="Location" />
          
          {/* Temperature */}
          <MetricItem data={analysisData.temperature} label="Temperature" />
          
          {/* Rainfall */}
          <MetricItem data={analysisData.rainfall} label="Rainfall" />
          
          {/* NDVI */}
          <MetricItem data={analysisData.ndvi} />
          
          {/* NDWI */}
          <MetricItem data={analysisData.ndwi} />
          
          {/* Season */}
          <MetricItem data={analysisData.season} label="Season" />
          
          {/* Soil pH */}
          <MetricItem data={analysisData.soilPh} label="Soil pH" />
          
          {/* Clay Content */}
          <MetricItem data={analysisData.clayContent} label="Clay Content" />
        </View>

        <View style={styles.analysisFooter}>
          <View style={styles.lastUpdated}>
            <Ionicons name="time-outline" size={14} color={newTheme.colors.textSecondary} />
            <ModernText variant="caption" color="secondary">
              Last updated: {new Date().toLocaleDateString()}
            </ModernText>
          </View>
          <TouchableOpacity style={styles.viewDetailsButton}>
            <ModernText variant="caption" style={styles.viewDetailsText}>View Details</ModernText>
            <Ionicons name="chevron-forward" size={12} color={newTheme.colors.primary} />
          </TouchableOpacity>
        </View>
      </ModernCard>
    );
  };

  // Bottom Action Buttons


  return (
    <SafeAreaView style={styles.container}>
      <NotificationPopup
        notification={currentNotification}
        visible={showNotificationPopup}
        onDismiss={() => {
          setShowNotificationPopup(false);
          setCurrentNotification(null);
        }}
        onPress={() => {
          try {
            // First dismiss the notification
            setShowNotificationPopup(false);
            setCurrentNotification(null);
            
            // Then navigate with a slight delay to ensure clean state
            setTimeout(() => {
              navigation?.navigate('Notifications');
            }, 100);
          } catch (error) {
            console.log('Error navigating to notifications:', error);
          }
        }}
      />
      {isLoading ? (
        <Animated.View style={[styles.loadingContainer, { opacity: fadeAnim }]}>
          <ActivityIndicator size="large" color={newTheme.colors.primary} />
          <Text style={styles.loadingText}>{t('home', 'loadingDashboard', language)}</Text>
        </Animated.View>
      ) : (
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
          {/* Optimized Header */}
          <Animated.View style={[styles.header, { transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.headerLeft}>
              <Text style={styles.appTitle}>🌾 Krishi-Darpan</Text>
              <Text style={styles.appSubtitle}>Smart Agriculture Assistant</Text>
            </View>
            <View style={styles.headerRight}>
              <TouchableOpacity 
                style={styles.headerButton} 
                activeOpacity={0.7}
                onPress={() => navigation?.navigate('Notifications')}
              >
                <Ionicons name="notifications-outline" size={normalize(20)} color={newTheme.colors.text} />
                {unreadCount > 0 && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.notificationBadgeText}>
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.headerButton}
                onPress={() => navigation?.navigate('Profile')}
                activeOpacity={0.7}
              >
                <Ionicons name="person-outline" size={normalize(20)} color={newTheme.colors.text} />
              </TouchableOpacity>
            </View>
          </Animated.View>

          <ScrollView 
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={[newTheme.colors.primary]}
                tintColor={newTheme.colors.primary}
              />
            }
          >
            {/* Enhanced Greeting Section */}
            <Animated.View style={[styles.greetingSection, { 
              opacity: cardAnimations[0],
              transform: [{ translateY: cardAnimations[0].interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0]
              })}]
            }]}>
              <Text style={styles.greeting}>
                {getGreeting()}, {user?.name || 'Farmer'}! 👋
              </Text>
              <Text style={styles.lastSync}>
                Last updated: {getCurrentTime()}
              </Text>
            </Animated.View>

            {/* SHC Upload Card with Animation */}
            {!hasUploadedSHC && (
              <Animated.View style={[{ 
                opacity: cardAnimations[1],
                transform: [{ translateY: cardAnimations[1].interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0]
                })}]
              }]}>
                <TouchableOpacity 
                  style={styles.shcUploadCard}
                  onPress={() => navigation.navigate('SHCUpload')}
                  activeOpacity={0.8}
                >
                  <View style={styles.shcUploadIcon}>
                    <Ionicons name="cloud-upload-outline" size={normalize(24)} color="white" />
                  </View>
                  <View style={styles.shcUploadContent}>
                    <Text style={styles.shcUploadTitle}>Upload Soil Health Card</Text>
                    <Text style={styles.shcUploadSubtitle}>Get personalized recommendations</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={normalize(20)} color="white" />
                </TouchableOpacity>
              </Animated.View>
            )}

            {/* Weather & Advisory Row */}
            <Animated.View style={[styles.fullWidthCardWrapper, {
              opacity: cardAnimations[2],
              transform: [{ translateY: cardAnimations[2].interpolate({ inputRange: [0,1], outputRange: [20,0] }) }]
            }]}> 
              <WeatherCard 
                weather={weatherData}
                onRefresh={handleWeatherRefresh}
                onRetry={handleWeatherRetry}
                loading={weatherLoading}
                error={weatherError || undefined}
              />
              <AdvisoryBanner />
            </Animated.View>

            {/* Market Prices with Animation */}
            <Animated.View style={[{ 
              opacity: cardAnimations[3],
              transform: [{ translateY: cardAnimations[3].interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0]
              })}]
            }]}>
              <MarketPricesCard />
            </Animated.View>

            {/* Tasks and Field Health Row */}
            <View style={styles.cardRow}>
              <TodaysTasksCard />
              <FieldHealthCard />
            </View>

            {/* Field Analysis Summary Card */}
            <Animated.View style={[{ 
              opacity: cardAnimations[4] || new Animated.Value(1),
              transform: [{ translateY: (cardAnimations[4] || new Animated.Value(1)).interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0]
              })}]
            }]}>
              <FieldAnalysisSummaryCard />
            </Animated.View>

          </ScrollView>
          <FloatingChatbotButton />
          {/* Floating Mic Button - always above chatbot button */}
          {micPermission === 'granted' && (
            <View style={{
              position: 'absolute',
              bottom: 100,
              right: 32,
              zIndex: 100,
              alignItems: 'center',
            }}>
              <TouchableOpacity
                style={{
                  backgroundColor: newTheme.colors.surface,
                  borderRadius: 32,
                  padding: 16,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 4,
                  elevation: 4,
                }}
                onPress={recording ? handleMicStop : handleMicPress}
                disabled={micLoading}
              >
                <Ionicons name={recording ? 'stop' : 'mic'} size={28} color={newTheme.colors.primary} />
              </TouchableOpacity>
              {micLoading && <ActivityIndicator style={{ marginTop: 8 }} color={newTheme.colors.primary} />}
            </View>
          )}
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Container Styles
  safeAreaContainer: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: newTheme.colors.background,
  },
  loadingText: {
    marginTop: hp(2),
    fontSize: normalize(16),
    color: newTheme.colors.textSecondary,
    fontWeight: '500',
  },

  // Header Styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    backgroundColor: newTheme.colors.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
  },
  appTitle: {
    fontSize: normalize(22),
    fontWeight: '800',
    color: newTheme.colors.text,
    letterSpacing: -0.5,
  },
  appSubtitle: {
    fontSize: normalize(12),
    color: newTheme.colors.textSecondary,
    fontWeight: '500',
    marginTop: 2,
  },
  headerButton: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: newTheme.colors.background,
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -wp(1),
    right: -wp(1),
    minWidth: wp(4.5),
    height: wp(4.5),
    borderRadius: wp(2.25),
    backgroundColor: newTheme.colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(1),
  },
  notificationBadgeText: {
    color: newTheme.colors.background,
    fontSize: wp(2.5),
    fontWeight: '700',
    textAlign: 'center',
  },

  // Scroll View Styles
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(4),
    paddingBottom: hp(5),
  },

  // Greeting Section
  greetingSection: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(2),
  },
  greeting: {
    fontSize: normalize(24),
    fontWeight: '700',
    color: newTheme.colors.text,
    marginBottom: hp(0.5),
    lineHeight: normalize(28),
  },
  lastSync: {
    fontSize: normalize(14),
    color: newTheme.colors.textSecondary,
    fontWeight: '500',
  },

  // SHC Upload Card
  shcUploadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: newTheme.colors.primary,
    padding: wp(4),
    borderRadius: 16,
    marginVertical: hp(1),
    shadowColor: newTheme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  shcUploadIcon: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(4),
  },
  shcUploadContent: {
    flex: 1,
  },
  shcUploadTitle: {
    fontSize: normalize(16),
    fontWeight: '700',
    color: 'white',
    marginBottom: 2,
  },
  shcUploadSubtitle: {
    fontSize: normalize(12),
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },

  // Card Layout
  cardRow: {
    flexDirection: isTablet ? 'row' : 'column',
    gap: wp(3),
    marginVertical: hp(1),
  },
  cardContainer: {
    flex: isTablet ? 1 : undefined,
  },

  // Weather Card
  weatherCardCompact: {
    marginVertical: 0,
  },
  fullWidthCardWrapper: {
    width: '100%',
    alignSelf: 'center',
    marginVertical: hp(1),
  },

  // Market Card Styles
  marketCard: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: 16,
    padding: wp(4),
    marginVertical: hp(1),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  marketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  marketTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  marketTitle: {
    fontSize: normalize(16),
    fontWeight: '700',
    color: newTheme.colors.text,
  },
  marketSubtitle: {
    fontSize: normalize(12),
    color: newTheme.colors.textSecondary,
    marginTop: 2,
  },
  marketActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
  },
  refreshButton: {
    padding: wp(2),
  },
  viewMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },
  viewMoreText: {
    fontSize: normalize(12),
    color: newTheme.colors.primary,
    fontWeight: '600',
  },
  marketLoadingContainer: {
    alignItems: 'center',
    paddingVertical: hp(4),
  },
  cropsContainer: {
    gap: hp(1.5),
  },
  cropRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(3),
    backgroundColor: newTheme.colors.background,
    borderRadius: 12,
  },
  cropInfo: {
    flex: 1,
  },
  cropName: {
    fontSize: normalize(14),
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  priceInfo: {
    alignItems: 'flex-end',
  },
  cropPrice: {
    fontSize: normalize(14),
    fontWeight: '700',
    color: newTheme.colors.text,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
    marginTop: 2,
  },
  changeText: {
    fontSize: normalize(12),
    fontWeight: '600',
  },

  // Tasks Card Styles
  tasksCard: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: 16,
    padding: wp(4),
    marginVertical: hp(1),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: normalize(16),
    fontWeight: '700',
    color: newTheme.colors.text,
    marginBottom: hp(2),
  },
  tasksList: {
    gap: hp(1.5),
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: wp(3),
    backgroundColor: newTheme.colors.background,
    borderRadius: 12,
  },
  taskIcon: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: newTheme.colors.info + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: normalize(14),
    fontWeight: '600',
    color: newTheme.colors.text,
  },

  // Field Health Card Styles
  fieldHealthCard: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: 16,
    padding: wp(4),
    marginVertical: hp(1),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  fieldHealthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  healthStats: {
    alignItems: 'flex-end',
  },
  healthChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
    marginTop: 2,
  },
  healthChangeText: {
    fontSize: normalize(12),
    color: newTheme.colors.success,
    fontWeight: '600',
  },

  // NDVI Value Section
  ndviValueSection: {
    alignItems: 'center',
    marginVertical: hp(2),
  },
  ndviMainValueContainer: {
    alignItems: 'center',
    marginBottom: hp(1),
  },
  ndviMainValue: {
    fontSize: normalize(42),
    fontWeight: '800',
    letterSpacing: -1,
    textShadowColor: 'rgba(0,0,0,0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  ndviHealthBadge: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.5),
    borderRadius: 20,
    marginTop: hp(0.5),
  },
  ndviHealthText: {
    fontSize: normalize(11),
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  ndviLabel: {
    fontSize: normalize(13),
    color: newTheme.colors.textSecondary,
    fontWeight: '500',
    marginBottom: hp(1),
  },
  ndviStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: wp(2),
    marginTop: hp(1),
  },
  ndviStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },
  ndviTrendText: {
    fontSize: normalize(12),
    fontWeight: '600',
  },

  // NDVI Chart Container
  ndviChartContainer: {
    marginVertical: hp(2),
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 16,
    paddingVertical: hp(1),
    overflow: 'hidden',
  },

  // Health Indicators
  healthIndicators: {
    marginTop: hp(2),
  },
  indicatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(2),
  },
  indicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  indicatorDot: {
    width: wp(2.5),
    height: wp(2.5),
    borderRadius: wp(1.25),
  },
  healthInsights: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: hp(1.5),
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border + '30',
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },
  insightText: {
    fontSize: normalize(10),
    flexShrink: 1,
  },

  // Legacy styles that might be needed
  weatherCard: {
    marginHorizontal: wp(2),
    marginVertical: hp(1),
  },
  // Advisory Banner Styles (added)
  advisoryBanner: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: 16,
    padding: wp(4),
    marginVertical: hp(1),
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  advisoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
  },
  advisoryTextContainer: {
    flex: 1,
  },
  advisoryTitle: {
    fontSize: normalize(14),
    fontWeight: '700',
    color: newTheme.colors.text,
    marginBottom: 2,
  },

  // Field Analysis Summary Card Styles
  fieldAnalysisCard: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: 16,
    padding: wp(4),
    marginVertical: hp(1),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  analysisHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  analysisHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    flex: 1,
  },
  aiIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
    backgroundColor: '#4FC3F720',
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.5),
    borderRadius: 12,
  },
  aiText: {
    fontSize: normalize(11),
    color: '#4FC3F7',
    fontWeight: '600',
  },
  analysisGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(3),
    marginBottom: hp(2),
  },
  analysisMetricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    backgroundColor: newTheme.colors.background,
    borderRadius: 12,
    padding: wp(3),
    width: '47%',
    marginBottom: hp(1),
  },
  analysisMetricIcon: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    justifyContent: 'center',
    alignItems: 'center',
  },
  analysisMetricContent: {
    flex: 1,
  },
  analysisMetricLabel: {
    fontSize: normalize(10),
    marginBottom: 2,
  },
  analysisMetricValue: {
    fontSize: normalize(12),
    color: newTheme.colors.text,
  },
  analysisFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: hp(1.5),
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border + '30',
  },
  lastUpdated: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.5),
  },
  viewDetailsText: {
    fontSize: normalize(11),
    color: newTheme.colors.primary,
    fontWeight: '600',
  },
});