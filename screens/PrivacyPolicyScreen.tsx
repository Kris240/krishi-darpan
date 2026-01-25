/**
 * Privacy Policy Screen
 * Comprehensive privacy policy for AgriTech app
 */

import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import UnifiedHeader from '../components/UnifiedHeader';
import { lightTheme as newTheme } from '../constants/newTheme';
import { useLanguage } from '../src/context/LanguageContext';
import { t } from '../src/utils/translations';

interface PrivacyPolicyScreenProps {
  navigation: any;
}

export default function PrivacyPolicyScreen({ navigation }: PrivacyPolicyScreenProps) {
  const { language } = useLanguage();

  // All policy content is now translated via the translations system
  const policySections = [
    {
      title: t('privacy', 'infoCollectTitle', language),
      content: [
        t('privacy', 'infoCollect1', language),
        t('privacy', 'infoCollect2', language),
        t('privacy', 'infoCollect3', language),
        t('privacy', 'infoCollect4', language),
      ],
    },
    {
      title: t('privacy', 'infoUseTitle', language),
      content: [
        t('privacy', 'infoUse1', language),
        t('privacy', 'infoUse2', language),
        t('privacy', 'infoUse3', language),
        t('privacy', 'infoUse4', language),
        t('privacy', 'infoUse5', language),
      ],
    },
    {
      title: t('privacy', 'infoShareTitle', language),
      content: [
        t('privacy', 'infoShare1', language),
        t('privacy', 'infoShare2', language),
        t('privacy', 'infoShare3', language),
        t('privacy', 'infoShare4', language),
      ],
    },
    {
      title: t('privacy', 'dataSecurityTitle', language),
      content: [
        t('privacy', 'dataSecurity1', language),
        t('privacy', 'dataSecurity2', language),
        t('privacy', 'dataSecurity3', language),
        t('privacy', 'dataSecurity4', language),
      ],
    },
    {
      title: t('privacy', 'yourRightsTitle', language),
      content: [
        t('privacy', 'yourRights1', language),
        t('privacy', 'yourRights2', language),
        t('privacy', 'yourRights3', language),
        t('privacy', 'yourRights4', language),
      ],
    },
    {
      title: t('privacy', 'changesTitle', language),
      content: [
        t('privacy', 'changes1', language),
        t('privacy', 'changes2', language),
        t('privacy', 'changes3', language),
        t('privacy', 'changes4', language),
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <UnifiedHeader 
        title="Privacy Policy" 
        showBack={true}
        navigation={navigation}
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ModernCard style={styles.introCard}>
          <ModernText variant="h4" weight="bold" style={styles.introTitle}>
            Privacy Matters
          </ModernText>
          <ModernText variant="body" style={styles.introText}>
            Your privacy is important to us
          </ModernText>
          <View style={styles.lastUpdatedContainer}>
            <ModernText variant="caption" style={styles.lastUpdated}>
              {t('privacy', 'lastUpdated', language)}: May 15, 2023
            </ModernText>
          </View>
        </ModernCard>

        {/* Policy Sections (translated) */}
        {policySections.map((section, index) => (
          <ModernCard key={index} style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="shield-checkmark"
                  size={20}
                  color={newTheme.colors.primary}
                />
              </View>
              <ModernText variant="h4" weight="bold" style={styles.sectionTitle}>
                {section.title}
              </ModernText>
            </View>
            {section.content.map((paragraph, paragraphIndex) => (
              <View key={paragraphIndex} style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <ModernText variant="body" style={styles.bulletText}>
                  {paragraph}
                </ModernText>
              </View>
            ))}
          </ModernCard>
        ))}

        {/* Contact Information */}
        <ModernCard style={styles.contactCard}>
          <View style={styles.contactHeader}>
            <Ionicons
              name="mail"
              size={24}
              color={newTheme.colors.primary}
            />
            <ModernText variant="h4" weight="bold" style={styles.contactTitle}>
              {t('privacy', 'contactUs', language)}
            </ModernText>
          </View>
          <ModernText variant="body" style={styles.contactText}>
            {t('privacy', 'contactText', language)}
          </ModernText>
          <View style={styles.contactInfo}>
            <ModernText variant="body" style={styles.contactDetail}>
              📧 {t('privacy', 'email', language)}: privacy@agritech.com
            </ModernText>
            <ModernText variant="body" style={styles.contactDetail}>
              📞 {t('privacy', 'phone', language)}: +1 (555) 123-4567
            </ModernText>
            <ModernText variant="body" style={styles.contactDetail}>
              📍 {t('privacy', 'address', language)}: 123 Farm Tech Lane, Agriculture City, AC 12345
            </ModernText>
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
    padding: 20,
  },
  introCard: {
    marginBottom: 20,
    padding: 24,
  },
  introTitle: {
    color: newTheme.colors.text,
    marginBottom: 12,
  },
  introText: {
    color: newTheme.colors.textMuted,
    lineHeight: 24,
    marginBottom: 16,
  },
  lastUpdated: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border,
  },
  lastUpdatedText: {
    color: newTheme.colors.textMuted,
    fontStyle: 'italic',
  },
  sectionCard: {
    marginBottom: 16,
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: newTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sectionTitle: {
    flex: 1,
    color: newTheme.colors.text,
  },
  bulletPoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: newTheme.colors.primary,
    marginTop: 8,
    marginRight: 12,
  },
  bulletText: {
    flex: 1,
    color: newTheme.colors.textMuted,
    lineHeight: 22,
  },
  contactCard: {
    marginTop: 8,
    padding: 24,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactTitle: {
    color: newTheme.colors.text,
    marginLeft: 12,
  },
  contactText: {
    color: newTheme.colors.textMuted,
    lineHeight: 24,
    marginBottom: 16,
  },
  contactInfo: {
    gap: 8,
  },
  contactDetail: {
    color: newTheme.colors.textMuted,
    lineHeight: 24,
  },
  bottomSpace: {
    height: 40,
  },
});