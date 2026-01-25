/**
 * Help & Support Screen
 * Comprehensive help section with FAQs and support options
 */

import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import UnifiedHeader from '../components/UnifiedHeader';
import { lightTheme as newTheme } from '../constants/newTheme';
import { useLanguage } from '../src/context/LanguageContext';
import { t } from '../src/utils/translations';

interface HelpSupportScreenProps {
  navigation: any;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function HelpSupportScreen({ navigation }: HelpSupportScreenProps) {
  const { language } = useLanguage();
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const faqs: FAQ[] = [
    {
      id: '1',
      question: t('help', 'faq1q', language),
      answer: t('help', 'faq1a', language),
      category: t('help', 'catFields', language),
    },
    {
      id: '2',
      question: t('help', 'faq2q', language),
      answer: t('help', 'faq2a', language),
      category: t('help', 'catWeather', language),
    },
    {
      id: '3',
      question: t('help', 'faq3q', language),
      answer: t('help', 'faq3a', language),
      category: t('help', 'catAI', language),
    },
    {
      id: '4',
      question: t('help', 'faq4q', language),
      answer: t('help', 'faq4a', language),
      category: t('help', 'catMarket', language),
    },
    {
      id: '5',
      question: t('help', 'faq5q', language),
      answer: t('help', 'faq5a', language),
      category: t('help', 'catPrivacy', language),
    },
    {
      id: '6',
      question: t('help', 'faq6q', language),
      answer: t('help', 'faq6a', language),
      category: t('help', 'catAccount', language),
    },
    {
      id: '7',
      question: t('help', 'faq7q', language),
      answer: t('help', 'faq7a', language),
      category: t('help', 'catTechnical', language),
    },
    {
      id: '8',
      question: t('help', 'faq8q', language),
      answer: t('help', 'faq8a', language),
      category: t('help', 'catTechnical', language),
    },
  ];

  const supportOptions = [
    {
      title: t('help', 'emailSupport', language),
      description: t('help', 'emailSupportDesc', language),
      icon: 'mail-outline',
      action: () => Linking.openURL('mailto:support@agritech.com'),
    },
    {
      title: t('help', 'phoneSupport', language),
      description: t('help', 'phoneSupportDesc', language),
      icon: 'call-outline',
      action: () => Linking.openURL('tel:+15551234567'),
    },
    {
      title: t('help', 'liveChat', language),
      description: t('help', 'liveChatDesc', language),
      icon: 'chatbubble-outline',
      action: () => Alert.alert(t('common', 'comingSoon', language), t('help', 'liveChatComingSoon', language)),
    },
    {
      title: t('help', 'videoTutorials', language),
      description: t('help', 'videoTutorialsDesc', language),
      icon: 'play-circle-outline',
      action: () => Alert.alert(t('common', 'comingSoon', language), t('help', 'videoTutorialsComingSoon', language)),
    },
  ];

  const categories = [
    t('help', 'catAll', language),
    t('help', 'catFields', language),
    t('help', 'catWeather', language),
    t('help', 'catAI', language),
    t('help', 'catMarket', language),
    t('help', 'catPrivacy', language),
    t('help', 'catAccount', language),
    t('help', 'catTechnical', language),
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredFAQs = selectedCategory === "All"
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  const toggleFAQ = (faqId: string) => {
    setExpandedFAQ(expandedFAQ === faqId ? null : faqId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <UnifiedHeader 
        title={t('help', 'helpSupport', language)}
        showBack={true}
        navigation={navigation}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Quick Support Options */}
        <View style={styles.section}>
          <ModernText variant="h3" weight="bold" style={styles.sectionTitle}>
            {t('help', 'quickHelp', language)}
          </ModernText>
          <View style={styles.supportGrid}>
            {supportOptions.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.supportOption}
                onPress={option.action}
                activeOpacity={0.7}
              >
                <ModernCard style={styles.supportCard}>
                  <View style={styles.supportIcon}>
                    <Ionicons
                      name={option.icon as any}
                      size={24}
                      color={newTheme.colors.primary}
                    />
                  </View>
                  <ModernText variant="body" weight="bold" style={styles.supportTitle}>
                    {option.title}
                  </ModernText>
                  <ModernText variant="caption" style={styles.supportDescription}>
                    {option.description}
                  </ModernText>
                </ModernCard>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <ModernText variant="h3" weight="bold" style={styles.sectionTitle}>
            {t('help', 'faq', language)}
          </ModernText>

          {/* Category Filter */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
            contentContainerStyle={styles.categoryContainer}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  selectedCategory === category && styles.activeCategoryChip,
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <ModernText
                  variant="caption"
                  weight="medium"
                  style={StyleSheet.flatten([
                    styles.categoryText,
                    selectedCategory === category && styles.activeCategoryText,
                  ])}
                >
                  {category}
                </ModernText>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* FAQ List */}
          <View style={styles.faqList}>
            {filteredFAQs.map((faq) => (
              <ModernCard key={faq.id} style={styles.faqCard}>
                <TouchableOpacity
                  style={styles.faqHeader}
                  onPress={() => toggleFAQ(faq.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.faqQuestion}>
                    <ModernText variant="body" weight="medium" style={styles.questionText}>
                      {faq.question}
                    </ModernText>
                    <View style={styles.categoryBadge}>
                      <ModernText variant="caption" style={styles.categoryBadgeText}>
                        {faq.category}
                      </ModernText>
                    </View>
                  </View>
                  <Ionicons
                    name={expandedFAQ === faq.id ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={newTheme.colors.textMuted}
                  />
                </TouchableOpacity>
                
                {expandedFAQ === faq.id && (
                  <View style={styles.faqAnswer}>
                    <ModernText variant="body" style={styles.answerText}>
                      {faq.answer}
                    </ModernText>
                  </View>
                )}
              </ModernCard>
            ))}
          </View>
        </View>

        {/* Contact Form */}
        <ModernCard style={styles.contactCard}>
          <View style={styles.contactHeader}>
            <Ionicons
              name="help-circle"
              size={32}
              color={newTheme.colors.primary}
            />
            <View style={styles.contactHeaderText}>
              <ModernText variant="h4" weight="bold" style={styles.contactTitle}>
                {t('help', 'stillNeedHelp', language)}
              </ModernText>
              <ModernText variant="body" style={styles.contactSubtitle}>
                {t('help', 'cantFind', language)}
              </ModernText>
            </View>
          </View>
          
          <ModernButton
            title={t('help', 'contactSupport', language)}
            onPress={() => {
              Alert.alert(t('common', 'comingSoon', language), t('help', 'feedbackComingSoon', language));
            }}
            style={styles.contactButton}
          />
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: newTheme.colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  supportGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  supportOption: {
    width: '48%',
    marginBottom: 16,
  },
  supportCard: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
    flex: 1,
  },
  supportIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: newTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  supportTitle: {
    color: newTheme.colors.text,
    textAlign: 'center',
    marginBottom: 6,
    fontSize: 14,
    flexShrink: 1,
  },
  supportDescription: {
    color: newTheme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
    fontSize: 12,
    flexWrap: 'wrap',
    flexShrink: 1,
    paddingHorizontal: 4,
  },
  categoryScroll: {
    marginBottom: 20,
  },
  categoryContainer: {
    paddingRight: 20,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: 20,
    marginRight: 12,
  },
  activeCategoryChip: {
    backgroundColor: newTheme.colors.primary,
  },
  categoryText: {
    color: newTheme.colors.textMuted,
  },
  activeCategoryText: {
    color: newTheme.colors.white,
  },
  faqList: {
    gap: 12,
  },
  faqCard: {
    padding: 0,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 20,
  },
  faqQuestion: {
    flex: 1,
    marginRight: 12,
  },
  questionText: {
    color: newTheme.colors.text,
    lineHeight: 22,
    marginBottom: 8,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: newTheme.colors.surfaceVariant,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryBadgeText: {
    color: newTheme.colors.textMuted,
    fontSize: 10,
  },
  faqAnswer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border,
  },
  answerText: {
    color: newTheme.colors.textMuted,
    lineHeight: 22,
    marginTop: 16,
  },
  contactCard: {
    padding: 24,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  contactHeaderText: {
    flex: 1,
    marginLeft: 16,
  },
  contactTitle: {
    color: newTheme.colors.text,
    marginBottom: 4,
  },
  contactSubtitle: {
    color: newTheme.colors.textMuted,
    lineHeight: 20,
  },
  contactButton: {
    marginTop: 8,
  },
  bottomSpace: {
    height: 40,
  },
});