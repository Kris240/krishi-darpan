import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

export default function PhotoDiagnosisResultScreen({ navigation, route }: { navigation: any, route: any }) {
  const diagnosisData = {
    pestName: 'Whitefly',
    pestNameHindi: 'पत्तियों किसान वीटः पित्ती मेंही',
    severity: 'High',
    severityDescription: 'Infestation is widespread and causing visible leaf yellowing and curling.',
    treatment: {
      generic: 'Acetamiprid 20% SP or Imidacloprid 17.8% SL',
      applicationGuide: 'Mix 40g of Acetamiprid or 60ml of Imidacloprid in 100-125 liters of water per acre. Spray during cooler parts of the day (morning/evening).',
      safetyPrecautions: {
        ppe: 'Wear gloves, mask, and full-sleeved clothing.',
        phi: 'Do not harvest for 7-10 days after spraying.',
        environment: 'Avoid spraying near water bodies. Do not spray during high wind.'
      }
    }
  };

  const Header = () => (
    <View style={styles.header}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={24} color={newTheme.colors.text} />
      </TouchableOpacity>
      
      <ModernText variant="h3" style={styles.headerTitle}>
        Photo Diagnosis Result
      </ModernText>
      
      <View style={styles.headerSpacer} />
    </View>
  );

  const PhotoSection = () => (
    <View style={styles.photoContainer}>
      <Image 
  source={{ uri: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop' }} // external image
        style={styles.photo}
        resizeMode="cover"
      />
    </View>
  );

  const PestIdentificationSection = () => (
    <View style={styles.section}>
      <View style={styles.pestHeader}>
        <Ionicons name="bug" size={24} color={newTheme.colors.success} />
        <View style={styles.pestInfo}>
          <ModernText variant="h4" style={styles.pestTitle}>
            Pest Identified: {diagnosisData.pestName}
          </ModernText>
          <ModernText variant="body" style={styles.pestHindi}>
            {diagnosisData.pestNameHindi}
          </ModernText>
        </View>
      </View>
    </View>
  );

  const SeveritySection = () => (
    <View style={styles.section}>
      <View style={styles.severityContainer}>
        <View style={styles.severityProgress}>
          <View style={styles.severityFill} />
        </View>
        <View style={styles.severityInfo}>
          <View style={styles.severityHeader}>
            <Ionicons name="warning" size={20} color={newTheme.colors.danger} />
            <ModernText variant="h4" style={styles.severityTitle}>
              Severity: {diagnosisData.severity}
            </ModernText>
          </View>
          <ModernText variant="body" style={styles.severityDescription}>
            {diagnosisData.severityDescription}
          </ModernText>
        </View>
      </View>
    </View>
  );

  const TreatmentSection = () => (
    <View style={styles.section}>
      <View style={styles.treatmentHeader}>
        <Ionicons name="medical" size={24} color={newTheme.colors.primary} />
        <ModernText variant="h4" style={styles.treatmentTitle}>
          Treatment Recommendation
        </ModernText>
      </View>

      <View style={styles.treatmentContent}>
        <ModernText variant="h5" style={styles.subTitle}>
          Generic Pesticide
        </ModernText>
        <ModernText variant="body" style={styles.treatmentText}>
          {diagnosisData.treatment.generic}
        </ModernText>

        <ModernText variant="h5" style={[styles.subTitle, { marginTop: 16 }]}>
          Application Guide
        </ModernText>
        <ModernText variant="body" style={styles.treatmentText}>
          {diagnosisData.treatment.applicationGuide}
        </ModernText>
      </View>
    </View>
  );

  const SafetySection = () => (
    <View style={styles.safetySection}>
      <View style={styles.safetyHeader}>
        <Ionicons name="shield-checkmark" size={20} color={newTheme.colors.danger} />
        <ModernText variant="h5" style={styles.safetyTitle}>
          Safety Precautions
        </ModernText>
      </View>

      <View style={styles.safetyContent}>
        <View style={styles.safetyItem}>
          <ModernText variant="body" style={styles.safetyLabel}>• PPE:</ModernText>
          <ModernText variant="body" style={styles.safetyText}>
            {diagnosisData.treatment.safetyPrecautions.ppe}
          </ModernText>
        </View>

        <View style={styles.safetyItem}>
          <ModernText variant="body" style={styles.safetyLabel}>• PHI (Pre-Harvest Interval):</ModernText>
          <ModernText variant="body" style={styles.safetyText}>
            {diagnosisData.treatment.safetyPrecautions.phi}
          </ModernText>
        </View>

        <View style={styles.safetyItem}>
          <ModernText variant="body" style={styles.safetyLabel}>• Environment:</ModernText>
          <ModernText variant="body" style={styles.safetyText}>
            {diagnosisData.treatment.safetyPrecautions.environment}
          </ModernText>
        </View>
      </View>
    </View>
  );

  const ActionButtons = () => (
    <View style={styles.actionButtons}>
      <TouchableOpacity style={styles.alternativeButton}>
        <ModernText variant="body" style={styles.alternativeText}>
          Alternative S...
        </ModernText>
      </TouchableOpacity>
      
      <ModernButton
        title="Done"
        onPress={() => navigation.goBack()}
        style={styles.doneButton}
        variant="primary"
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <PhotoSection />
        <PestIdentificationSection />
        <SeveritySection />
        <TreatmentSection />
        <SafetySection />
        <ActionButtons />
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: newTheme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: newTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '600',
    marginHorizontal: 16,
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  photoContainer: {
    marginTop: 20,
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  section: {
    marginBottom: 24,
  },
  pestHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  pestInfo: {
    flex: 1,
  },
  pestTitle: {
    fontWeight: '600',
    color: newTheme.colors.text,
    marginBottom: 4,
  },
  pestHindi: {
    color: newTheme.colors.textMuted,
    fontStyle: 'italic',
  },
  severityContainer: {
    gap: 16,
  },
  severityProgress: {
    height: 8,
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: 4,
    overflow: 'hidden',
  },
  severityFill: {
    height: '100%',
    width: '80%',
    backgroundColor: newTheme.colors.danger,
    borderRadius: 4,
  },
  severityInfo: {
    gap: 8,
  },
  severityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  severityTitle: {
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  severityDescription: {
    color: newTheme.colors.textMuted,
    lineHeight: 20,
  },
  treatmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  treatmentTitle: {
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  treatmentContent: {
    gap: 8,
  },
  subTitle: {
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  treatmentText: {
    color: newTheme.colors.textMuted,
    lineHeight: 20,
  },
  safetySection: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  safetyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  safetyTitle: {
    fontWeight: '600',
    color: newTheme.colors.danger,
  },
  safetyContent: {
    gap: 8,
  },
  safetyItem: {
    gap: 4,
  },
  safetyLabel: {
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  safetyText: {
    color: newTheme.colors.textMuted,
    lineHeight: 18,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  alternativeButton: {
    flex: 1,
    backgroundColor: newTheme.colors.warning,
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alternativeText: {
    color: newTheme.colors.surface,
    fontWeight: '600',
  },
  doneButton: {
    flex: 1,
    backgroundColor: newTheme.colors.success,
    borderRadius: 25,
    paddingVertical: 14,
  },
});