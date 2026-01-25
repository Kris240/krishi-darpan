import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, Card } from '../../components';
import { theme } from '@/constants/theme';

interface FertilizerLockedScreenProps {
  navigation: any;
}

export const FertilizerLockedScreen: React.FC<FertilizerLockedScreenProps> = ({ navigation }) => {
  const handleUploadSHC = async () => {
    try {
      await AsyncStorage.setItem('has_shc', 'true');
      navigation.navigate('FertilizerUnlocked');
    } catch (error) {
      console.error('Error setting SHC flag:', error);
    }
  };

  const generalRecommendations = [
    {
      title: 'Basal Application',
      description: 'Apply NPK fertilizer at the time of sowing',
      timing: 'At sowing',
      icon: 'leaf-outline',
    },
    {
      title: 'Top Dressing',
      description: 'Apply nitrogen fertilizer during active growth',
      timing: '21-25 days after sowing',
      icon: 'nutrition-outline',
    },
    {
      title: 'Flowering Stage',
      description: 'Apply potash and micronutrients during flowering',
      timing: '45-50 days after sowing',
      icon: 'flower-outline',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.title}>Fertilizer Plan</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Locked Banner */}
        <Card style={styles.lockedBanner}>
          <View style={styles.lockIconContainer}>
            <Ionicons name="lock-closed" size={48} color={theme.colors.warningText} />
          </View>
          <Text style={styles.lockedTitle}>Upload SHC to Unlock Precise Plan</Text>
          <Text style={styles.lockedDescription}>
            Upload your Soil Health Card to get personalized fertilizer recommendations based on your soil's specific nutrient levels and deficiencies.
          </Text>
          <Button
            title="Upload SHC"
            onPress={handleUploadSHC}
            size="large"
            style={styles.uploadButton}
          />
        </Card>

        {/* General Recommendations */}
        <View style={styles.generalSection}>
          <Text style={styles.sectionTitle}>General Recommendations</Text>
          <Text style={styles.sectionDescription}>
            Basic fertilizer guidelines while you prepare your SHC
          </Text>

          {generalRecommendations.map((rec, index) => (
            <Card key={index} style={styles.recommendationCard}>
              <View style={styles.recHeader}>
                <View style={styles.recIconContainer}>
                  <Ionicons name={rec.icon as any} size={24} color={theme.colors.primary} />
                </View>
                <View style={styles.recContent}>
                  <Text style={styles.recTitle}>{rec.title}</Text>
                  <Text style={styles.recTiming}>{rec.timing}</Text>
                </View>
              </View>
              <Text style={styles.recDescription}>{rec.description}</Text>
              
              <View style={styles.warningContainer}>
                <Ionicons name="warning-outline" size={16} color={theme.colors.warningText} />
                <Text style={styles.warningText}>
                  These are general guidelines. Upload SHC for precise recommendations.
                </Text>
              </View>
            </Card>
          ))}
        </View>

        {/* Benefits of SHC */}
        <Card style={styles.benefitsCard}>
          <Text style={styles.benefitsTitle}>Benefits of SHC-based Plan</Text>
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
              <Text style={styles.benefitText}>Precise nutrient dosage recommendations</Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
              <Text style={styles.benefitText}>Soil pH and micronutrient analysis</Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
              <Text style={styles.benefitText}>Stage-wise application schedule</Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
              <Text style={styles.benefitText}>Cost optimization and yield improvement</Text>
            </View>
          </View>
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
  lockedBanner: {
    marginBottom: theme.spacing.xl,
    backgroundColor: theme.colors.warningBg,
    borderColor: theme.colors.warningBorder,
    alignItems: 'center',
  },
  lockIconContainer: {
    marginBottom: theme.spacing.lg,
  },
  lockedTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.warningText,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  lockedDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: theme.spacing.xl,
  },
  uploadButton: {
    minWidth: 200,
  },
  generalSection: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.section,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.sm,
  },
  sectionDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    marginBottom: theme.spacing.lg,
  },
  recommendationCard: {
    marginBottom: theme.spacing.lg,
    opacity: 0.7,
  },
  recHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  recIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.accentBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  recContent: {
    flex: 1,
  },
  recTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.xs,
  },
  recTiming: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  recDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
    marginBottom: theme.spacing.md,
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.warningBg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.warningBorder,
  },
  warningText: {
    ...theme.typography.caption,
    color: theme.colors.warningText,
    marginLeft: theme.spacing.sm,
    flex: 1,
  },
  benefitsCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.accentBg,
  },
  benefitsTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.primary,
    marginBottom: theme.spacing.lg,
  },
  benefitsList: {
    gap: theme.spacing.md,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  bottomSpace: {
    height: theme.spacing.xl,
  },
});
