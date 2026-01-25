import ChatbotUI from '@/src/components/ChatbotUI';
import ThemeToggle from '@/src/components/ThemeToggle';
import { useTheme } from '@/src/context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import VoiceFAB from '../VoiceFAB';

const { width } = Dimensions.get('window');

// Mock data for demonstration
const mockData = {
  weather: {
    temperature: '24°C',
    condition: 'Partly Cloudy',
    humidity: '68%',
    precipitation: '10%',
  },
  tasks: [
    { id: 1, title: 'Water irrigation system', priority: 'high', time: '8:00 AM' },
    { id: 2, title: 'Check soil moisture', priority: 'medium', time: '11:00 AM' },
    { id: 3, title: 'Apply fertilizer', priority: 'low', time: '3:00 PM' },
  ],
  crops: [
    { name: 'Tomatoes', status: 'healthy', progress: 85 },
    { name: 'Corn', status: 'attention', progress: 70 },
    { name: 'Beans', status: 'healthy', progress: 92 },
  ],
  insights: {
    ndvi: '0.78',
    soilHealth: 'Good',
    yieldPrediction: '+15%',
  },
};

export default function HomeScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const [isChatbotVisible, setIsChatbotVisible] = useState(false);

  // Mock user ID - in real app, get from authentication
  const userId = 'user_123';

  const StatusCard = ({ title, value, subtitle, icon, color }: any) => (
    <View style={[styles.statusCard, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.statusCardHeader}>
        <Ionicons name={icon} size={20} color={color} />
        <Text style={[styles.statusCardTitle, { color: theme.colors.textSecondary }]}>{title}</Text>
      </View>
      <Text style={[styles.statusCardValue, { color: theme.colors.textPrimary }]}>{value}</Text>
      {subtitle && <Text style={[styles.statusCardSubtitle, { color: theme.colors.textTertiary }]}>{subtitle}</Text>}
    </View>
  );

  const TaskItem = ({ task }: any) => (
    <View style={[styles.taskItem, { backgroundColor: theme.colors.surface }]}>
      <View style={[styles.taskPriority, { backgroundColor: 
        task.priority === 'high' ? theme.colors.error : 
        task.priority === 'medium' ? theme.colors.warning : 
        theme.colors.success 
      }]} />
      <View style={styles.taskContent}>
        <Text style={[styles.taskTitle, { color: theme.colors.textPrimary }]}>{task.title}</Text>
        <Text style={[styles.taskTime, { color: theme.colors.textSecondary }]}>{task.time}</Text>
      </View>
      <TouchableOpacity style={[styles.taskButton, { backgroundColor: theme.colors.surfaceVariant }]}>
        <Ionicons name="checkmark" size={18} color={theme.colors.primary} />
      </TouchableOpacity>
    </View>
  );

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {/* Clean Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.background }]}>
          <View style={styles.headerLeft}>
            <Text style={[styles.greeting, { color: theme.colors.textSecondary }]}>Good morning</Text>
            <Text style={[styles.userName, { color: theme.colors.textPrimary }]}>Krishi Darsan</Text>
          </View>
          <View style={styles.headerRight}>
            <ThemeToggle size="small" />
            <TouchableOpacity 
              style={[styles.headerButton, { backgroundColor: theme.colors.surface }]}
              onPress={() => alert('Notifications')}
            >
              <Ionicons name="notifications-outline" size={22} color={theme.colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Upload Soil Health Card Section */}
          <View style={[styles.section, styles.soilHealthSection]}>
            <View style={[styles.soilHealthCard, { backgroundColor: theme.colors.surface }]}>
              <View style={styles.soilHealthHeader}>
                <View style={styles.soilHealthIcon}>
                  <Ionicons name="document-text" size={24} color={theme.colors.primary} />
                </View>
                <View style={styles.soilHealthContent}>
                  <Text style={[styles.soilHealthTitle, { color: theme.colors.textPrimary }]}>Upload Your Soil Health Card</Text>
                  <Text style={[styles.soilHealthSubtitle, { color: theme.colors.textSecondary }]}>
                    Analyze your soil and get personalized crop recommendations
                  </Text>
                </View>
              </View>
              <TouchableOpacity 
                style={[styles.uploadButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => alert('Upload Soil Health Card')}
              >
                <Text style={[styles.uploadButtonText, { color: theme.colors.textOnPrimary }]}>Upload Now →</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Weather Info */}
          <View style={styles.section}>
            <View style={[styles.weatherCard, { backgroundColor: theme.colors.surface }]}>
              <View style={styles.weatherHeader}>
                <Ionicons name="sunny" size={24} color={theme.colors.warning} />
                <View style={styles.weatherInfo}>
                  <Text style={[styles.weatherTemp, { color: theme.colors.textPrimary }]}>32°C</Text>
                  <Text style={[styles.weatherCondition, { color: theme.colors.textSecondary }]}>Greater Noida</Text>
                </View>
                <TouchableOpacity>
                  <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Today's Tasks */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Today's Tasks</Text>
              <TouchableOpacity>
                <Text style={[styles.sectionAction, { color: theme.colors.primary }]}>View All</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.tasksList}>
              {mockData.tasks.slice(0, 3).map((task, index) => (
                <View key={task.id}>
                  <TaskItem task={task} />
                  {index < 2 && <View style={[styles.taskDivider, { backgroundColor: theme.colors.border }]} />}
                </View>
              ))}
            </View>
          </View>

          {/* Quick Stats */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Field Health</Text>
            <View style={styles.statsGrid}>
              <StatusCard 
                title="NDVI" 
                value={mockData.insights.ndvi} 
                icon="leaf" 
                color={theme.colors.success} 
              />
              <StatusCard 
                title="Soil Moisture" 
                value="65%" 
                icon="water" 
                color={theme.colors.info} 
              />
            </View>
            <View style={[styles.statsGrid, { marginTop: 12 }]}>
              <StatusCard 
                title="Temperature" 
                value="28°C" 
                icon="thermometer" 
                color={theme.colors.warning} 
              />
              <StatusCard 
                title="Humidity" 
                value={mockData.weather.humidity} 
                icon="cloud" 
                color={theme.colors.primary} 
              />
            </View>
          </View>

          {/* Quick Actions */}
          <View style={[styles.section, styles.lastSection]}>
            <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: theme.colors.surface }]}
                onPress={() => alert('Add Field')}
              >
                <Ionicons name="add-circle" size={24} color={theme.colors.primary} />
                <Text style={[styles.actionText, { color: theme.colors.textPrimary }]}>Add Field</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: theme.colors.surface }]}
                onPress={() => {
                  // Navigate to market prices - this would need proper routing setup
                  console.log('Navigate to Market Prices');
                  // For now, show a more informative message
                  alert('Market Prices: Check the Market tab for current crop prices from Punjab mandis');
                }}
              >
                <Ionicons name="trending-up" size={24} color={theme.colors.success} />
                <Text style={[styles.actionText, { color: theme.colors.textPrimary }]}>Market Prices</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: theme.colors.surface }]}
                onPress={() => setIsChatbotVisible(true)}
              >
                <Ionicons name="chatbubble-ellipses" size={24} color={theme.colors.info} />
                <Text style={[styles.actionText, { color: theme.colors.textPrimary }]}>Ask Expert</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: theme.colors.surface }]}
                onPress={() => alert('Crop Advisory')}
              >
                <Ionicons name="bulb" size={24} color={theme.colors.warning} />
                <Text style={[styles.actionText, { color: theme.colors.textPrimary }]}>Advisory</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Chatbot UI */}
        <ChatbotUI
          visible={isChatbotVisible}
          onClose={() => setIsChatbotVisible(false)}
          userId={userId}
        />
      </SafeAreaView>
      <VoiceFAB />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // Clean header styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 20,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 4,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  scrollView: {
    flex: 1,
  },
  // Section styles
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  soilHealthSection: {
    marginTop: 8,
  },
  lastSection: {
    marginBottom: 100,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  sectionAction: {
    fontSize: 14,
    fontWeight: '500',
  },
  // Soil Health Card
  soilHealthCard: {
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  soilHealthHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  soilHealthIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  soilHealthContent: {
    flex: 1,
  },
  soilHealthTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  soilHealthSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  uploadButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  // Weather Card
  weatherCard: {
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  weatherInfo: {
    flex: 1,
    marginLeft: 12,
  },
  weatherTemp: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
  },
  weatherCondition: {
    fontSize: 14,
  },
  // Tasks styles
  tasksList: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  taskDivider: {
    height: 1,
    marginHorizontal: 16,
  },
  taskPriority: {
    width: 4,
    height: 32,
    borderRadius: 2,
    marginRight: 12,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 4,
  },
  taskTime: {
    fontSize: 13,
  },
  taskButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Stats grid
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statusCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  statusCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusCardTitle: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusCardValue: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  statusCardSubtitle: {
    fontSize: 12,
  },
  // Actions grid
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    minWidth: (width - 52) / 2,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
});
