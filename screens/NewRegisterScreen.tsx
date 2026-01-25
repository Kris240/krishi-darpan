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
import { LanguageToggle } from '../src/components';
import { useLanguage } from '../src/context/LanguageContext';
import apiService from '../src/services/apiService';
import { useAppStore } from '../src/store/useAppStore';
import { t } from '../src/utils/translations';

export default function RegisterScreen({ navigation }: { navigation: any }) {
  const setFields = useAppStore((state) => state.setFields);
  const clearAll = useAppStore((state) => state.clearAll);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { language, setLanguage } = useLanguage();

  const handleRegister = async () => {
    console.log('📝 Register button pressed!');
    console.log('👤 Name:', fullName);
    console.log('📱 Mobile:', mobile);
    console.log('📧 Email:', email);
    console.log('🔒 Password length:', password.length);
    
    if (!fullName || !mobile || !password || !confirmPassword) {
      console.log('❌ Missing required fields');
      Alert.alert(t('common', 'error', language), 'Please fill in all required fields');
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      console.log('❌ Invalid mobile number');
      Alert.alert(t('common', 'error', language), 'Please enter a valid 10-digit mobile number');
      return;
    }

    if (password.length < 6) {
      console.log('❌ Password too short');
      Alert.alert(t('common', 'error', language), 'Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      console.log('❌ Passwords do not match');
      Alert.alert(t('common', 'error', language), 'Passwords do not match');
      return;
    }

    console.log('🚀 Starting registration API call...');
    setLoading(true);
    try {
      const response = await apiService.register({
        mobile: mobile,
        name: fullName,
        password: password,
        email: email || undefined,
        farmingExperience: 'beginner'
      });

      console.log('📡 Registration response:', response);

      if (response.success) {
        // Clear all state (including fields) after registration
        if (clearAll) clearAll();
        // Fetch new user's fields and set in store
        try {
          const fieldsResponse = await apiService.getFields();
          if (fieldsResponse.success && Array.isArray(fieldsResponse.data)) {
            setFields(fieldsResponse.data);
          } else {
            setFields([]);
          }
        } catch (e) {
          setFields([]);
        }
        Alert.alert(
          t('auth', 'registerSuccessful', language),
          'Welcome to Krishi-Darpan! You can add your Soil Health Card later for personalized recommendations.',
          [
            {
              text: t('common', 'next', language),
              onPress: () => navigation?.navigate('MainApp')
            }
          ]
        );
      } else {
        Alert.alert(t('auth', 'registerFailed', language), response.message || 'An error occurred during registration');
      }
    } catch (error) {
      console.error('❌ Registration error:', error);
      Alert.alert(t('common', 'error', language), 'Network error. Please check your internet connection.');
    } finally {
      console.log('✅ Registration process completed');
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
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <ModernText variant="h1" style={styles.title}>
                Krishi-Darpan
              </ModernText>
              <View style={styles.languageButtonContainer}>
                <LanguageToggle />
              </View>
            </View>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <ModernText variant="h2" style={styles.formTitle}>
              {t('auth', 'register', language)}
            </ModernText>

            {/* Full Name Input */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder={`${t('auth', 'name', language)} *`}
                placeholderTextColor={newTheme.colors.textMuted}
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            </View>

            {/* Mobile Input */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder={`${t('auth', 'mobileNumber', language)} *`}
                placeholderTextColor={newTheme.colors.textMuted}
                value={mobile}
                onChangeText={setMobile}
                keyboardType="phone-pad"
                maxLength={10}
              />
            </View>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder={`${t('auth', 'email', language)} (${t('common', 'optional', language) || 'optional'})`}
                placeholderTextColor={newTheme.colors.textMuted}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder={t('auth', 'password', language)}
                placeholderTextColor={newTheme.colors.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={true}
              />
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder={t('auth', 'confirmPassword', language)}
                placeholderTextColor={newTheme.colors.textMuted}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={true}
              />
            </View>

            {/* Register Button */}
            <ModernButton
              title={loading ? t('common', 'loading', language) : t('auth', 'register', language)}
              variant="primary"
              onPress={handleRegister}
              style={styles.registerButton}
              disabled={loading}
            />

            {/* Sign In Link */}
            <TouchableOpacity 
              style={styles.signInContainer} 
              onPress={() => navigation?.navigate('Login')}
            >
              <ModernText variant="body" style={styles.signInText}>
                {t('auth', 'hasAccount', language)}
              </ModernText>
            </TouchableOpacity>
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
  scrollView: {},
  header: {
    paddingTop: newTheme.spacing[12], // increased for more space below notification bar
    paddingHorizontal: newTheme.spacing[6],
    paddingBottom: newTheme.spacing[4],
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: newTheme.colors.text,
  },
  languageButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  form: {
    paddingHorizontal: newTheme.spacing[6],
    paddingTop: newTheme.spacing[8],
  },
  formTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: newTheme.colors.text,
    textAlign: 'center',
    marginBottom: newTheme.spacing[8],
  },
  inputContainer: {
    marginBottom: newTheme.spacing[4],
  },
  textInput: {
    borderWidth: 1,
    borderColor: newTheme.colors.border,
    borderRadius: newTheme.borderRadius.md,
    backgroundColor: newTheme.colors.background,
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[4],
    fontSize: 16,
    color: newTheme.colors.text,
  },
  registerButton: {
    backgroundColor: newTheme.colors.primary,
    borderRadius: newTheme.borderRadius.md,
    paddingVertical: newTheme.spacing[4],
    marginTop: newTheme.spacing[6],
    marginBottom: newTheme.spacing[4],
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: newTheme.spacing[8],
  },
  signInText: {
    color: newTheme.colors.textMuted,
    fontSize: 14,
  },
  signInLink: {
    color: newTheme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});