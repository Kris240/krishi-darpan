import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

export default function SHCInfoScreen({ navigation }: { navigation: any }) {
  const benefits = [
    {
      icon: 'checkmark-circle',
      title: 'Precise Fertilizer Recommendations',
      description: 'Get exact NPK ratios based on your soil analysis'
    },
    {
      icon: 'trending-up',
      title: 'Improved Crop Yield',
      description: 'Optimize nutrient application for maximum productivity'
    },
    {
      icon: 'leaf',
      title: 'Soil Health Monitoring',
      description: 'Track soil parameters and improvement over time'
    },
    {
      icon: 'water',
      title: 'Irrigation Optimization',
      description: 'Get water management suggestions based on soil moisture'
    },
    {
      icon: 'shield-checkmark',
      title: 'Crop Protection',
      description: 'Disease and pest management based on soil conditions'
    }
  ];

  const whatIsSHC = [
    'Soil Health Card is a government initiative providing detailed soil analysis',
    'Contains information about 12 soil parameters including pH, organic carbon, NPK levels',
    'Includes crop-wise fertilizer recommendations for your specific field',
    'Valid for 3 years and updated periodically by soil testing laboratories',
    'Helps farmers make informed decisions about crop nutrition'
  ];

  const howToGet = [
    'Visit your nearest Soil Testing Laboratory',
    'Contact local Agricultural Extension Officer',
    'Apply online through state agriculture portal',
    'Collect soil samples as per guidelines',
    'Get your SHC within 15-30 days'
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        
        <ModernText variant="h2" style={styles.title}>
          Soil Health Card
        </ModernText>
        
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ModernCard style={styles.heroCard}>
          <View style={styles.heroContent}>
            <View style={styles.heroIcon}>
              <Ionicons name="document-text" size={48} color={newTheme.colors.primary} />
            </View>
            <ModernText variant="h3" style={styles.heroTitle}>
              Unlock Your Farm's Full Potential
            </ModernText>
            <ModernText variant="body" color="secondary" style={styles.heroDescription}>
              Upload your Soil Health Card to get precise, science-based recommendations 
              tailored specifically for your soil conditions.
            </ModernText>
          </View>
        </ModernCard>

        <ModernCard style={styles.benefitsCard}>
          <ModernText variant="h3" style={styles.sectionTitle}>
            Benefits of Using SHC
          </ModernText>
          
          <View style={styles.benefitsList}>
            {benefits.map((benefit, index) => (
              <View key={index} style={styles.benefitItem}>
                <View style={styles.benefitIcon}>
                  <Ionicons 
                    name={benefit.icon as any} 
                    size={24} 
                    color={newTheme.colors.primary} 
                  />
                </View>
                <View style={styles.benefitContent}>
                  <ModernText variant="h4" style={styles.benefitTitle}>
                    {benefit.title}
                  </ModernText>
                  <ModernText variant="body" color="secondary">
                    {benefit.description}
                  </ModernText>
                </View>
              </View>
            ))}
          </View>
        </ModernCard>

        <ModernCard style={styles.infoCard}>
          <ModernText variant="h3" style={styles.sectionTitle}>
            What is Soil Health Card?
          </ModernText>
          
          <View style={styles.infoList}>
            {whatIsSHC.map((info, index) => (
              <View key={index} style={styles.infoItem}>
                <View style={styles.infoBullet} />
                <ModernText variant="body" style={styles.infoText}>
                  {info}
                </ModernText>
              </View>
            ))}
          </View>
        </ModernCard>

        <ModernCard style={styles.howToCard}>
          <ModernText variant="h3" style={styles.sectionTitle}>
            How to Get Your SHC?
          </ModernText>
          
          <View style={styles.stepsList}>
            {howToGet.map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <View style={styles.stepNumber}>
                  <ModernText variant="body" style={styles.stepNumberText}>
                    {index + 1}
                  </ModernText>
                </View>
                <ModernText variant="body" style={styles.stepText}>
                  {step}
                </ModernText>
              </View>
            ))}
          </View>
        </ModernCard>

        <View style={styles.actionButtons}>
          <ModernButton
            title="Upload My SHC"
            variant="primary"
            size="lg"
            icon="cloud-upload"
            onPress={() => navigation.navigate('SHCUpload')}
            style={styles.uploadButton}
          />
          
          <ModernButton
            title="Learn More"
            variant="outline"
            size="lg"
            icon="information-circle"
            onPress={() => {}}
            style={styles.learnButton}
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
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: newTheme.spacing[6],
    gap: newTheme.spacing[5],
  },
  heroCard: {
    padding: newTheme.spacing[8],
    alignItems: 'center',
  },
  heroContent: {
    alignItems: 'center',
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: newTheme.colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: newTheme.spacing[4],
  },
  heroTitle: {
    color: newTheme.colors.text,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: newTheme.spacing[3],
  },
  heroDescription: {
    textAlign: 'center',
    lineHeight: 22,
  },
  benefitsCard: {
    padding: newTheme.spacing[6],
  },
  sectionTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[5],
  },
  benefitsList: {
    gap: newTheme.spacing[5],
  },
  benefitItem: {
    flexDirection: 'row',
    gap: newTheme.spacing[4],
  },
  benefitIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: newTheme.colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[1],
  },
  infoCard: {
    padding: newTheme.spacing[6],
  },
  infoList: {
    gap: newTheme.spacing[4],
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: newTheme.spacing[3],
  },
  infoBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: newTheme.colors.primary,
    marginTop: 8,
  },
  infoText: {
    flex: 1,
    color: newTheme.colors.text,
    lineHeight: 22,
  },
  howToCard: {
    padding: newTheme.spacing[6],
  },
  stepsList: {
    gap: newTheme.spacing[4],
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: newTheme.spacing[4],
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: newTheme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    color: newTheme.colors.surface,
    fontWeight: 'bold',
  },
  stepText: {
    flex: 1,
    color: newTheme.colors.text,
    lineHeight: 22,
    marginTop: 4,
  },
  actionButtons: {
    gap: newTheme.spacing[4],
    marginTop: newTheme.spacing[4],
  },
  uploadButton: {
    width: '100%',
  },
  learnButton: {
    width: '100%',
  },
});