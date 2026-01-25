import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ModernText, ModernButton, ModernCard } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

interface FertilizerStage {
  id: string;
  stage: string;
  nutrient: string;
  dosage: string;
  timing: string;
  instructions: string;
  warning?: string;
  image: string;
}

const generalRecommendations: FertilizerStage[] = [
  {
    id: '1',
    stage: 'Basal',
    nutrient: 'N: 120 kg/ha, P: 60 kg/ha, K: 40 kg/ha',
    dosage: '120-60-40 kg/ha',
    timing: 'Apply at sowing',
    instructions: 'Apply at sowing time as base fertilizer',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    stage: 'Tillering',
    nutrient: 'N: 50 kg/ha',
    dosage: '50 kg/ha',
    timing: 'Apply 30-40 days after sowing',
    instructions: 'Apply 30-40 days after sowing. Example: 1 bag of Urea.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=100&h=100&fit=crop',
  },
  {
    id: '3',
    stage: 'Flowering',
    nutrient: 'N: 30 kg/ha',
    dosage: '30 kg/ha',
    timing: 'Apply at flowering',
    instructions: 'Apply at flowering. Example: 0.5 bag of Urea.',
    image: 'https://images.unsplash.com/photo-1592424002053-21f369ad7fdb?w=100&h=100&fit=crop',
  },
];

const stageWiseRecommendations: FertilizerStage[] = [
  {
    id: '1',
    stage: 'Basal',
    nutrient: 'N: 112 kg/ha, P: 58 kg/ha, K: 35 kg/ha',
    dosage: '112-58-35 kg/ha',
    timing: 'Apply at sowing',
    instructions: 'Apply at sowing. Example: 2 bags of 12-32-16 + 0.8 bag of MOP.',
    warning: 'Your soil has high Phosphorus. Reduce P application by 10% to avoid nutrient imbalance.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    stage: 'Tillering',
    nutrient: 'N: 55 kg/ha',
    dosage: '55 kg/ha',
    timing: 'Apply 30-40 days after sowing',
    instructions: 'Apply 30-40 days after sowing. Example: 1 bag of Urea.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=100&h=100&fit=crop',
  },
  {
    id: '3',
    stage: 'Flowering',
    nutrient: 'N: 28 kg/ha',
    dosage: '28 kg/ha',
    timing: 'Apply at flowering',
    instructions: 'Apply at flowering. Example: 0.5 bag of Urea.',
    image: 'https://images.unsplash.com/photo-1592424002053-21f369ad7fdb?w=100&h=100&fit=crop',
  },
];

