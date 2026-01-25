import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

interface FertilizerRecommendation {
  id: string;
  name: string;
  dosage: string;
  timing: string;
  benefits: string[];
  image: string;
  price: string;
}

const mockRecommendations: FertilizerRecommendation[] = [
  {
    id: '1',
    name: 'N (N kg/ha), P (P kg/ha), K (K kg/ha)',
    dosage: '120-60-40 kg/ha',
    timing: 'Split application: Basal + Top dressing',
    benefits: [
      'Promotes healthy plant growth',
      'Improves grain quality and yield',
      'Enhances disease resistance'
    ],
    image: '🌾',
    price: '₹2,500/50kg'
  },
  {
    id: '2',
    name: 'DAP (Diammonium Phosphate)',
    dosage: '100 kg/ha at sowing',
    timing: 'During sowing/planting',
    benefits: [
      'Provides essential phosphorus',
      'Supports root development',
      'Improves nutrient uptake'
    ],
    image: '💊',
    price: '₹1,350/50kg'
  },
  {
    id: '3',
    name: 'Zinc Sulphate',
    dosage: '25 kg/ha',
    timing: 'Before sowing',
    benefits: [
      'Corrects zinc deficiency',
      'Improves grain quality',
      'Enhances enzyme activity'
    ],
    image: '⚡',
    price: '₹850/25kg'
  }
];

