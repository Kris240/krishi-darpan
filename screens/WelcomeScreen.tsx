import React, { useState } from 'react';
import { Image, SafeAreaView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

export default function WelcomeScreen({ navigation }: { navigation: any }) {
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
    { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://via.placeholder.com/120x120/10B981/FFFFFF?text=🌾' }} // external placeholder, not backend
          style={styles.profileImage}
        />
        <ModernText variant="h1" style={styles.welcomeTitle}>
          KrishiSahayak
        </ModernText>
        <ModernText variant="h4" color="secondary" style={styles.tagline}>
          Smart Agriculture Solutions
        </ModernText>
        <ModernText variant="body" color="secondary" style={styles.subtitle}>
          Empowering farmers with AI-powered recommendations, real-time weather alerts, and market insights
        </ModernText>
      </View>

      <View style={styles.languageSection}>
        <ModernText variant="h4" style={styles.languageTitle}>
          Select Language
        </ModernText>
        <View style={styles.languageOptions}>
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[
                styles.languageButton,
                selectedLanguage === lang.code && styles.languageButtonActive
              ]}
              onPress={() => setSelectedLanguage(lang.code)}
            >
              <ModernText style={styles.languageFlag}>{lang.flag}</ModernText>
              <ModernText 
                variant="body" 
                style={selectedLanguage === lang.code ? styles.languageTextActive : styles.languageText}
              >
                {lang.name}
              </ModernText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <ModernButton
          title="Get Started"
          variant="primary"
          size="lg"
          onPress={() => navigation.navigate('Register')}
          style={styles.getStartedButton}
        />
        
        <TouchableOpacity style={styles.skipButton}>
          <ModernText variant="body" color="secondary">
            Continue as guest
          </ModernText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
    paddingHorizontal: newTheme.spacing[6],
  },
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: newTheme.spacing[8],
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: newTheme.spacing[6],
    backgroundColor: newTheme.colors.primary,
  },
  welcomeTitle: {
    color: newTheme.colors.text,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  tagline: {
    textAlign: 'center',
    marginTop: newTheme.spacing[2],
    fontWeight: '600',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: newTheme.spacing[4],
    lineHeight: 24,
  },
  languageSection: {
    marginBottom: newTheme.spacing[8],
  },
  languageTitle: {
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[4],
    textAlign: 'center',
  },
  languageOptions: {
    gap: newTheme.spacing[3],
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surface,
    borderRadius: newTheme.borderRadius.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  languageButtonActive: {
    borderColor: newTheme.colors.primary,
    backgroundColor: newTheme.colors.primary + '10',
  },
  languageFlag: {
    fontSize: 24,
    marginRight: newTheme.spacing[3],
  },
  languageText: {
    flex: 1,
    color: newTheme.colors.text,
  },
  languageTextActive: {
    color: newTheme.colors.primary,
    fontWeight: '600',
  },
  footer: {
    paddingBottom: newTheme.spacing[8],
    gap: newTheme.spacing[4],
  },
  getStartedButton: {
    width: '100%',
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: newTheme.spacing[3],
  },
});