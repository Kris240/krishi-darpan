import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge, Button, Card } from '../../components';
import { theme } from '@/constants/theme';

interface PhotoDiagnosisResultScreenProps {
  navigation: any;
}

export const PhotoDiagnosisResultScreen: React.FC<PhotoDiagnosisResultScreenProps> = ({ navigation }) => {
  const diagnosisResult = {
    pest: 'Whitefly',
    confidence: 92,
    severity: 'Medium',
    description: 'Whiteflies are small, winged insects that feed on plant sap. They can cause yellowing of leaves, stunted growth, and can transmit plant viruses.',
    treatment: {
      pesticide: 'Imidacloprid 17.8% SL',
      dosage: '0.5 ml per liter of water',
      frequency: 'Spray twice with 10-day interval',
      precautions: [
        'Spray during early morning or evening hours',
        'Avoid spraying during flowering to protect bees',
        'Wear protective clothing and mask',
        'Do not harvest within 7 days of spraying',
      ],
    },
    alternatives: [
      'Thiamethoxam 25% WG - 0.2g per liter',
      'Acetamiprid 20% SP - 0.2g per liter',
      'Neem oil spray - organic option',
    ],
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'low':
        return theme.colors.success;
      case 'medium':
        return '#FF9800';
      case 'high':
        return '#F44336';
      default:
        return theme.colors.mediumGray;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.title}>Diagnosis Result</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share-outline" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Image Preview */}
        <Card style={styles.imageCard}>
          <View style={styles.imagePlaceholder}>
            <Ionicons name="camera" size={48} color={theme.colors.mediumGray} />
            <Text style={styles.imagePlaceholderText}>Photo captured</Text>
          </View>
        </Card>

        {/* Diagnosis Result */}
        <Card style={styles.resultCard}>
          <View style={styles.resultHeader}>
            <View style={styles.pestInfo}>
              <Text style={styles.pestName}>{diagnosisResult.pest}</Text>
              <Text style={styles.confidence}>{diagnosisResult.confidence}% confidence</Text>
            </View>
            <Badge 
              text={diagnosisResult.severity} 
              style={{ backgroundColor: getSeverityColor(diagnosisResult.severity) + '20' }}
              textStyle={{ color: getSeverityColor(diagnosisResult.severity) }}
            />
          </View>
          
          <Text style={styles.description}>{diagnosisResult.description}</Text>
        </Card>

        {/* Treatment Recommendation */}
        <Card style={styles.treatmentCard}>
          <Text style={styles.sectionTitle}>Recommended Treatment</Text>
          
          <View style={styles.treatmentInfo}>
            <View style={styles.treatmentItem}>
              <Text style={styles.treatmentLabel}>Pesticide:</Text>
              <Text style={styles.treatmentValue}>{diagnosisResult.treatment.pesticide}</Text>
            </View>
            
            <View style={styles.treatmentItem}>
              <Text style={styles.treatmentLabel}>Dosage:</Text>
              <Text style={styles.treatmentValue}>{diagnosisResult.treatment.dosage}</Text>
            </View>
            
            <View style={styles.treatmentItem}>
              <Text style={styles.treatmentLabel}>Frequency:</Text>
              <Text style={styles.treatmentValue}>{diagnosisResult.treatment.frequency}</Text>
            </View>
          </View>

          <View style={styles.precautionsContainer}>
            <Text style={styles.precautionsTitle}>Important Precautions:</Text>
            {diagnosisResult.treatment.precautions.map((precaution, index) => (
              <View key={index} style={styles.precautionItem}>
                <View style={styles.bulletPoint} />
                <Text style={styles.precautionText}>{precaution}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Alternative Treatments */}
        <Card style={styles.alternativesCard}>
          <Text style={styles.sectionTitle}>Alternative Treatments</Text>
          {diagnosisResult.alternatives.map((alternative, index) => (
            <View key={index} style={styles.alternativeItem}>
              <Ionicons name="medical-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.alternativeText}>{alternative}</Text>
            </View>
          ))}
        </Card>

        {/* Application Guide */}
        <Card style={styles.guideCard}>
          <View style={styles.guideHeader}>
            <Ionicons name="book-outline" size={24} color={theme.colors.primary} />
            <Text style={styles.guideTitle}>Application Guide</Text>
          </View>
          
          <View style={styles.guideSteps}>
            <View style={styles.guideStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepText}>Mix pesticide in clean water as per dosage</Text>
            </View>
            
            <View style={styles.guideStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepText}>Spray during early morning (6-8 AM) or evening (6-8 PM)</Text>
            </View>
            
            <View style={styles.guideStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepText}>Ensure uniform coverage of leaves, especially undersides</Text>
            </View>
            
            <View style={styles.guideStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>4</Text>
              </View>
              <Text style={styles.stepText}>Monitor for 7-10 days and repeat if necessary</Text>
            </View>
          </View>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            title="Alternative"
            variant="outline"
            size="large"
            onPress={() => {}}
            style={styles.actionButton}
          />
          <Button
            title="Done"
            variant="primary"
            size="large"
            onPress={() => navigation.goBack()}
            style={styles.actionButton}
          />
        </View>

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
  shareButton: {
    padding: theme.spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  imageCard: {
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: theme.colors.lightGray,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderText: {
    ...theme.typography.body,
    color: theme.colors.mediumGray,
    marginTop: theme.spacing.md,
  },
  resultCard: {
    marginBottom: theme.spacing.lg,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.lg,
  },
  pestInfo: {
    flex: 1,
  },
  pestName: {
    ...theme.typography.section,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.xs,
  },
  confidence: {
    ...theme.typography.body,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
  },
  treatmentCard: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.lg,
  },
  treatmentInfo: {
    marginBottom: theme.spacing.xl,
  },
  treatmentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  treatmentLabel: {
    ...theme.typography.bodyMedium,
    color: theme.colors.mediumGray,
    width: 80,
  },
  treatmentValue: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    flex: 1,
  },
  precautionsContainer: {
    backgroundColor: theme.colors.warningBg,
    padding: theme.spacing.lg,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.warningBorder,
  },
  precautionsTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.warningText,
    marginBottom: theme.spacing.md,
    fontWeight: '600',
  },
  precautionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.warningText,
    marginTop: theme.spacing.sm,
    marginRight: theme.spacing.md,
  },
  precautionText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    flex: 1,
    lineHeight: 20,
  },
  alternativesCard: {
    marginBottom: theme.spacing.lg,
  },
  alternativeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  alternativeText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  guideCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.accentBg,
  },
  guideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  guideTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.primary,
    marginLeft: theme.spacing.md,
  },
  guideSteps: {
    gap: theme.spacing.lg,
  },
  guideStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  stepNumberText: {
    ...theme.typography.body,
    color: theme.colors.white,
    fontWeight: '700',
  },
  stepText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    flex: 1,
    lineHeight: 22,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  actionButton: {
    flex: 1,
  },
  bottomSpace: {
    height: theme.spacing.xl,
  },
});
