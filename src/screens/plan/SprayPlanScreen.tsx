import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge, Card, RiskMeter, SprayWindowTag } from '../../components';
import { theme } from '@/constants/theme';

interface SprayPlanScreenProps {
  navigation: any;
}

export const SprayPlanScreen: React.FC<SprayPlanScreenProps> = ({ navigation }) => {
  const activeIngredients = [
    'Imidacloprid',
    'Thiamethoxam',
    'Acetamiprid',
    'Chlorpyrifos',
    'Lambda-cyhalothrin',
  ];

  const sprayNotes = [
    {
      title: 'PHI (Pre-Harvest Interval)',
      description: 'Do not harvest within 7 days of last spray',
      icon: 'time-outline',
      type: 'warning' as const,
    },
    {
      title: 'PPE (Personal Protective Equipment)',
      description: 'Wear protective clothing, gloves, and mask',
      icon: 'shield-outline',
      type: 'info' as const,
    },
    {
      title: 'Wind Conditions',
      description: 'Avoid spraying during high winds (>10 km/h)',
      icon: 'leaf-outline',
      type: 'info' as const,
    },
    {
      title: 'Bee Safety',
      description: 'Avoid spraying during flowering to protect pollinators',
      icon: 'flower-outline',
      type: 'warning' as const,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.title}>Spray Plan (Pest)</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Risk Assessment */}
        <Card style={styles.riskCard}>
          <Text style={styles.sectionTitle}>Pest Risk Assessment</Text>
          <RiskMeter level="Low" title="Current Risk Level" />
          <Text style={styles.riskDescription}>
            Based on weather conditions, crop stage, and regional pest reports, the current pest risk is low. Continue monitoring and follow preventive measures.
          </Text>
        </Card>

        {/* Spray Windows */}
        <Card style={styles.sprayWindowCard}>
          <Text style={styles.sectionTitle}>Optimal Spray Windows</Text>
          <Text style={styles.sprayWindowDescription}>
            Best times for pesticide application based on current weather conditions:
          </Text>
          <View style={styles.sprayWindowsContainer}>
            <View style={styles.sprayWindowItem}>
              <Text style={styles.timeLabel}>Morning</Text>
              <SprayWindowTag time="5:30 - 8:30 AM" status="optimal" />
            </View>
            <View style={styles.sprayWindowItem}>
              <Text style={styles.timeLabel}>Evening</Text>
              <SprayWindowTag time="6:00 - 8:00 PM" status="good" />
            </View>
          </View>
        </Card>

        {/* Recommended Active Ingredients */}
        <Card style={styles.ingredientsCard}>
          <Text style={styles.sectionTitle}>Recommended Active Ingredients</Text>
          <Text style={styles.ingredientsDescription}>
            For current crop stage and pest pressure:
          </Text>
          <View style={styles.ingredientsList}>
            {activeIngredients.map((ingredient, index) => (
              <Badge key={index} text={ingredient} variant="primary" size="medium" />
            ))}
          </View>
          <TouchableOpacity style={styles.viewProductsLink}>
            <Text style={styles.viewProductsText}>View Product Recommendations</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.primary} />
          </TouchableOpacity>
        </Card>

        {/* Application Schedule */}
        <Card style={styles.scheduleCard}>
          <Text style={styles.sectionTitle}>Application Schedule</Text>
          <View style={styles.scheduleItem}>
            <View style={styles.scheduleDate}>
              <Text style={styles.scheduleDay}>Today</Text>
              <Text style={styles.scheduleTime}>Evening</Text>
            </View>
            <View style={styles.scheduleContent}>
              <Text style={styles.scheduleTitle}>Preventive Spray</Text>
              <Text style={styles.scheduleDescription}>
                Apply systemic insecticide for thrips and aphid control
              </Text>
              <Badge text="Recommended" variant="success" size="small" />
            </View>
          </View>
          
          <View style={styles.scheduleItem}>
            <View style={styles.scheduleDate}>
              <Text style={styles.scheduleDay}>Day +7</Text>
              <Text style={styles.scheduleTime}>Morning</Text>
            </View>
            <View style={styles.scheduleContent}>
              <Text style={styles.scheduleTitle}>Follow-up Spray</Text>
              <Text style={styles.scheduleDescription}>
                Monitor pest levels and apply if threshold exceeded
              </Text>
              <Badge text="If needed" variant="neutral" size="small" />
            </View>
          </View>
        </Card>

        {/* Important Notes */}
        <Card style={styles.notesCard}>
          <Text style={styles.sectionTitle}>Important Notes</Text>
          {sprayNotes.map((note, index) => (
            <View key={index} style={styles.noteItem}>
              <View style={[styles.noteIcon, note.type === 'warning' && styles.warningIcon]}>
                <Ionicons 
                  name={note.icon as any} 
                  size={20} 
                  color={note.type === 'warning' ? theme.colors.warningText : theme.colors.primary} 
                />
              </View>
              <View style={styles.noteContent}>
                <Text style={styles.noteTitle}>{note.title}</Text>
                <Text style={styles.noteDescription}>{note.description}</Text>
              </View>
            </View>
          ))}
        </Card>

        {/* Weather Impact */}
        <Card style={styles.weatherCard}>
          <View style={styles.weatherHeader}>
            <Ionicons name="cloud-outline" size={24} color={theme.colors.primary} />
            <Text style={styles.weatherTitle}>Weather Impact</Text>
          </View>
          <Text style={styles.weatherDescription}>
            Current weather conditions are favorable for spraying. Light winds and moderate temperature provide optimal conditions for pesticide effectiveness.
          </Text>
          <TouchableOpacity 
            style={styles.weatherLink}
            onPress={() => navigation.navigate('Weather')}
          >
            <Text style={styles.weatherLinkText}>View Full Weather Forecast</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.primary} />
          </TouchableOpacity>
        </Card>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.appBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  backButton: {
    padding: theme.spacing.sm,
    marginRight: theme.spacing.md,
  },
  title: {
    ...theme.typography.cardTitle,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.md,
  },
  riskCard: {
    marginBottom: theme.spacing.lg,
  },
  riskDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
    marginTop: theme.spacing.md,
  },
  sprayWindowCard: {
    marginBottom: theme.spacing.lg,
  },
  sprayWindowDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    marginBottom: theme.spacing.lg,
  },
  sprayWindowsContainer: {
    gap: theme.spacing.lg,
  },
  sprayWindowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeLabel: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
  },
  ingredientsCard: {
    marginBottom: theme.spacing.lg,
  },
  ingredientsDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    marginBottom: theme.spacing.lg,
  },
  ingredientsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  viewProductsLink: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  viewProductsText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.primary,
    marginRight: theme.spacing.xs,
  },
  scheduleCard: {
    marginBottom: theme.spacing.lg,
  },
  scheduleItem: {
    flexDirection: 'row',
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  scheduleDate: {
    width: 80,
    alignItems: 'center',
    marginRight: theme.spacing.lg,
  },
  scheduleDay: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.xs,
  },
  scheduleTime: {
    ...theme.typography.caption,
    color: theme.colors.mediumGray,
  },
  scheduleContent: {
    flex: 1,
  },
  scheduleTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.xs,
  },
  scheduleDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 20,
    marginBottom: theme.spacing.sm,
  },
  notesCard: {
    marginBottom: theme.spacing.lg,
  },
  noteItem: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
  },
  noteIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.accentBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  warningIcon: {
    backgroundColor: theme.colors.warningBg,
  },
  noteContent: {
    flex: 1,
  },
  noteTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.xs,
  },
  noteDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 20,
  },
  weatherCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.accentBg,
  },
  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  weatherTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.primary,
    marginLeft: theme.spacing.md,
  },
  weatherDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
    marginBottom: theme.spacing.lg,
  },
  weatherLink: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  weatherLinkText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.primary,
    marginRight: theme.spacing.xs,
  },
  bottomSpace: {
    height: theme.spacing.xl,
  },
});
