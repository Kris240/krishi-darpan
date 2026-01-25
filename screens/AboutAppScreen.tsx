/**
 * About App Screen
 * Information about AgriTech app and team
 */

import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientView } from '../components/GradientView';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import UnifiedHeader from '../components/UnifiedHeader';
import { lightTheme as newTheme } from '../constants/newTheme';
import { useLanguage } from '../src/context/LanguageContext';
import { t } from '../src/utils/translations';

interface AboutAppScreenProps {
  navigation: any;
}

export default function AboutAppScreen({ navigation }: AboutAppScreenProps) {
  const { language } = useLanguage();

  const features = [
    {
      icon: 'sunny-outline',
      title: t('about', 'featureWeatherTitle', language),
      description: t('about', 'featureWeatherDesc', language),
    },
    {
      icon: 'chatbubble-ellipses-outline',
      title: t('about', 'featureAITitle', language),
      description: t('about', 'featureAIDesc', language),
    },
    {
      icon: 'camera-outline',
      title: t('about', 'featureDiagnosisTitle', language),
      description: t('about', 'featureDiagnosisDesc', language),
    },
    {
      icon: 'analytics-outline',
      title: t('about', 'featureMarketTitle', language),
      description: t('about', 'featureMarketDesc', language),
    },
    {
      icon: 'leaf-outline',
      title: t('about', 'featureManagementTitle', language),
      description: t('about', 'featureManagementDesc', language),
    },
    {
      icon: 'bulb-outline',
      title: t('about', 'featureAdvisoryTitle', language),
      description: t('about', 'featureAdvisoryDesc', language),
    },
  ];

  const teamMembers = [
    {
      name: t('about', 'teamName', language),
      role: t('about', 'teamRole', language),
      description: t('about', 'teamText', language),
    },
  ];

  const openURL = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert(t('common', 'error', language), t('about', 'urlError', language));
    }
  };

  const shareApp = () => {
    Alert.alert(
      t('about', 'shareTitle', language),
      t('about', 'shareMessage', language),
      [
        { text: t('common', 'cancel', language), style: 'cancel' },
        { text: t('common', 'share', language), onPress: () => {
          // In a real app, you would implement sharing functionality
          Alert.alert(t('common', 'comingSoon', language), t('about', 'shareComingSoon', language));
        }},
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <UnifiedHeader 
        title={t('about', 'aboutApp', language)} 
        showBack={true}
        navigation={navigation}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* App Hero Section */}
        <GradientView
          colors={[newTheme.colors.primary, newTheme.colors.primaryDark]}
          style={styles.heroSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.logoContainer}>
            <Ionicons name="leaf" size={64} color={newTheme.colors.white} />
          </View>
          <ModernText variant="h1" style={styles.appName}>
            {t('about', 'aboutApp', language)}
          </ModernText>
          <ModernText variant="body" style={styles.appTagline}>
            {t('about', 'appDescription', language)}
          </ModernText>
          <View style={styles.versionContainer}>
            <ModernText variant="caption" style={styles.versionText}>
              {t('about', 'version', language)} 1.0.0
            </ModernText>
          </View>
        </GradientView>

        {/* Mission Statement */}
        <ModernCard style={styles.missionCard}>
          <ModernText variant="h3" weight="bold" style={styles.missionTitle}>
            {t('about', 'missionTitle', language)}
          </ModernText>
          <ModernText variant="body" style={styles.missionText}>
            {t('about', 'missionText', language)}
          </ModernText>
        </ModernCard>

        {/* Features Grid */}
        <View style={styles.featuresSection}>
          <ModernText variant="h3" weight="bold" style={styles.sectionTitle}>
            {t('about', 'featuresTitle', language)}
          </ModernText>
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <ModernCard key={index} style={styles.featureCard}>
                <View style={styles.featureIcon}>
                  <Ionicons
                    name={feature.icon as any}
                    size={32}
                    color={newTheme.colors.primary}
                  />
                </View>
                <ModernText variant="body" weight="bold" style={styles.featureTitle}>
                  {feature.title}
                </ModernText>
                <ModernText variant="caption" style={styles.featureDescription}>
                  {feature.description}
                </ModernText>
              </ModernCard>
            ))}
          </View>
        </View>

        {/* Statistics */}
        <ModernCard style={styles.statsCard}>
          <ModernText variant="h3" weight="bold" style={styles.statsTitle}>
            {t('about', 'impactTitle', language)}
          </ModernText>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <ModernText variant="h2" weight="bold" style={styles.statNumber}>
                1000+
              </ModernText>
              <ModernText variant="caption" style={styles.statLabel}>
                {t('about', 'impactFarmers', language)}
              </ModernText>
            </View>
            <View style={styles.statItem}>
              <ModernText variant="h2" weight="bold" style={styles.statNumber}>
                50K+
              </ModernText>
              <ModernText variant="caption" style={styles.statLabel}>
                {t('about', 'impactCrops', language)}
              </ModernText>
            </View>
            <View style={styles.statItem}>
              <ModernText variant="h2" weight="bold" style={styles.statNumber}>
                99%
              </ModernText>
              <ModernText variant="caption" style={styles.statLabel}>
                {t('about', 'impactAccuracy', language)}
              </ModernText>
            </View>
          </View>
        </ModernCard>

        {/* Team Section */}
        <View style={styles.teamSection}>
          <ModernText variant="h3" weight="bold" style={styles.sectionTitle}>
            {t('about', 'ourTeam', language)}
          </ModernText>
          {teamMembers.map((member, index) => (
            <ModernCard key={index} style={styles.teamCard}>
              <View style={styles.teamMemberInfo}>
                <View style={styles.teamAvatar}>
                  <Ionicons name="people" size={32} color={newTheme.colors.primary} />
                </View>
                <View style={styles.teamDetails}>
                  <ModernText variant="body" weight="bold" style={styles.teamName}>
                    {member.name}
                  </ModernText>
                  <ModernText variant="caption" style={styles.teamRole}>
                    {member.role}
                  </ModernText>
                  <ModernText variant="body" style={styles.teamDescription}>
                    {member.description}
                  </ModernText>
                </View>
              </View>
            </ModernCard>
          ))}
        </View>

        {/* Contact & Support */}
        <ModernCard style={styles.contactCard}>
          <ModernText variant="h3" weight="bold" style={styles.contactTitle}>
            {t('about', 'getInTouch', language)}
          </ModernText>
          <ModernText variant="body" style={styles.contactDescription}>
            {t('about', 'contactDescription', language)}
          </ModernText>
          
          <View style={styles.contactButtons}>
            <ModernButton
              title={t('about', 'sendFeedback', language)}
              onPress={() => {
                Alert.alert(t('common', 'comingSoon', language), t('about', 'feedbackComingSoon', language));
              }}
              style={styles.contactButton}
              variant="outline"
            />
            <ModernButton
              title={t('about', 'shareApp', language)}
              onPress={shareApp}
              style={styles.contactButton}
              variant="primary"
            />
          </View>

          <View style={styles.socialLinks}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => openURL('mailto:support@agritech.com')}
            >
              <Ionicons name="mail" size={24} color={newTheme.colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => openURL('https://agritech.com')}
            >
              <Ionicons name="globe" size={24} color={newTheme.colors.primary} />
            </TouchableOpacity>
          </View>
        </ModernCard>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: newTheme.colors.white,
    marginBottom: 8,
  },
  appTagline: {
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 16,
  },
  versionContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  versionText: {
    color: newTheme.colors.white,
    fontWeight: '600',
  },
  missionCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 24,
  },
  missionTitle: {
    color: newTheme.colors.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  missionText: {
    color: newTheme.colors.textMuted,
    lineHeight: 24,
    textAlign: 'center',
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    color: newTheme.colors.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  featureIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: newTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  featureTitle: {
    color: newTheme.colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  featureDescription: {
    color: newTheme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
  statsCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 24,
  },
  statsTitle: {
    color: newTheme.colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: newTheme.colors.primary,
    marginBottom: 8,
  },
  statLabel: {
    color: newTheme.colors.textMuted,
    textAlign: 'center',
  },
  teamSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  teamCard: {
    padding: 20,
    marginBottom: 16,
  },
  teamMemberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teamAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: newTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  teamDetails: {
    flex: 1,
  },
  teamName: {
    color: newTheme.colors.text,
    marginBottom: 4,
  },
  teamRole: {
    color: newTheme.colors.primary,
    marginBottom: 8,
  },
  teamDescription: {
    color: newTheme.colors.textMuted,
    lineHeight: 20,
  },
  contactCard: {
    marginHorizontal: 20,
    padding: 24,
  },
  contactTitle: {
    color: newTheme.colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  contactDescription: {
    color: newTheme.colors.textMuted,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  contactButton: {
    flex: 1,
  },
  socialLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  socialButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: newTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSpace: {
    height: 40,
  },
});