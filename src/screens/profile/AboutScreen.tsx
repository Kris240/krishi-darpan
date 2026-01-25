import { theme } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Linking,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { Card } from '../../components';
import { useLanguage } from '../../context/LanguageContext';
import { t } from '../../utils/translations';

interface AboutScreenProps {
  navigation: any;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ navigation }) => {
  const appVersion = '1.0.0';
  const { language } = useLanguage();

  const handleEmailPress = async () => {
    const email = 'mailto:support@agri.app';
    try {
      const supported = await Linking.canOpenURL(email);
      if (supported) {
        await Linking.openURL(email);
      }
    } catch (error) {
      console.error('Failed to open email:', error);
    }
  };

  const handleWebsitePress = async () => {
  const url = 'https://agri.app'; // external URL, not backend
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      }
    } catch (error) {
      console.error('Failed to open website:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
  <Text style={styles.title}>{t('about', 'aboutTitle', language)}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.appInfoCard}>
          <View style={styles.appIcon}>
            <Ionicons name="leaf" size={60} color={theme.colors.primary} />
          </View>
          <Text style={styles.appName}>Agri</Text>
          <Text style={styles.appVersion}>{t('about', 'version', language)} {appVersion}</Text>
          <Text style={styles.appDescription}>{t('about', 'appDescription', language)}</Text>
        </Card>

        <Card style={styles.featuresCard}>
          <Text style={styles.sectionTitle}>{t('about', 'featuresTitle', language)}</Text>
          
          <View style={styles.feature}>
            <Ionicons name="analytics" size={24} color={theme.colors.primary} />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{t('about', 'featureAnalyticsTitle', language)}</Text>
              <Text style={styles.featureDescription}>{t('about', 'featureAnalyticsDesc', language)}</Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Ionicons name="cloud" size={24} color={theme.colors.primary} />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{t('about', 'featureWeatherTitle', language)}</Text>
              <Text style={styles.featureDescription}>{t('about', 'featureWeatherDesc', language)}</Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Ionicons name="trending-up" size={24} color={theme.colors.primary} />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{t('about', 'featureMarketTitle', language)}</Text>
              <Text style={styles.featureDescription}>{t('about', 'featureMarketDesc', language)}</Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Ionicons name="chatbubble-ellipses" size={24} color={theme.colors.primary} />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>AI Assistant</Text>
              <Text style={styles.featureDescription}>
                Get instant answers to your farming questions with our AI chat
              </Text>
            </View>
          </View>
        </Card>

        <Card style={styles.contactCard}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <TouchableOpacity style={styles.contactItem} onPress={handleEmailPress}>
            <Ionicons name="mail" size={24} color={theme.colors.primary} />
            <View style={styles.contactContent}>
              <Text style={styles.contactLabel}>Email Support</Text>
              <Text style={styles.contactValue}>support@agri.app</Text>
            </View>
            <Ionicons name="open-outline" size={20} color={theme.colors.mediumGray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactItem} onPress={handleWebsitePress}>
            <Ionicons name="globe" size={24} color={theme.colors.primary} />
            <View style={styles.contactContent}>
              <Text style={styles.contactLabel}>Website</Text>
              <Text style={styles.contactValue}>www.agri.app</Text>
            </View>
            <Ionicons name="open-outline" size={20} color={theme.colors.mediumGray} />
          </TouchableOpacity>
        </Card>

        <Card style={styles.creditsCard}>
          <Text style={styles.sectionTitle}>Credits</Text>
          
          <View style={styles.creditSection}>
            <Text style={styles.creditTitle}>Development Team</Text>
            <Text style={styles.creditText}>Built with ❤️ by the Agri development team</Text>
          </View>

          <View style={styles.creditSection}>
            <Text style={styles.creditTitle}>Data Sources</Text>
            <Text style={styles.creditText}>
              Weather data provided by meteorological services{'\n'}
              Market prices from official commodity exchanges{'\n'}
              Satellite imagery from earth observation platforms
            </Text>
          </View>

          <View style={styles.creditSection}>
            <Text style={styles.creditTitle}>Technology</Text>
            <Text style={styles.creditText}>
              Built with React Native and Expo{'\n'}
              Powered by AI and machine learning algorithms{'\n'}
              Real-time data processing and analytics
            </Text>
          </View>
        </Card>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2025 Agri. All rights reserved.
          </Text>
          <Text style={styles.footerText}>
            Made for farmers, by farmers.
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
  appInfoCard: {
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  appIcon: {
    width: 100,
    height: 100,
    borderRadius: 20,
    backgroundColor: theme.colors.accentBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.lg,
  },
  appName: {
    ...theme.typography.title,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  appVersion: {
    ...theme.typography.body,
    color: theme.colors.mediumGray,
    marginBottom: theme.spacing.lg,
  },
  appDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresCard: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.lg,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.lg,
  },
  featureContent: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  featureTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  featureDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 20,
  },
  contactCard: {
    marginBottom: theme.spacing.lg,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  contactContent: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  contactLabel: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  contactValue: {
    ...theme.typography.body,
    color: theme.colors.primary,
  },
  creditsCard: {
    marginBottom: theme.spacing.lg,
  },
  creditSection: {
    marginBottom: theme.spacing.lg,
  },
  creditTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  creditText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  footerText: {
    ...theme.typography.small,
    color: theme.colors.mediumGray,
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
});