export default function FertilizerScreen({ navigation }: { navigation: any }) {
  const [selectedRecommendation, setSelectedRecommendation] = useState<string | null>(null);
  const [uploadedSHC, setUploadedSHC] = useState(false); // This would come from props/context

  const FertilizerCard = ({ fertilizer }: { fertilizer: FertilizerRecommendation }) => (
    <ModernCard style={styles.fertilizerCard}>
      <View style={styles.fertilizerHeader}>
        <View style={styles.fertilizerInfo}>
          <ModernText style={styles.fertilizerIcon}>{fertilizer.image}</ModernText>
          <View style={styles.fertilizerDetails}>
            <ModernText variant="h4" style={styles.fertilizerName}>
              {fertilizer.name}
            </ModernText>
            <ModernText variant="body" color="secondary">
              {fertilizer.dosage}
            </ModernText>
          </View>
        </View>
        
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-vertical" size={20} color={newTheme.colors.textMuted} />
        </TouchableOpacity>
      </View>

      <View style={styles.timingSection}>
        <View style={styles.timingHeader}>
          <Ionicons name="time" size={20} color={newTheme.colors.primary} />
          <ModernText variant="h4" style={styles.timingTitle}>Application Timing</ModernText>
        </View>
        <ModernText variant="body" style={styles.timingText}>
          {fertilizer.timing}
        </ModernText>
      </View>

      <View style={styles.benefitsSection}>
        <ModernText variant="h4" style={styles.benefitsTitle}>Key Benefits</ModernText>
        {fertilizer.benefits.map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={16} color={newTheme.colors.success} />
            <ModernText variant="body" style={styles.benefitText}>{benefit}</ModernText>
          </View>
        ))}
      </View>

      <View style={styles.priceSection}>
        <ModernText variant="h4" style={styles.priceText}>{fertilizer.price}</ModernText>
        <ModernButton
          title="View Products"
          variant="primary"
          size="sm"
          onPress={() => {}}
          style={styles.viewProductsButton}
        />
      </View>
    </ModernCard>
  );

  const SHCUploadPrompt = () => {
    if (uploadedSHC) return null;

    return (
      <ModernCard style={styles.shcPromptCard}>
        <View style={styles.shcPromptContent}>
          <View style={styles.shcPromptIcon}>
            <Ionicons name="lock-closed" size={48} color={newTheme.colors.primary} />
          </View>
          <ModernText variant="h3" style={styles.shcPromptTitle}>
            Upload SHC to unlock precise plans
          </ModernText>
          <ModernText variant="body" color="secondary" style={styles.shcPromptDescription}>
            Get fertilizer recommendations tailored to your soil's needs.
          </ModernText>
          
          <ModernButton
            title="Upload Now"
            variant="primary"
            size="lg"
            icon="cloud-upload"
            onPress={() => navigation.navigate('SHCUpload')}
            style={styles.uploadButton}
          />
        </View>
      </ModernCard>
    );
  };

  const GeneralRecommendations = () => (
    <View style={styles.generalSection}>
      <ModernText variant="h3" style={styles.generalTitle}>
        General Recommendations
      </ModernText>
      <ModernText variant="body" color="secondary" style={styles.generalSubtitle}>
        Basic fertilizer guidelines for common crops
      </ModernText>
      
      <View style={styles.recommendationsList}>
        {mockRecommendations.map((fertilizer) => (
          <FertilizerCard key={fertilizer.id} fertilizer={fertilizer} />
        ))}
      </View>
      
      <ModernCard style={styles.disclaimerCard}>
        <View style={styles.disclaimerHeader}>
          <Ionicons name="information-circle" size={20} color={newTheme.colors.warning} />
          <ModernText variant="h4" style={styles.disclaimerTitle}>Note</ModernText>
        </View>
        <ModernText variant="body" color="secondary">
          These are general recommendations. For precise fertilizer dosage based on your 
          soil analysis, please upload your Soil Health Card.
        </ModernText>
      </ModernCard>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        
        <ModernText variant="h3" style={styles.title}>
          Fertilizer
        </ModernText>
        
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <SHCUploadPrompt />
        <GeneralRecommendations />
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surface,
    ...newTheme.shadows.sm,
  },
  backButton: {
    padding: newTheme.spacing[2],
  },
  title: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
  },
  searchButton: {
    padding: newTheme.spacing[2],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: newTheme.spacing[6],
  },
  shcPromptCard: {
    padding: newTheme.spacing[8],
    alignItems: 'center',
    marginBottom: newTheme.spacing[6],
  },
  shcPromptContent: {
    alignItems: 'center',
  },
  shcPromptIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: newTheme.colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: newTheme.spacing[4],
  },
  shcPromptTitle: {
    color: newTheme.colors.text,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: newTheme.spacing[3],
  },
  shcPromptDescription: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: newTheme.spacing[6],
  },
  uploadButton: {
    width: '100%',
  },
  generalSection: {
    gap: newTheme.spacing[4],
  },
  generalTitle: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
  },
  generalSubtitle: {
    marginTop: -newTheme.spacing[2],
    marginBottom: newTheme.spacing[2],
  },
  recommendationsList: {
    gap: newTheme.spacing[4],
  },
  fertilizerCard: {
    padding: newTheme.spacing[6],
  },
  fertilizerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: newTheme.spacing[5],
  },
  fertilizerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: newTheme.spacing[4],
  },
  fertilizerIcon: {
    fontSize: 32,
  },
  fertilizerDetails: {
    flex: 1,
  },
  fertilizerName: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[1],
  },
  moreButton: {
    padding: newTheme.spacing[2],
  },
  timingSection: {
    marginBottom: newTheme.spacing[5],
    padding: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: newTheme.borderRadius.md,
  },
  timingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
    marginBottom: newTheme.spacing[2],
  },
  timingTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
  },
  timingText: {
    color: newTheme.colors.text,
  },
  benefitsSection: {
    marginBottom: newTheme.spacing[5],
  },
  benefitsTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[3],
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[3],
    marginBottom: newTheme.spacing[2],
  },
  benefitText: {
    color: newTheme.colors.text,
    flex: 1,
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: newTheme.spacing[4],
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border,
  },
  priceText: {
    color: newTheme.colors.primary,
    fontWeight: 'bold',
  },
  viewProductsButton: {
    minWidth: 120,
  },
  disclaimerCard: {
    padding: newTheme.spacing[5],
    backgroundColor: newTheme.colors.warning + '10',
    borderLeftWidth: 4,
    borderLeftColor: newTheme.colors.warning,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
    marginBottom: newTheme.spacing[3],
  },
  disclaimerTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
  },
});