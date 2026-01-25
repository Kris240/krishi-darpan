import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card } from '../../components';
import { authenticate } from '../../storage/txtDb';
import { theme } from '@/constants/theme';

interface LoginScreenProps {
  navigation: any;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!mobile.trim()) {
      Alert.alert('Error', 'Please enter your mobile number');
      return;
    }

    setLoading(true);
    try {
      // Try to authenticate with password (if provided) or without
      const trimmedPassword = password.trim();
      const result = await authenticate(
        mobile.trim(), 
        trimmedPassword.length > 0 ? trimmedPassword : undefined
      );
      
      if (result === 'ok') {
        // The auth hook will automatically detect the session change
        // and navigate to the main app
      } else if (result === 'not_found') {
        Alert.alert('Error', 'No account found with this mobile number');
      } else if (result === 'bad_pw') {
        // Check if user provided a password
        if (trimmedPassword.length > 0) {
          Alert.alert('Error', 'Incorrect password');
        } else {
          Alert.alert('Error', 'This account requires a password. Please enter your password.');
        }
      } else {
        Alert.alert('Error', 'Login failed. Please try again.');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async () => {
    if (!mobile.trim()) {
      Alert.alert('Error', 'Please enter your mobile number for quick login');
      return;
    }

    setLoading(true);
    try {
      // Attempt login without password
      const result = await authenticate(mobile.trim());
      
      if (result === 'ok') {
        // The auth hook will automatically detect the session change
        // and navigate to the main app
      } else if (result === 'not_found') {
        Alert.alert('Error', 'No account found with this mobile number');
      } else if (result === 'bad_pw') {
        Alert.alert('Error', 'This account requires a password. Please use the regular Sign In option.');
      } else {
        Alert.alert('Error', 'Quick login failed. Please try again.');
      }
    } catch (error) {
      console.error('Quick login error:', error);
      Alert.alert('Error', 'Quick login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
            </TouchableOpacity>
            <Text style={styles.title}>Sign In</Text>
          </View>

          <Card style={styles.formCard}>
            <Text style={styles.cardTitle}>Welcome Back</Text>
            <Text style={styles.cardSubtitle}>Sign in to your account</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Mobile Number</Text>
              <TextInput
                style={styles.input}
                value={mobile}
                onChangeText={setMobile}
                placeholder="Enter mobile number"
                placeholderTextColor={theme.colors.mediumGray}
                keyboardType="phone-pad"
                returnKeyType="next"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Password (Optional)</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter password (if you set one)"
                placeholderTextColor={theme.colors.mediumGray}
                secureTextEntry
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />
              <Text style={styles.inputHelp}>Leave blank if you registered without a password</Text>
            </View>

            <View style={styles.buttonContainer}>
              <Button
                title={loading ? "Signing In..." : "Sign In"}
                onPress={handleLogin}
                size="large"
                disabled={loading}
                style={styles.loginButton}
              />
              
              <Button
                title={loading ? "Signing In..." : "Quick Login"}
                onPress={handleQuickLogin}
                variant="outline"
                size="large"
                disabled={loading}
                style={styles.quickLoginButton}
              />
            </View>

            <View style={styles.registerPrompt}>
              <Text style={styles.registerPromptText}>Don't have an account? </Text>
              <TouchableOpacity onPress={handleRegister}>
                <Text style={styles.registerLink}>Create Account</Text>
              </TouchableOpacity>
            </View>
          </Card>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.appBg,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
    marginTop: theme.spacing.md,
  },
  backButton: {
    padding: theme.spacing.sm,
    marginRight: theme.spacing.md,
  },
  title: {
    ...theme.typography.section,
    color: theme.colors.darkText,
  },
  formCard: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxxl,
  },
  cardTitle: {
    ...theme.typography.title,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
    color: theme.colors.primary,
  },
  cardSubtitle: {
    ...theme.typography.body,
    textAlign: 'center',
    color: theme.colors.bodyText,
    marginBottom: theme.spacing.xxxl,
  },
  inputContainer: {
    marginBottom: theme.spacing.lg,
  },
  inputLabel: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.sm,
    fontWeight: '600',
  },
  input: {
    ...theme.typography.body,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.white,
    color: theme.colors.darkText,
  },
  inputHelp: {
    ...theme.typography.small,
    color: theme.colors.mediumGray,
    marginTop: theme.spacing.xs,
    fontStyle: 'italic',
  },
  buttonContainer: {
    marginBottom: theme.spacing.lg,
  },
  loginButton: {
    width: '100%',
    marginBottom: theme.spacing.md,
  },
  quickLoginButton: {
    width: '100%',
  },
  registerPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerPromptText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
  },
  registerLink: {
    ...theme.typography.body,
    color: theme.colors.primary,
    fontWeight: '600',
  },
});
