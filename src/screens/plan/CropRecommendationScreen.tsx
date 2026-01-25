import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Card } from '../../components';
import { cropRecommendations } from '../../mock';
import { theme } from '@/constants/theme';

interface CropRecommendationScreenProps {
  navigation: any;
}

export const CropRecommendationScreen: React.FC<CropRecommendationScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Crop Recommendations</Text>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => navigation.navigate('MarketPrices')}
        >
          <Ionicons name="pricetag-outline" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.infoCard}>
          <Text style={styles.infoText}>
            Based on your soil analysis, climate data, and regional patterns, here are the recommended crops for your field:
          </Text>
        </Card>

        {cropRecommendations.map((crop, index) => (
          <Card key={index} style={styles.cropCard}>
            <View style={styles.cropHeader}>
              <Text style={styles.cropName}>{crop.crop}</Text>
              <View style={styles.suitabilityContainer}>
                <Text style={styles.suitabilityPercentage}>{crop.suitability}%</Text>
                <TouchableOpacity style={styles.infoButton}>
                  <Ionicons name="information-circle-outline" size={20} color={theme.colors.primary} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.progressBar}>
              <View 
                style={[styles.progressFill, { width: `${crop.suitability}%` }]} 
              />
            </View>

            <View style={styles.reasonsContainer}>
              <Text style={styles.reasonsTitle}>Why this crop?</Text>
              {crop.reasons.map((reason, reasonIndex) => (
                <View key={reasonIndex} style={styles.reasonItem}>
                  <View style={styles.reasonDot} />
                  <Text style={styles.reasonText}>{reason}</Text>
                </View>
              ))}
            </View>

            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionButtonText}>View Details</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.primaryAction]}>
                <Text style={[styles.actionButtonText, styles.primaryActionText]}>Select Crop</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))}

        <Card style={styles.navigationCard}>
          <Text style={styles.navigationTitle}>Next Steps</Text>
          <TouchableOpacity 
            style={styles.navigationItem}
            onPress={() => navigation.navigate('FertilizerLocked')}
          >
            <Ionicons name="nutrition-outline" size={24} color={theme.colors.primary} />
            <View style={styles.navigationContent}>
              <Text style={styles.navigationItemTitle}>Fertilizer Plan</Text>
              <Text style={styles.navigationItemDesc}>Get customized fertilizer recommendations</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.mediumGray} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.navigationItem}
            onPress={() => navigation.navigate('SprayPlan')}
          >
            <Ionicons name="water-outline" size={24} color={theme.colors.primary} />
            <View style={styles.navigationContent}>
              <Text style={styles.navigationItemTitle}>Spray Plan</Text>
              <Text style={styles.navigationItemDesc}>Pest management and spray schedule</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.mediumGray} />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  title: {
    ...theme.typography.section,
    color: theme.colors.darkText,
  },
  menuButton: {
    padding: theme.spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  infoCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.accentBg,
  },
  infoText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
  },
  cropCard: {
    marginBottom: theme.spacing.lg,
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  cropName: {
    ...theme.typography.cardTitle,
    color: theme.colors.darkText,
  },
  suitabilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  suitabilityPercentage: {
    ...theme.typography.cardTitle,
    color: theme.colors.primary,
    marginRight: theme.spacing.sm,
  },
  infoButton: {
    padding: theme.spacing.xs,
  },
  progressBar: {
    height: 8,
    backgroundColor: theme.colors.lightGray,
    borderRadius: 4,
    marginBottom: theme.spacing.lg,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
  },
  reasonsContainer: {
    marginBottom: theme.spacing.lg,
  },
  reasonsTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.md,
  },
  reasonItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  reasonDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.primary,
    marginTop: theme.spacing.sm,
    marginRight: theme.spacing.md,
  },
  reasonText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    flex: 1,
    lineHeight: 22,
  },
  cardActions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  actionButton: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    alignItems: 'center',
  },
  primaryAction: {
    backgroundColor: theme.colors.primary,
  },
  actionButtonText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.primary,
  },
  primaryActionText: {
    color: theme.colors.white,
  },
  navigationCard: {
    marginBottom: theme.spacing.lg,
  },
  navigationTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.lg,
  },
  navigationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  navigationContent: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  navigationItemTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.xs,
  },
  navigationItemDesc: {
    ...theme.typography.caption,
    color: theme.colors.mediumGray,
  },
  bottomSpace: {
    height: theme.spacing.xl,
  },
});
