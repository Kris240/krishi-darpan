import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { ModernButton, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

export default function LoginScreen({ navigation }: { navigation: any }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Simulate login success
    Alert.alert(
      'Login Successful! 🎉',
      'Welcome back to KrishiSahayak!',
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
        {/* Header */}
        <View style={styles.header}>
          <ModernText variant="h1" style={styles.title}>
            Krishi-Darpan
          </ModernText>
          <ModernText variant="body" style={styles.subtitle}>
            Welcome back, Farmer!
          </ModernText>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Username Input */}
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <Ionicons name="person-outline" size={20} color={newTheme.colors.textMuted} style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                placeholder="Username / Email"
                placeholderTextColor={newTheme.colors.textMuted}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color={newTheme.colors.textMuted} style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                placeholder="Password"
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
              Forgot Password?
            </ModernText>
          </TouchableOpacity>

          {/* Login Button */}
          <ModernButton
            title="Login"
            variant="primary"
            onPress={handleLogin}
            style={styles.loginButton}
          />

          {/* Quick Login */}
          <ModernButton
            title="Quick Login"
            variant="outline"
            onPress={() => Alert.alert('Quick Login', 'Feature coming soon!')}
            style={styles.quickLoginButton}
          />

          {/* Language Switch */}
          <View style={styles.languageContainer}>
            <ModernText variant="body" style={styles.orText}>or</ModernText>
            <View style={styles.languageButtons}>
              <TouchableOpacity style={styles.languageButton}>
                <ModernText variant="body" style={styles.languageText}>ਪੰਜਾਬੀ</ModernText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.languageButton}>
                <ModernText variant="body" style={styles.languageText}>हिंदी</ModernText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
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
    paddingTop: newTheme.spacing[8],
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
    flex: 1,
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
  },
  orText: {
    color: newTheme.colors.textMuted,
    marginBottom: newTheme.spacing[3],
  },
  languageButtons: {
    flexDirection: 'row',
    gap: newTheme.spacing[4],
  },
  languageButton: {
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[2],
  },
  languageText: {
    color: newTheme.colors.primary,
    fontSize: 16,
  },
});