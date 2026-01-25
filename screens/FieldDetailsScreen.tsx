import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Dimensions,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

const { width } = Dimensions.get('window');

export default function FieldDetailsScreen({ route, navigation }: { route: any, navigation: any }) {
  const { field } = route.params || {};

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

      {/* Hero Image */}
      <View style={styles.heroContainer}>
        <Image 
          source={
            field?.image 
              ? (typeof field.image === 'string' 
                  ? { uri: field.image } 
                  : field.image)
              : require('../assets/images/icon.png')
          }
          style={styles.heroImage}
          defaultSource={require('../assets/images/icon.png')}
        />
        <View style={styles.heroOverlay}>
          <ModernText variant="caption" style={styles.cropInfo}>
            {field?.crop || 'Wheat'} • {field?.area || '1.5 acres'}
          </ModernText>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Field Stats */}
        <View style={styles.section}>
          <ModernText variant="h4" weight="bold" style={styles.sectionTitle}>
            Field Conditions
          </ModernText>
          <View style={styles.statsGrid}>
            {fieldStats.map((stat, index) => (
              <ModernCard key={index} style={styles.statCard}>
                <View style={styles.statHeader}>
                  <Ionicons name={stat.icon as any} size={20} color={newTheme.colors.primary} />
                  <View style={[styles.statusDot, { backgroundColor: getStatusColor(stat.status) }]} />
                </View>
                <ModernText variant="h4" weight="bold" style={styles.statValue}>
                  {stat.value}
                </ModernText>
                <ModernText variant="caption" color="muted">
                  {stat.label}
                </ModernText>
                <ModernText variant="caption" style={{ ...styles.statStatus, color: getStatusColor(stat.status) }}>
                  {stat.status}
                </ModernText>
              </ModernCard>
            ))}
          </View>
        </View>

        {/* Recommendations */}
        <View style={styles.section}>
          <ModernText variant="h4" weight="bold" style={styles.sectionTitle}>
            Recommendations
          </ModernText>
          <View style={styles.recommendationsContainer}>
            {recommendations.map((rec, index) => (
              <ModernCard key={index} style={styles.recommendationCard}>
                <View style={styles.recommendationHeader}>
                  <View style={styles.recommendationIcon}>
                    <Ionicons name={rec.icon as any} size={20} color={newTheme.colors.primary} />
                  </View>
                  <View style={styles.recommendationInfo}>
                    <ModernText variant="body" weight="semibold">
                      {rec.title}
                    </ModernText>
                    <ModernText variant="caption" color="muted">
                      {rec.description}
                    </ModernText>
                  </View>
                  <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(rec.priority) }]}>
                    <ModernText variant="caption" style={styles.priorityText}>
                      {rec.priority}
                    </ModernText>
                  </View>
                </View>
              </ModernCard>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <ModernButton
            title="View Analytics"
            onPress={() => {}}
            variant="primary"
            icon="analytics-outline"
            style={styles.actionButton}
          />
          <ModernButton
            title="Edit Field"
            onPress={() => navigation?.navigate('AddFieldDetails', { field, isEdit: true })}
            variant="outline"
            icon="create-outline"
            style={styles.actionButton}
          />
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: newTheme.colors.primary,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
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