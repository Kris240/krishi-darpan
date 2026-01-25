import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { ModernButton, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import LanguageSwitcher from '../src/components/LanguageSwitcher';
import { useLanguage } from '../src/context/LanguageContext';
import apiService from '../src/services/apiService';
import { notificationService } from '../src/services/notificationService';
import { t } from '../src/utils/translations';

export default function LoginScreen({ navigation }: { navigation: any }) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { language, setLanguage } = useLanguage();

  const handleLogin = async () => {
    console.log('🔐 Login button pressed!');
    console.log('📱 Mobile:', mobile);
    console.log('🔒 Password length:', password.length);
    
    if (!mobile || !password) {
      console.log('❌ Missing fields');
      Alert.alert(t('common', 'error', language), 'Please fill in all fields');
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      console.log('❌ Invalid mobile number');
      Alert.alert(t('common', 'error', language), 'Please enter a valid 10-digit mobile number');
      return;
    }

    console.log('🚀 Starting login API call...');
    setLoading(true);
    try {
      const response = await apiService.login({
        mobile: mobile,
        password: password
      });

      console.log('📡 Login response:', response);

      if (response.success) {
        // Trigger welcome notification on successful login
        notificationService.scheduleWelcomeNotification(1000);
        
        Alert.alert(
          t('auth', 'loginSuccessful', language),
          t('auth', 'welcomeBack', language),
          [
            {
              text: t('common', 'next', language),
              onPress: () => navigation?.navigate('MainApp')
            }
          ]
        );
      } else {
        Alert.alert(t('auth', 'loginFailed', language), response.message || 'Invalid credentials');
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      Alert.alert(t('common', 'error', language), 'Network error. Please check your internet connection.');
    } finally {
      console.log('✅ Login process completed');
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 60}
      >
        <ScrollView
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <ModernText variant="h1" style={styles.title}>
              Krishi-Darpan
            </ModernText>
            <ModernText variant="body" style={styles.subtitle}>
              {t('home', 'welcome', language)}
            </ModernText>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Mobile Input */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <Ionicons name="call-outline" size={20} color={newTheme.colors.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder={t('auth', 'mobileNumber', language)}
                  placeholderTextColor={newTheme.colors.textMuted}
                  value={mobile}
                  onChangeText={setMobile}
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <Ionicons name="lock-closed-outline" size={20} color={newTheme.colors.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder={t('auth', 'password', language)}
                  placeholderTextColor={newTheme.colors.textMuted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.passwordToggle}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color={newTheme.colors.textMuted}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot Password */}
            <TouchableOpacity style={styles.forgotPassword}>
              <ModernText variant="body" style={styles.forgotText}>
                {t('auth', 'forgotPassword', language)}
              </ModernText>
            </TouchableOpacity>

            {/* Login Button */}
            <ModernButton
              title={loading ? t('common', 'loading', language) : t('auth', 'login', language)}
              variant="primary"
              onPress={handleLogin}
              style={styles.loginButton}
              disabled={loading}
            />

            {/* Register Button */}
            <ModernButton
              title={t('auth', 'noAccount', language)}
              variant="outline"
              onPress={() => navigation.navigate('Register')}
              style={styles.quickLoginButton}
            />

            {/* Language Switch */}
            <View style={styles.languageContainer}>
              <ModernText variant="caption" style={styles.languageLabel}>
                🌐 {t('common', 'language', language) || 'Choose Language'}
              </ModernText>
              <LanguageSwitcher />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.surface,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: newTheme.spacing[12], // increased for more space below notification bar
    paddingBottom: newTheme.spacing[6],
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[2],
  },
  subtitle: {
    fontSize: 16,
    color: newTheme.colors.textMuted,
  },
  form: {
    paddingHorizontal: newTheme.spacing[6],
    paddingTop: newTheme.spacing[6],
  },
  inputContainer: {
    marginBottom: newTheme.spacing[4],
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: newTheme.colors.border,
    borderRadius: newTheme.borderRadius.md,
    backgroundColor: newTheme.colors.background,
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[4],
  },
  inputIcon: {
    marginRight: newTheme.spacing[3],
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: newTheme.colors.text,
  },
  passwordToggle: {
    padding: newTheme.spacing[1],
  },
  forgotPassword: {
    alignItems: 'flex-end',
    marginBottom: newTheme.spacing[6],
  },
  forgotText: {
    color: newTheme.colors.primary,
    fontSize: 14,
  },
  loginButton: {
    backgroundColor: newTheme.colors.primary,
    borderRadius: newTheme.borderRadius.md,
    paddingVertical: newTheme.spacing[4],
    marginBottom: newTheme.spacing[3],
  },
  quickLoginButton: {
    borderColor: newTheme.colors.border,
    borderWidth: 1,
    borderRadius: newTheme.borderRadius.md,
    paddingVertical: newTheme.spacing[4],
    backgroundColor: newTheme.colors.background,
    marginBottom: newTheme.spacing[6],
  },
  languageContainer: {
    alignItems: 'center',
    marginBottom: newTheme.spacing[6],
    paddingTop: newTheme.spacing[4],
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border + '30',
  },
  languageLabel: {
    color: newTheme.colors.textMuted,
    marginBottom: newTheme.spacing[3],
    fontSize: 14,
    fontWeight: '500',
  },
  orText: {
    color: newTheme.colors.textMuted,
    marginBottom: newTheme.spacing[3],
  },
});