export default function FertilizerScreen({ navigation }: { navigation: any }) {
  const [hasSHC, setHasSHC] = useState(false);

  const handleSHCUpload = () => {
    Alert.alert(
      'Upload SHC',
      'Please upload your Soil Health Card to get personalized fertilizer recommendations.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Upload', onPress: () => navigation?.navigate('SHCUpload') }
      ]
    );
  };

  const handleViewProducts = (stage: string) => {
    Alert.alert('View Products', `Showing fertilizer products for ${stage} stage`);
  };

  const FertilizerCard = ({ stage, showWarning = false }: { stage: FertilizerStage; showWarning?: boolean }) => (
    <ModernCard style={styles.fertilizerCard}>
      <View style={styles.cardHeader}>
        <Image 
          source={{ uri: stage.image }}
          style={styles.stageImage}
          defaultSource={require('../assets/images/icon.png')}
        />
        <View style={styles.stageInfo}>
          <ModernText variant="h4" weight="bold" style={styles.stageName}>
            {stage.stage}
          </ModernText>
          <ModernText variant="body" style={styles.nutrientInfo}>
            {stage.nutrient}
          </ModernText>
          <ModernText variant="caption" color="muted" style={styles.instructions}>
            {stage.instructions}
          </ModernText>
        </View>
      </View>

      {showWarning && stage.warning && (
        <View style={styles.warningContainer}>
          <Ionicons name="warning" size={16} color={newTheme.colors.warning} />
          <ModernText variant="caption" style={styles.warningText}>
            {stage.warning}
          </ModernText>
        </View>
      )}

      <ModernButton
        title="View Products"
        onPress={() => handleViewProducts(stage.stage)}
        variant="primary"
        icon="basket-outline"
        style={styles.viewProductsButton}
      />
    </ModernCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back-outline" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        <ModernText variant="h3" weight="bold" style={styles.headerTitle}>
          Fertilizer
        </ModernText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* SHC Upload Section */}
        {!hasSHC && (
          <ModernCard style={styles.shcCard}>
            <View style={styles.shcContent}>
              <Ionicons name="lock-closed" size={24} color={newTheme.colors.warning} />
              <View style={styles.shcInfo}>
                <ModernText variant="body" weight="semibold">
                  Upload SHC to unlock precise plan
                </ModernText>
              </View>
            </View>
            <ModernButton
              title="Upload now"
              onPress={handleSHCUpload}
              variant="primary"
              style={styles.uploadButton}
              fullWidth
            />
          </ModernCard>
        )}

        {/* Plan Unlocked Section */}
        {hasSHC && (
          <ModernCard style={styles.unlockedCard}>
            <View style={styles.unlockedHeader}>
              <Ionicons name="checkmark-circle" size={24} color={newTheme.colors.success} />
              <View style={styles.unlockedInfo}>
                <ModernText variant="body" weight="bold">
                  Plan Unlocked!
                </ModernText>
                <ModernText variant="caption" color="muted">
                  Recommendations are based on your Soil Health Card uploaded on 24 July 2024.
                </ModernText>
              </View>
            </View>
          </ModernCard>
        )}

        {/* General Recommendations */}
        {!hasSHC && (
          <View style={styles.section}>
            <ModernText variant="h4" weight="bold" style={styles.sectionTitle}>
              General Recommendations
            </ModernText>
            {generalRecommendations.map((stage) => (
              <FertilizerCard key={stage.id} stage={stage} />
            ))}
          </View>
        )}

        {/* Stage-wise Recommendations */}
        {hasSHC && (
          <View style={styles.section}>
            <ModernText variant="h4" weight="bold" style={styles.sectionTitle}>
              Stage-wise Recommendations
            </ModernText>
            {stageWiseRecommendations.map((stage) => (
              <FertilizerCard key={stage.id} stage={stage} showWarning={stage.id === '1'} />
            ))}
          </View>
        )}

        {/* Disclaimer */}
        <View style={styles.disclaimerContainer}>
          <ModernText variant="caption" color="muted" style={styles.disclaimer}>
            <ModernText variant="caption" weight="bold" color="muted">Disclaimer: </ModernText>
            {hasSHC 
              ? 'Fertilizer recommendations are based on the Soil Health Card data provided. Product examples are for illustration only. Always read and follow product label instructions. Consult a local agricultural expert for further advice.'
              : 'These are general recommendations. For precise recommendations, please upload your SHC (Soil Health Card).'
            }
          </ModernText>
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
    backgroundColor: newTheme.colors.white,
    ...newTheme.shadows.sm,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    color: newTheme.colors.text,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  shcCard: {
    padding: 16,
    marginBottom: 24,
    backgroundColor: '#FFF9E6',
    borderWidth: 1,
    borderColor: newTheme.colors.warning,
  },
  shcContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  shcInfo: {
    marginLeft: 12,
    flex: 1,
  },
  uploadButton: {
    backgroundColor: newTheme.colors.success,
  },
  unlockedCard: {
    padding: 16,
    marginBottom: 24,
    backgroundColor: '#F0F9FF',
    borderWidth: 1,
    borderColor: newTheme.colors.success,
  },
  unlockedHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  unlockedInfo: {
    marginLeft: 12,
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: newTheme.colors.text,
    marginBottom: 16,
  },
  fertilizerCard: {
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  stageImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: newTheme.colors.surfaceVariant,
  },
  stageInfo: {
    flex: 1,
  },
  stageName: {
    color: newTheme.colors.text,
    marginBottom: 4,
  },
  nutrientInfo: {
    color: newTheme.colors.text,
    marginBottom: 8,
  },
  instructions: {
    lineHeight: 18,
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF3CD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: newTheme.colors.warning,
  },
  warningText: {
    marginLeft: 8,
    flex: 1,
    color: '#856404',
    lineHeight: 18,
  },
  viewProductsButton: {
    backgroundColor: newTheme.colors.success,
  },
  disclaimerContainer: {
    marginTop: 24,
    marginBottom: 32,
  },
  disclaimer: {
    textAlign: 'center',
    lineHeight: 18,
  },
});