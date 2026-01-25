import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { Audio } from 'expo-av';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import FloatingChatbotButton from '../components/FloatingChatbotButton';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import responsive from '../src/utils/responsive';

const { wp, hp, normalize, spacing, borderRadius, fontSize, iconSize, moderateScale } = responsive;

interface HomeProps {
  route?: {
    params?: {
      hasShc?: boolean;
    };
  };
  navigation?: any;
}

export default function NewHomeScreen({ route, navigation }: HomeProps) {
  const [hasShc, setHasShc] = useState(route?.params?.hasShc || false);
  const [greeting, setGreeting] = useState('Good morning');
  const [userName] = useState('Harpreet');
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
      Alert.alert('Recording', 'Speak your command. Tap mic again to stop.');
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
  const { API_HOST, STT_PORT } = require('@env');
  const response = await axios.post(`http://${API_HOST}:${STT_PORT}/transcribe`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMicLoading(false);
      const text = response.data?.text?.trim();
      if (!text) {
        Alert.alert('No command detected', 'Try again.');
        return;
      }
      // Parse and perform action
      handleVoiceCommand(text);
    } catch (err: any) {
      setMicLoading(false);
      Alert.alert('Error', 'Voice command failed.');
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

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const handleSHCBanner = () => {
    navigation?.navigate('SHCInfo');
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
  case 'Add Field':
        Alert.alert('Add Field', 'Navigate to field creation form');
        break;
      case 'weather':
        navigation?.navigate('Weather');
        break;
      case 'market':
        navigation?.navigate('Market');
        break;
      case 'plan':
        Alert.alert('Create Plan', 'Navigate to crop planning');
        break;
      case 'krishiBot':
        navigation?.navigate('KrishiBot');
        break;
      case 'fertilizer':
        navigation?.navigate('Fertilizer');
        break;
      case 'sprayWindows':
        navigation?.navigate('SprayWindows');
        break;
    }
  };


  const WeatherCard = () => (
    <ModernCard style={styles.weatherCard}>
      <View style={styles.weatherHeader}>
        <View>
          <ModernText variant="h3" style={styles.weatherTemp}>28°C</ModernText>
          <ModernText variant="body" color="secondary">Partly Cloudy</ModernText>
        </View>
        <ModernText style={styles.weatherIcon}>⛅</ModernText>
      </View>
      <View style={styles.weatherDetails}>
        <View style={styles.weatherDetail}>
          <Ionicons name="water" size={16} color={newTheme.colors.info} />
          <ModernText variant="caption" color="secondary">68%</ModernText>
        </View>
        <View style={styles.weatherDetail}>
          <Ionicons name="speedometer" size={16} color={newTheme.colors.accent} />
          <ModernText variant="caption" color="secondary">12 km/h</ModernText>
        </View>
      </View>
    </ModernCard>
  );

  const NDVICard = () => (
    <ModernCard style={styles.ndviCard}>
      <ModernText variant="h4" style={styles.cardTitle}>NDVI</ModernText>
      
      <View style={styles.ndviHeader}>
        <View style={styles.ndviValue}>
          <ModernText variant="h1" style={styles.ndviNumber}>0.78</ModernText>
          <View style={styles.ndviChange}>
            <ModernText variant="caption" color="secondary">Last 30 days</ModernText>
            <View style={styles.ndviChangeIndicator}>
              <ModernText variant="caption" style={styles.ndviChangeText}>+12%</ModernText>
            </View>
          </View>
        </View>
        <View style={styles.ndviStatus}>
          <View style={[styles.ndviDot, { backgroundColor: '#4CAF50' }]} />
        </View>
      </View>

      <View style={styles.ndviChart}>
        <View style={styles.chartContainer}>
          {/* NDVI Chart Area with gradient effect */}
          <View style={styles.chartArea}>
            {/* Chart background grid */}
            <View style={styles.chartGrid}>
              <View style={[styles.gridLine, { top: '25%' }]} />
              <View style={[styles.gridLine, { top: '50%' }]} />
              <View style={[styles.gridLine, { top: '75%' }]} />
            </View>
            
            {/* Main NDVI line */}
            <View style={styles.chartPath} />
            
            {/* Data points */}
            <View style={styles.dataPoints}>
              <View style={[styles.dataPoint, { left: '10%', bottom: '30%' }]} />
              <View style={[styles.dataPoint, { left: '25%', bottom: '45%' }]} />
              <View style={[styles.dataPoint, { left: '40%', bottom: '60%' }]} />
              <View style={[styles.dataPoint, { left: '55%', bottom: '70%' }]} />
              <View style={[styles.dataPoint, { left: '70%', bottom: '65%' }]} />
              <View style={[styles.dataPoint, { left: '85%', bottom: '75%' }]} />
            </View>
            
            {/* Fill area under curve */}
            <View style={styles.chartFill} />
          </View>
          
          {/* Chart Labels */}
          <View style={styles.chartLabels}>
            <ModernText variant="caption" color="secondary">Jul 1</ModernText>
            <ModernText variant="caption" color="secondary">Jul 15</ModernText>
            <ModernText variant="caption" color="secondary">Jul 30</ModernText>
          </View>
        </View>
      </View>
    </ModernCard>
  );

  const QuickActionsCard = () => (
    <ModernCard style={styles.quickActionsCard}>
      <ModernText variant="h4" style={styles.cardTitle}>Quick Actions</ModernText>
      <View style={styles.actionsGrid}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleQuickAction('addField')}
        >
          <View style={[styles.actionIcon, { backgroundColor: newTheme.colors.primary + '20' }]}>
            <Ionicons name="add" size={24} color={newTheme.colors.primary} />
          </View>
          <ModernText variant="caption" style={styles.actionText}>Add Field</ModernText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleQuickAction('weather')}
        >
          <View style={[styles.actionIcon, { backgroundColor: newTheme.colors.info + '20' }]}>
            <Ionicons name="cloud" size={24} color={newTheme.colors.info} />
          </View>
          <ModernText variant="caption" style={styles.actionText}>Weather</ModernText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleQuickAction('market')}
        >
          <View style={[styles.actionIcon, { backgroundColor: newTheme.colors.warning + '20' }]}>
            <Ionicons name="trending-up" size={24} color={newTheme.colors.warning} />
          </View>
          <ModernText variant="caption" style={styles.actionText}>Market</ModernText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleQuickAction('sprayWindows')}
        >
          <View style={[styles.actionIcon, { backgroundColor: newTheme.colors.info + '20' }]}>
            <Ionicons name="water" size={24} color={newTheme.colors.info} />
          </View>
          <ModernText variant="caption" style={styles.actionText}>Spray Windows</ModernText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleQuickAction('krishiBot')}
        >
          <View style={[styles.actionIcon, { backgroundColor: newTheme.colors.primary + '20' }]}>
            <Ionicons name="chatbubble" size={24} color={newTheme.colors.primary} />
          </View>
          <ModernText variant="caption" style={styles.actionText}>Krishi Bot</ModernText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleQuickAction('fertilizer')}
        >
          <View style={[styles.actionIcon, { backgroundColor: newTheme.colors.success + '20' }]}>
            <Ionicons name="flask" size={24} color={newTheme.colors.success} />
          </View>
          <ModernText variant="caption" style={styles.actionText}>Fertilizer</ModernText>
        </TouchableOpacity>
      </View>
    </ModernCard>
  );

  const TasksCard = () => (
    <ModernCard style={styles.tasksCard}>
      <View style={styles.tasksHeader}>
        <ModernText variant="h4" style={styles.cardTitle}>Today's Tasks</ModernText>
        <TouchableOpacity>
          <ModernText variant="body" style={styles.viewAllText}>View All</ModernText>
        </TouchableOpacity>
      </View>
      <View style={styles.tasksList}>
        <View style={styles.taskItem}>
          <Ionicons name="water-outline" size={20} color={newTheme.colors.info} />
          <ModernText variant="body" style={styles.taskText}>Water Field</ModernText>
        </View>
        <View style={styles.taskItem}>
          <Ionicons name="flask-outline" size={20} color={newTheme.colors.success} />
          <ModernText variant="body" style={styles.taskText}>Apply Fertilizer</ModernText>
        </View>
        <View style={styles.taskItem}>
          <Ionicons name="leaf-outline" size={20} color={newTheme.colors.warning} />
          <ModernText variant="body" style={styles.taskText}>Remove Weeds</ModernText>
        </View>
      </View>
    </ModernCard>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <View style={styles.greetingSection}>
          <ModernText variant="h2" style={styles.greeting}>
            {greeting}, Harpreet
          </ModernText>
          <ModernText variant="body" color="secondary">
            Let's check on your fields today
          </ModernText>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications" size={24} color={newTheme.colors.text} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.topRow}>
          <WeatherCard />
          <NDVICard />
        </View>
        <QuickActionsCard />
        <TasksCard />
      </ScrollView>

      {/* Floating Mic Button - always above chatbot button */}
      <FloatingChatbotButton />
      {micPermission === 'granted' && (
        <View style={styles.micButtonContainer}>
          <TouchableOpacity
            style={styles.micButton}
            onPress={recording ? handleMicStop : handleMicPress}
            disabled={micLoading}
          >
            <Ionicons name={recording ? 'stop' : 'mic'} size={28} color={newTheme.colors.primary} />
          </TouchableOpacity>
          {micLoading && <ActivityIndicator style={styles.micLoading} color={newTheme.colors.primary} />}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  shcBanner: {
    backgroundColor: newTheme.colors.warning + '20',
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.warning + '30',
  },
  shcBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[3],
    gap: newTheme.spacing[3],
  },
  shcBannerText: {
    flex: 1,
  },
  shcBannerTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[5],
    backgroundColor: newTheme.colors.surface,
  },
  greetingSection: {
    flex: 1,
  },
  greeting: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
    marginBottom: newTheme.spacing[1],
  },
  notificationButton: {
    position: 'relative',
    padding: newTheme.spacing[2],
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: newTheme.colors.danger,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: newTheme.spacing[6],
    gap: newTheme.spacing[5],
  },
  topRow: {
    flexDirection: 'row',
    gap: newTheme.spacing[4],
  },
  weatherCard: {
    flex: 1,
    padding: newTheme.spacing[5],
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: newTheme.spacing[4],
  },
  weatherTemp: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
  },
  weatherIcon: {
    fontSize: 32,
  },
  weatherDetails: {
    flexDirection: 'row',
    gap: newTheme.spacing[4],
  },
  weatherDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
  },
  ndviCard: {
    flex: 1,
    padding: newTheme.spacing[5],
  },
  cardTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[4],
  },
  ndviHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: newTheme.spacing[4],
  },
  ndviValue: {
    flex: 1,
  },
  ndviNumber: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
    fontSize: 36,
    lineHeight: 40,
    marginBottom: newTheme.spacing[1],
  },
  ndviChange: {
    gap: newTheme.spacing[1],
  },
  ndviChangeIndicator: {
    alignSelf: 'flex-start',
  },
  ndviChangeText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  ndviStatus: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: newTheme.spacing[2],
  },
  ndviDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  ndviChart: {
    marginTop: newTheme.spacing[3],
  },
  chartContainer: {
    width: '100%',
    height: 60,
  },
  chartArea: {
    height: 40,
    justifyContent: 'center',
    marginBottom: newTheme.spacing[2],
  },
  chartPath: {
    height: 2,
    backgroundColor: '#4CAF50',
    borderRadius: 1,
    width: '100%',
    position: 'relative',
  },
  chartLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: newTheme.spacing[1],
  },
  chartGrid: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: newTheme.colors.textMuted + '20',
  },
  dataPoints: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  dataPoint: {
    position: 'absolute',
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: moderateScale(3),
    backgroundColor: '#4CAF50',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: moderateScale(4),
  },
  chartFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    backgroundColor: '#4CAF50',
    opacity: 0.1,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  quickActionsCard: {
    padding: spacing.lg,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'space-between',
  },
  actionButton: {
    alignItems: 'center',
    width: wp(28),
    marginBottom: spacing.md,
  },
  actionIcon: {
    width: moderateScale(48),
    height: moderateScale(48),
    borderRadius: moderateScale(24),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  actionText: {
    color: newTheme.colors.text,
    textAlign: 'center',
  },
  tasksCard: {
    padding: spacing.lg,
  },
  tasksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  viewAllText: {
    color: newTheme.colors.primary,
    fontWeight: '500',
  },
  tasksList: {
    gap: spacing.md,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  taskText: {
    color: newTheme.colors.text,
    flex: 1,
  },
  micButtonContainer: {
    position: 'absolute',
    bottom: hp(12),
    right: wp(8),
    zIndex: 100,
    alignItems: 'center',
  },
  micButton: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: borderRadius.full,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: moderateScale(2) },
    shadowOpacity: 0.2,
    shadowRadius: moderateScale(4),
    elevation: 4,
  },
  micLoading: {
    marginTop: 8,
  },
});