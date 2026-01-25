import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components';
import { theme } from '@/constants/theme';

interface WelcomeScreenProps {
  navigation: any;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation.navigate('Login');
  };

  const handleRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to</Text>
          <Text style={styles.appName}>Agri</Text>
          <Text style={styles.subtitle}>
            Your smart farming companion for better crop management and higher yields
          </Text>
        </View>

        <View style={styles.features}>
          <View style={styles.feature}>
            <Text style={styles.featureTitle}>🌱 Field Monitoring</Text>
            <Text style={styles.featureText}>
              Track your crops with satellite imagery and NDVI analysis
            </Text>
          </View>
          
          <View style={styles.feature}>
            <Text style={styles.featureTitle}>🌤️ Weather Insights</Text>
            <Text style={styles.featureText}>
              Get accurate forecasts and spray window recommendations
            </Text>
          </View>
          
          <View style={styles.feature}>
            <Text style={styles.featureTitle}>💡 Smart Recommendations</Text>
            <Text style={styles.featureText}>
              Receive personalized advice for fertilizers and pest management
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Button
            title="Get Started"
            onPress={handleGetStarted}
            size="large"
            style={styles.getStartedButton}
          />
          <Button
            title="Register"
            onPress={handleRegister}
            variant="outline"
            size="large"
            style={styles.registerButton}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.appBg,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    justifyContent: 'space-between',
  },
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: theme.spacing.xxxl,
  },
  title: {
    ...theme.typography.section,
    color: theme.colors.bodyText,
    marginBottom: theme.spacing.xs,
  },
  appName: {
    ...theme.typography.title,
    color: theme.colors.primary,
    marginBottom: theme.spacing.lg,
    textAlign: 'center',
  },
  subtitle: {
    ...theme.typography.body,
    textAlign: 'center',
    color: theme.colors.bodyText,
    lineHeight: 24,
    paddingHorizontal: theme.spacing.lg,
  },
  features: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxxl,
  },
  feature: {
    marginBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.md,
  },
  featureTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.sm,
  },
  featureText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
  },
  footer: {
    paddingBottom: theme.spacing.xl,
  },
  getStartedButton: {
    width: '100%',
    marginBottom: theme.spacing.md,
  },
  registerButton: {
    width: '100%',
  },
});
