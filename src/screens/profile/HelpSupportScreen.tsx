import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    Linking,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { Button, Card } from '../../components';
import { theme } from '@/constants/theme';

interface HelpSupportScreenProps {
  navigation: any;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const HelpSupportScreen: React.FC<HelpSupportScreenProps> = ({ navigation }) => {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'How do I add a new field?',
      answer: 'Go to the Fields tab and tap the "+" button. Enter your field details including name, location, crop type, and area. The field will be saved and monitored automatically.'
    },
    {
      id: '2',
      question: 'How accurate are the weather forecasts?',
      answer: 'Our weather data comes from reliable meteorological services and is updated every 6 hours. Forecasts are typically accurate for 3-5 days ahead, with decreasing accuracy for longer periods.'
    },
    {
      id: '3',
      question: 'What do the spray window recommendations mean?',
      answer: 'Spray windows indicate optimal times for pesticide application based on weather conditions like wind speed, humidity, and temperature. Green means excellent conditions, yellow means caution, and red means avoid spraying.'
    },
    {
      id: '4',
      question: 'How do I unlock fertilizer recommendations?',
      answer: 'Fertilizer recommendations require Soil Health Card (SHC) data. You can unlock this feature by uploading your SHC report or conducting a soil test through our partner labs.'
    },
    {
      id: '5',
      question: 'Are market prices updated in real-time?',
      answer: 'Market prices are updated multiple times daily from official commodity exchanges and local mandis. Prices may vary slightly from actual market conditions due to local factors.'
    }
  ];

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const handleEmailSupport = async () => {
    const email = 'mailto:support@agri.app?subject=Help%20Request&body=Please%20describe%20your%20issue%20here...';
    try {
      const supported = await Linking.canOpenURL(email);
      if (supported) {
        await Linking.openURL(email);
      } else {
        Alert.alert('Error', 'Email app not available');
      }
    } catch (error) {
      console.error('Failed to open email:', error);
      Alert.alert('Error', 'Failed to open email app');
    }
  };

  const handleFeedback = async () => {
    const email = 'mailto:feedback@agri.app?subject=App%20Feedback&body=We%20would%20love%20to%20hear%20your%20thoughts...';
    try {
      const supported = await Linking.canOpenURL(email);
      if (supported) {
        await Linking.openURL(email);
      } else {
        Alert.alert('Error', 'Email app not available');
      }
    } catch (error) {
      console.error('Failed to open email:', error);
      Alert.alert('Error', 'Failed to open email app');
    }
  };

  const handlePhoneSupport = async () => {
    const phone = 'tel:+911800123456';
    try {
      const supported = await Linking.canOpenURL(phone);
      if (supported) {
        await Linking.openURL(phone);
      } else {
        Alert.alert('Error', 'Phone app not available');
      }
    } catch (error) {
      console.error('Failed to open phone:', error);
      Alert.alert('Error', 'Failed to open phone app');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.title}>Help & Support</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.quickHelpCard}>
          <Text style={styles.sectionTitle}>Quick Help</Text>
          <Text style={styles.sectionDescription}>
            Get instant help with common questions or contact our support team
          </Text>
        </Card>

        <Card style={styles.faqCard}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          
          {faqs.map((faq) => (
            <View key={faq.id} style={styles.faqItem}>
              <TouchableOpacity
                style={styles.faqQuestion}
                onPress={() => toggleFAQ(faq.id)}
              >
                <Text style={styles.faqQuestionText}>{faq.question}</Text>
                <Ionicons
                  name={expandedFAQ === faq.id ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={theme.colors.mediumGray}
                />
              </TouchableOpacity>
              
              {expandedFAQ === faq.id && (
                <View style={styles.faqAnswer}>
                  <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                </View>
              )}
            </View>
          ))}
        </Card>

        <Card style={styles.contactCard}>
          <Text style={styles.sectionTitle}>Contact Support</Text>
          
          <TouchableOpacity style={styles.contactOption} onPress={handleEmailSupport}>
            <View style={styles.contactIconContainer}>
              <Ionicons name="mail" size={24} color={theme.colors.primary} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Email Support</Text>
              <Text style={styles.contactDescription}>support@agri.app</Text>
              <Text style={styles.contactTime}>Response within 24 hours</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.mediumGray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactOption} onPress={handlePhoneSupport}>
            <View style={styles.contactIconContainer}>
              <Ionicons name="call" size={24} color={theme.colors.primary} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Phone Support</Text>
              <Text style={styles.contactDescription}>1800-123-456</Text>
              <Text style={styles.contactTime}>Mon-Fri, 9 AM - 6 PM</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.mediumGray} />
          </TouchableOpacity>

          <View style={styles.contactOption}>
            <View style={styles.contactIconContainer}>
              <Ionicons name="chatbubble" size={24} color={theme.colors.primary} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Live Chat</Text>
              <Text style={styles.contactDescription}>Chat with our AI assistant</Text>
              <Text style={styles.contactTime}>Available 24/7</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Chat')}>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.mediumGray} />
            </TouchableOpacity>
          </View>
        </Card>

        <Card style={styles.feedbackCard}>
          <Text style={styles.sectionTitle}>Send Feedback</Text>
          <Text style={styles.sectionDescription}>
            Help us improve Agri by sharing your thoughts and suggestions
          </Text>
          
          <Button
            title="Send Feedback"
            onPress={handleFeedback}
            variant="outline"
            size="large"
            style={styles.feedbackButton}
          />
        </Card>

        <Card style={styles.resourcesCard}>
          <Text style={styles.sectionTitle}>Additional Resources</Text>
          
          <View style={styles.resourceItem}>
            <Ionicons name="document-text" size={24} color={theme.colors.primary} />
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>User Guide</Text>
              <Text style={styles.resourceDescription}>
                Complete guide on using all app features
              </Text>
            </View>
          </View>

          <View style={styles.resourceItem}>
            <Ionicons name="school" size={24} color={theme.colors.primary} />
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>Video Tutorials</Text>
              <Text style={styles.resourceDescription}>
                Step-by-step video guides and tips
              </Text>
            </View>
          </View>

          <View style={styles.resourceItem}>
            <Ionicons name="people" size={24} color={theme.colors.primary} />
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>Community Forum</Text>
              <Text style={styles.resourceDescription}>
                Connect with other farmers and experts
              </Text>
            </View>
          </View>
        </Card>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Still need help? Our support team is here to assist you!
          </Text>
        </View>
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
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  quickHelpCard: {
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.sm,
  },
  sectionDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    textAlign: 'center',
    lineHeight: 22,
  },
  faqCard: {
    marginBottom: theme.spacing.lg,
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.lg,
  },
  faqQuestionText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    flex: 1,
    fontWeight: '600',
  },
  faqAnswer: {
    paddingBottom: theme.spacing.lg,
    paddingRight: theme.spacing.xl,
  },
  faqAnswerText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
  },
  contactCard: {
    marginBottom: theme.spacing.lg,
  },
  contactOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  contactIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.accentBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  contactDescription: {
    ...theme.typography.body,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  contactTime: {
    ...theme.typography.small,
    color: theme.colors.mediumGray,
  },
  feedbackCard: {
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
  },
  feedbackButton: {
    width: '100%',
    marginTop: theme.spacing.lg,
  },
  resourcesCard: {
    marginBottom: theme.spacing.lg,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  resourceContent: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  resourceTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  resourceDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  footerText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    textAlign: 'center',
    lineHeight: 22,
  },
});
