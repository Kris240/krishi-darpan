import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernText } from '../../components/modern/ModernComponents';
import newTheme from '../../constants/newTheme';
import { useLanguage } from '../context/LanguageContext';

/**
 * A reusable language switcher component that can be used across the app
 * Supports switching between English, Hindi, and Punjabi
 */
const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[
          styles.languageButton, 
          language === 'en' && styles.activeLanguage
        ]} 
        onPress={() => setLanguage('en')}
      >
        <ModernText 
          variant="body" 
          style={language === 'en' ? styles.activeLanguageText : styles.languageText}
        >
          English
        </ModernText>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[
          styles.languageButton, 
          language === 'hi' && styles.activeLanguage
        ]} 
        onPress={() => setLanguage('hi')}
      >
        <ModernText 
          variant="body" 
          style={language === 'hi' ? styles.activeLanguageText : styles.languageText}
        >
          हिंदी
        </ModernText>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[
          styles.languageButton, 
          language === 'pa' && styles.activeLanguage
        ]} 
        onPress={() => setLanguage('pa')}
      >
        <ModernText 
          variant="body" 
          style={language === 'pa' ? styles.activeLanguageText : styles.languageText}
        >
          ਪੰਜਾਬੀ
        </ModernText>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[
          styles.languageButton, 
          language === 'ml' && styles.activeLanguage
        ]} 
        onPress={() => setLanguage('ml')}
      >
        <ModernText 
          variant="body" 
          style={language === 'ml' ? styles.activeLanguageText : styles.languageText}
        >
          മലയാളം
        </ModernText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: newTheme.spacing[2],
    backgroundColor: newTheme.colors.background,
    borderRadius: newTheme.borderRadius.lg,
    padding: newTheme.spacing[1],
    borderWidth: 1,
    borderColor: newTheme.colors.border + '40',
  },
  languageButton: {
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[2],
    borderRadius: newTheme.borderRadius.md,
    minWidth: 70,
    alignItems: 'center',
  },
  activeLanguage: {
    backgroundColor: newTheme.colors.primary,
    elevation: 2,
    shadowColor: newTheme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  languageText: {
    color: newTheme.colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  activeLanguageText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default LanguageSwitcher;