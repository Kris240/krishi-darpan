import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Dimensions,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

const { width } = Dimensions.get('window');

// Removed duplicate import of Platform, StatusBar

export default function FieldDetailsScreen({ route, navigation }: { route: any, navigation: any }) {
  const { field } = route.params || {};
  const [activeTab, setActiveTab] = useState<'Analytics'>('Analytics');

  const fieldStats = [
    { label: 'Soil pH', value: '6.8', status: 'Good', icon: 'flask-outline' },
    { label: 'Moisture', value: '72%', status: 'Optimal', icon: 'water-outline' },
    { label: 'Temperature', value: '24°C', status: 'Normal', icon: 'thermometer-outline' },
    { label: 'Sunlight', value: '8.5h', status: 'Good', icon: 'sunny-outline' },
  ];

  const recommendations = [
    {
      title: 'Fertilizer Application',
      description: 'Apply nitrogen-rich fertilizer in 2 weeks',
      priority: 'High',
      icon: 'nutrition-outline',
    },
    {
      title: 'Pest Monitoring',
      description: 'Check for aphids on leaves weekly',
      priority: 'Medium',
      icon: 'bug-outline',
    },
    {
      title: 'Irrigation Schedule',
      description: 'Increase watering frequency',
      priority: 'Low',
      icon: 'water-outline',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Optimal':
      case 'Good': return newTheme.colors.success;
      case 'Normal': return newTheme.colors.primary;
      case 'Warning': return newTheme.colors.warning;
      default: return newTheme.colors.textMuted;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return newTheme.colors.danger;
      case 'Medium': return newTheme.colors.warning;
      case 'Low': return newTheme.colors.success;
      default: return newTheme.colors.textMuted;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back-outline" size={24} color={newTheme.colors.white} />
        </TouchableOpacity>
        <ModernText variant="h4" weight="bold" style={styles.headerTitle}>
          {field?.name || 'Field Details'}
        </ModernText>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="ellipsis-horizontal" size={24} color={newTheme.colors.white} />
        </TouchableOpacity>
      </View>

      {/* Hero Image removed as per request */}

      {/* Only Analytics Tab - Tabs removed */}

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Only Analytics Tab Content */}
        {activeTab === 'Analytics' && (
          <>
            {/* NDVI Trend (7 Days) - Placeholder Bar Chart */}
            <ModernCard style={{ marginBottom: 24 }}>
              <ModernText variant="h4" weight="bold" style={{ marginBottom: 8 }}>
                NDVI Trend (7 Days)
              </ModernText>
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 80, marginBottom: 8 }}>
                {[0.7, 0.8, 0.9, 0.85, 0.88, 0.86, 0.87].map((val, idx) => (
                  <View key={idx} style={{ alignItems: 'center', flex: 1 }}>
                    <View style={{ width: 18, height: 60 * val, backgroundColor: newTheme.colors.primary, borderRadius: 8, marginBottom: 4 }} />
                    <ModernText variant="caption">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][idx]}</ModernText>
                  </View>
                ))}
              </View>
            </ModernCard>

            {/* Soil Properties */}
            <ModernCard style={{ marginBottom: 24 }}>
              <ModernText variant="h4" weight="bold" style={{ marginBottom: 8 }}>
                Soil Properties
              </ModernText>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                <View style={{ alignItems: 'center', flex: 1 }}>
                  <ModernText variant="caption" style={{ color: newTheme.colors.primary }}>pH Level</ModernText>
                  <ModernText variant="h3" weight="bold">6.5</ModernText>
                </View>
                <View style={{ alignItems: 'center', flex: 1 }}>
                  <ModernText variant="caption" style={{ color: newTheme.colors.info }}>Moisture</ModernText>
                  <ModernText variant="h3" weight="bold">72%</ModernText>
                </View>
                <View style={{ alignItems: 'center', flex: 1 }}>
                  <ModernText variant="caption" style={{ color: newTheme.colors.warning }}>Temperature</ModernText>
                  <ModernText variant="h3" weight="bold">28°C</ModernText>
                </View>
              </View>
              <ModernText variant="body" weight="semibold" style={{ marginBottom: 4 }}>Nutrient Levels</ModernText>
              <View style={{ marginBottom: 4 }}>
                <ModernText variant="caption">N</ModernText>
                <View style={{ height: 8, backgroundColor: newTheme.colors.success, borderRadius: 4, width: '85%' }} />
                <ModernText variant="caption" style={{ position: 'absolute', right: 0 }}>85%</ModernText>
              </View>
              <View style={{ marginBottom: 4 }}>
                <ModernText variant="caption">P</ModernText>
                <View style={{ height: 8, backgroundColor: newTheme.colors.warning, borderRadius: 4, width: '65%' }} />
                <ModernText variant="caption" style={{ position: 'absolute', right: 0 }}>65%</ModernText>
              </View>
              <View>
                <ModernText variant="caption">K</ModernText>
                <View style={{ height: 8, backgroundColor: newTheme.colors.info, borderRadius: 4, width: '78%' }} />
                <ModernText variant="caption" style={{ position: 'absolute', right: 0 }}>78%</ModernText>
              </View>
            </ModernCard>

            {/* Recommendations */}
            <ModernText variant="h4" weight="bold" style={{ marginBottom: 8 }}>
              Recommendations
            </ModernText>
            <View style={styles.recommendationsContainer}>
              <ModernCard style={styles.recommendationCard}>
                <View style={styles.recommendationHeader}>
                  <View style={styles.recommendationInfo}>
                    <ModernText variant="body" weight="semibold">Nitrogen Application</ModernText>
                    <ModernText variant="caption" color="muted">Apply nitrogen-rich fertilizer to boost growth</ModernText>
                  </View>
                  <View style={[styles.priorityBadge, { backgroundColor: newTheme.colors.danger }]}>
                    <ModernText variant="caption" style={styles.priorityText}>High</ModernText>
                  </View>
                  <ModernText variant="h4" style={{ color: newTheme.colors.success, marginLeft: 8 }}>92</ModernText>
                  <TouchableOpacity><ModernText variant="caption" style={{ color: newTheme.colors.primary, marginLeft: 8 }}>Why?</ModernText></TouchableOpacity>
                </View>
              </ModernCard>
              <ModernCard style={styles.recommendationCard}>
                <View style={styles.recommendationHeader}>
                  <View style={styles.recommendationInfo}>
                    <ModernText variant="body" weight="semibold">Irrigation Schedule</ModernText>
                    <ModernText variant="caption" color="muted">Adjust watering frequency for optimal growth</ModernText>
                  </View>
                  <View style={[styles.priorityBadge, { backgroundColor: newTheme.colors.warning }]}>
                    <ModernText variant="caption" style={styles.priorityText}>Medium</ModernText>
                  </View>
                  <ModernText variant="h4" style={{ color: newTheme.colors.success, marginLeft: 8 }}>87</ModernText>
                  <TouchableOpacity><ModernText variant="caption" style={{ color: newTheme.colors.primary, marginLeft: 8 }}>Why?</ModernText></TouchableOpacity>
                </View>
              </ModernCard>
              <ModernCard style={styles.recommendationCard}>
                <View style={styles.recommendationHeader}>
                  <View style={styles.recommendationInfo}>
                    <ModernText variant="body" weight="semibold">Pest Monitoring</ModernText>
                    <ModernText variant="caption" color="muted">Regular checks for aphids and caterpillars</ModernText>
                  </View>
                  <View style={[styles.priorityBadge, { backgroundColor: newTheme.colors.success }]}>
                    <ModernText variant="caption" style={styles.priorityText}>Low</ModernText>
                  </View>
                  <ModernText variant="h4" style={{ color: newTheme.colors.success, marginLeft: 8 }}>74</ModernText>
                  <TouchableOpacity><ModernText variant="caption" style={{ color: newTheme.colors.primary, marginLeft: 8 }}>Why?</ModernText></TouchableOpacity>
                </View>
              </ModernCard>
            </View>
          </>
        )}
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
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 32 : 24, // More space below status bar
    paddingBottom: 16,
    backgroundColor: newTheme.colors.primary,
    // Removed absolute positioning so header sits below SafeAreaView
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    color: newTheme.colors.white,
    flex: 1,
    textAlign: 'center',
  },
  menuButton: {
    padding: 4,
  },
  heroContainer: {
    height: 250,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  cropInfo: {
    color: newTheme.colors.white,
    fontSize: 16,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: newTheme.colors.text,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: (width - 56) / 2, // 20px padding on each side + 12px gap
    padding: 16,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statValue: {
    color: newTheme.colors.text,
    marginBottom: 4,
  },
  statStatus: {
    marginTop: 4,
    fontWeight: '600',
  },
  recommendationsContainer: {
    gap: 12,
  },
  recommendationCard: {
    padding: 16,
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recommendationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: newTheme.colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  recommendationInfo: {
    flex: 1,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    color: newTheme.colors.white,
    fontWeight: '600',
  },
  actionsContainer: {
    gap: 12,
    marginBottom: 32,
  },
  actionButton: {
    marginBottom: 8,
  },
});