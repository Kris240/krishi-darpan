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

export default function RegisterScreen({ navigation }: { navigation: any }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = () => {
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    // Simulate registration success and go directly to home
    Alert.alert(
      'Registration Successful! 🎉',
      'Welcome to Krishi-Darpan! You can add your Soil Health Card later for personalized recommendations.',
      [
        {
          text: 'Continue',
          onPress: () => navigation?.navigate('MainApp')
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <ModernText variant="h1" style={styles.title}>
                Krishi-Darpan
              </ModernText>
              <TouchableOpacity style={styles.languageButton}>
                <Ionicons name="globe-outline" size={24} color={newTheme.colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <ModernText variant="h2" style={styles.formTitle}>
              Create Account
            </ModernText>

            {/* Full Name Input */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder="Full Name"
                placeholderTextColor={newTheme.colors.textMuted}
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            </View>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder="Email"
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
                placeholder="Password"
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
                placeholder="Confirm Password"
                placeholderTextColor={newTheme.colors.textMuted}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={true}
              />
            </View>

            {/* Register Button */}
            <ModernButton
              title="Register"
              variant="primary"
              onPress={handleRegister}
              style={styles.registerButton}
            />

            {/* Sign In Link */}
            <View style={styles.signInContainer}>
              <ModernText variant="body" style={styles.signInText}>
                Already have an account?{' '}
              </ModernText>
              <TouchableOpacity onPress={() => navigation?.navigate('Login')}>
                <ModernText variant="body" style={styles.signInLink}>
                  Sign In
                </ModernText>
              </TouchableOpacity>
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
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: newTheme.spacing[6],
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
  languageButton: {
    padding: newTheme.spacing[2],
  },
  form: {
    flex: 1,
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