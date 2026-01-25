import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import React, { useState } from 'react';
import { Alert, Platform, SafeAreaView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { useAppStore } from '../src/store/useAppStore';

export default function LoginScreen({ navigation }: { navigation: any }) {
  // Request microphone permission
  const requestMicrophonePermission = async () => {
    let permission;
    if (Platform.OS === 'ios') {
      permission = PERMISSIONS.IOS.MICROPHONE;
    } else {
      permission = PERMISSIONS.ANDROID.RECORD_AUDIO;
    }
    const result = await check(permission);
    if (result !== RESULTS.GRANTED) {
      const req = await request(permission);
      if (req !== RESULTS.GRANTED) {
        Alert.alert('Microphone permission is required for voice commands.');
      }
    }
  };
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const { setUser, updateUser } = useAppStore();

  const handleLogin = async () => {
    if (mobileNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid mobile number');
      return;
    }
    if (!userName.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }
    
    // First, request location permission
    Alert.alert(
      'Location Permission',
      'This app needs location access to provide weather updates and location-based features. Would you like to grant permission?',
      [
        {
          text: 'Not Now',
          style: 'cancel',
          onPress: async () => {
            // Store user without location
            const user = {
              name: userName.trim(),
              phone: mobileNumber,
              email: userEmail.trim() || undefined,
              hasSHC: false,
            };
            console.log('📝 Login: Saving user data:', user);
            setUser(user);
            // Request microphone permission after location dialog
            await requestMicrophonePermission();
            // Navigate to main app without location
            navigation.replace('MainApp');
          }
        },
        {
          text: 'Allow',
          onPress: async () => {
            try {
              let { status } = await Location.requestForegroundPermissionsAsync();
              if (status === 'granted') {
                // Get the actual location coordinates
                const loc = await Location.getCurrentPositionAsync({});
                // Store user with location in global store
                const user = {
                  name: userName.trim(),
                  phone: mobileNumber,
                  email: userEmail.trim() || undefined,
                  location: {
                    lat: loc.coords.latitude,
                    lon: loc.coords.longitude,
                  },
                  hasSHC: false,
                };
                console.log('📝 Login: Saving user data with location:', user);
                setUser(user);
                Alert.alert('Success', 'Location permission granted! Weather data will be available.');
              } else {
                // Store user without location
                const user = {
                  name: userName.trim(),
                  phone: mobileNumber,
                  email: userEmail.trim() || undefined,
                  hasSHC: false,
                };
                console.log('📝 Login: Saving user data without location:', user);
                setUser(user);
                Alert.alert('Permission Denied', 'You can enable location access later in app settings.');
              }
            } catch (e) {
              Alert.alert('Error', 'Failed to request location permission.');
              // Store user without location in case of error
              const user = {
                name: userName.trim(),
                phone: mobileNumber,
                email: userEmail.trim() || undefined,
                hasSHC: false,
              };
              console.log('📝 Login: Saving user data (error case):', user);
              setUser(user);
            }
            // Request microphone permission after location dialog
            await requestMicrophonePermission();
            // Navigate to main app
            navigation.replace('MainApp');
          }
        }
      ]
    );
  };

  const handleCreateAccount = () => {
    navigation.navigate('Register');
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
      </TouchableOpacity>

      <View style={styles.header}>
        <ModernText variant="h1" style={styles.title}>
          Welcome Back
        </ModernText>
        <ModernText variant="body" color="secondary" style={styles.subtitle}>
          Sign up to your account
        </ModernText>
      </View>

      <ModernCard style={styles.loginCard}>
        <View style={styles.inputContainer}>
          <ModernText variant="body" style={styles.inputLabel}>
            Full Name *
          </ModernText>
          <TextInput
            style={styles.textInput}
            placeholder="Enter your full name"
            placeholderTextColor={newTheme.colors.textMuted}
            value={userName}
            onChangeText={setUserName}
            autoCapitalize="words"
          />
        </View>

        <View style={styles.inputContainer}>
          <ModernText variant="body" style={styles.inputLabel}>
            Email (Optional)
          </ModernText>
          <TextInput
            style={styles.textInput}
            placeholder="Enter your email address"
            placeholderTextColor={newTheme.colors.textMuted}
            value={userEmail}
            onChangeText={setUserEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <ModernText variant="body" style={styles.inputLabel}>
            Mobile Number *
          </ModernText>
          <View style={styles.phoneInputContainer}>
            <View style={styles.countryCode}>
              <ModernText variant="body">+91</ModernText>
            </View>
            <TextInput
              style={styles.phoneInput}
              placeholder="Enter mobile number"
              placeholderTextColor={newTheme.colors.textMuted}
              value={mobileNumber}
              onChangeText={setMobileNumber}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>
        </View>

        <View style={styles.inputContainer}>
          <ModernText variant="body" style={styles.inputLabel}>
            Password (Optional)
          </ModernText>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter password"
              placeholderTextColor={newTheme.colors.textMuted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              style={styles.passwordToggle}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={20}
                color={newTheme.colors.textMuted}
              />
            </TouchableOpacity>
          </View>
        </View>

        <ModernButton
          title="Quick Login"
          variant="primary"
          size="lg"
          onPress={handleLogin}
          style={styles.loginButton}
        />

        <ModernButton
          title="Create Account"
          variant="outline"
          size="lg"
          onPress={handleCreateAccount}
          style={styles.createButton}
        />

        <TouchableOpacity style={styles.forgotPassword}>
          <ModernText variant="body" color="secondary">
            Forgot Password?
          </ModernText>
        </TouchableOpacity>
      </ModernCard>

      <View style={styles.footer}>
        <ModernText variant="caption" color="secondary" style={styles.footerText}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </ModernText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
    paddingHorizontal: newTheme.spacing[6],
    justifyContent: 'center',
  },
  backButton: {
    marginTop: newTheme.spacing[4],
    marginBottom: newTheme.spacing[6],
    alignSelf: 'flex-start',
  },
  header: {
    marginBottom: newTheme.spacing[8],
  },
  title: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
    marginBottom: newTheme.spacing[2],
  },
  subtitle: {
    lineHeight: 20,
  },
  loginCard: {
    padding: newTheme.spacing[6],
    marginBottom: newTheme.spacing[6],
  },
  inputContainer: {
    marginBottom: newTheme.spacing[5],
  },
  inputLabel: {
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[2],
    fontWeight: '500',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: newTheme.colors.border,
    borderRadius: newTheme.borderRadius.md,
    overflow: 'hidden',
  },
  countryCode: {
    backgroundColor: newTheme.colors.surfaceVariant,
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[4],
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: newTheme.colors.border,
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[4],
    fontSize: 16,
    color: newTheme.colors.text,
    backgroundColor: newTheme.colors.surface,
  },
  textInput: {
    borderWidth: 1,
    borderColor: newTheme.colors.border,
    borderRadius: newTheme.borderRadius.md,
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[4],
    fontSize: 16,
    color: newTheme.colors.text,
    backgroundColor: newTheme.colors.surface,
  },
  passwordContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: newTheme.colors.border,
    borderRadius: newTheme.borderRadius.md,
    backgroundColor: newTheme.colors.surface,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[4],
    fontSize: 16,
    color: newTheme.colors.text,
  },
  passwordToggle: {
    paddingHorizontal: newTheme.spacing[4],
    justifyContent: 'center',
  },
  loginButton: {
    marginTop: newTheme.spacing[4],
    marginBottom: newTheme.spacing[4],
  },
  createButton: {
    marginBottom: newTheme.spacing[4],
  },
  forgotPassword: {
    alignItems: 'center',
    paddingVertical: newTheme.spacing[3],
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: newTheme.spacing[6],
  },
  footerText: {
    textAlign: 'center',
    lineHeight: 18,
  },
});