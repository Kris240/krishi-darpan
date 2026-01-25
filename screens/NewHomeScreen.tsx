import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Alert, Dimensions, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

const { width } = Dimensions.get('window');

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
      case 'addField':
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

  const SHCBanner = () => {
    if (hasShc) return null;
    
    return (
      <TouchableOpacity style={styles.shcBanner} onPress={handleSHCBanner}>
        <View style={styles.shcBannerContent}>
          <Ionicons name="warning" size={20} color={newTheme.colors.warning} />
          <View style={styles.shcBannerText}>
            <ModernText variant="body" style={styles.shcBannerTitle}>
              Get your SHC for full potential
            </ModernText>
            <ModernText variant="caption" color="secondary">
              Upload Soil Health Card for accurate recommendations
            </ModernText>
          </View>
          <Ionicons name="chevron-forward" size={20} color={newTheme.colors.textMuted} />
        </View>
      </TouchableOpacity>
    );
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

  const FieldHealthCard = () => (
    <ModernCard style={styles.fieldHealthCard}>
      <ModernText variant="h4" style={styles.cardTitle}>Field Health</ModernText>
      <View style={styles.healthMetric}>
        <ModernText variant="h2" style={styles.healthValue}>0.75</ModernText>
        <ModernText variant="caption" color="secondary">Overall Score</ModernText>
      </View>
      <View style={styles.healthChart}>
        {/* Placeholder for chart */}
        <View style={styles.chartLine} />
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
          <Ionicons name="checkmark-circle" size={20} color={newTheme.colors.success} />
          <ModernText variant="body" style={styles.taskText}>Apply Urea</ModernText>
        </View>
        
        <View style={styles.taskItem}>
          <Ionicons name="ellipse-outline" size={20} color={newTheme.colors.textMuted} />
          <ModernText variant="body" style={styles.taskText}>Check Jons</ModernText>
        </View>
        
        <View style={styles.taskItem}>
          <Ionicons name="ellipse-outline" size={20} color={newTheme.colors.textMuted} />
          <ModernText variant="body" style={styles.taskText}>Irrigation</ModernText>
        </View>
      </View>
    </ModernCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      <SHCBanner />
      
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
          <FieldHealthCard />
        </View>

        <QuickActionsCard />
        <TasksCard />
      </ScrollView>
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
  fieldHealthCard: {
    flex: 1,
    padding: newTheme.spacing[5],
    alignItems: 'center',
  },
  cardTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[4],
  },
  healthMetric: {
    alignItems: 'center',
    marginBottom: newTheme.spacing[4],
  },
  healthValue: {
    color: newTheme.colors.primary,
    fontWeight: 'bold',
  },
  healthChart: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
  },
  chartLine: {
    height: 2,
    backgroundColor: newTheme.colors.primary,
    borderRadius: 1,
    width: '80%',
    alignSelf: 'center',
  },
  quickActionsCard: {
    padding: newTheme.spacing[6],
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: newTheme.spacing[4],
    justifyContent: 'space-between',
  },
  actionButton: {
    alignItems: 'center',
    width: (width - newTheme.spacing[6] * 2 - newTheme.spacing[6] * 2 - newTheme.spacing[4] * 2) / 3,
    marginBottom: newTheme.spacing[4],
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: newTheme.spacing[2],
  },
  actionText: {
    color: newTheme.colors.text,
    textAlign: 'center',
  },
  tasksCard: {
    padding: newTheme.spacing[6],
  },
  tasksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: newTheme.spacing[4],
  },
  viewAllText: {
    color: newTheme.colors.primary,
    fontWeight: '500',
  },
  tasksList: {
    gap: newTheme.spacing[4],
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[3],
  },
  taskText: {
    color: newTheme.colors.text,
    flex: 1,
  },
});