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
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

export default function RegisterScreen({ navigation }: { navigation: any }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    location: '',
    farmSize: '',
    primaryCrop: '',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = () => {
    if (!formData.fullName || !formData.phoneNumber || !formData.password) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    // Simulate registration success
    Alert.alert(
      'Registration Successful! 🎉',
      'Welcome to KrishiSahayak! Let\'s set up your Soil Health Card.',
      [
        {
          text: 'Continue',
          onPress: () => navigation?.navigate('SHCUpload')
        }
      ]
    );
  };

  const InputField = ({ 
    label, 
    value, 
    onChangeText, 
    placeholder, 
    keyboardType = 'default',
    secureTextEntry = false,
    showPasswordToggle = false,
    showPassword: showPasswordProp,
    onTogglePassword
  }: any) => (
    <View style={styles.inputContainer}>
      <ModernText variant="body" style={styles.inputLabel}>{label}</ModernText>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.textInput}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={newTheme.colors.textMuted}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry && !showPasswordProp}
          autoCapitalize="none"
        />
        {showPasswordToggle && (
          <TouchableOpacity onPress={onTogglePassword} style={styles.passwordToggle}>
            <Ionicons 
              name={showPasswordProp ? "eye-off" : "eye"} 
              size={20} 
              color={newTheme.colors.textMuted} 
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation?.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
            </TouchableOpacity>
            
            <View style={styles.headerTextContainer}>
              <ModernText variant="h2" style={styles.headerTitle}>
                Create Account
              </ModernText>
              <ModernText variant="body" color="secondary" style={styles.headerSubtitle}>
                Join thousands of farmers on their digital journey
              </ModernText>
            </View>
          </View>

          {/* Welcome Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.welcomeIcon}>
              <Ionicons name="person-add" size={48} color={newTheme.colors.primary} />
            </View>
          </View>

          {/* Registration Form */}
          <ModernCard style={styles.formCard}>
            <InputField
              label="Full Name *"
              value={formData.fullName}
              onChangeText={(text: string) => setFormData({...formData, fullName: text})}
              placeholder="Enter your full name"
            />

            <InputField
              label="Phone Number *"
              value={formData.phoneNumber}
              onChangeText={(text: string) => setFormData({...formData, phoneNumber: text})}
              placeholder="Enter your mobile number"
              keyboardType="phone-pad"
            />

            <InputField
              label="Location"
              value={formData.location}
              onChangeText={(text: string) => setFormData({...formData, location: text})}
              placeholder="Village, District, State"
            />

            <InputField
              label="Farm Size"
              value={formData.farmSize}
              onChangeText={(text: string) => setFormData({...formData, farmSize: text})}
              placeholder="e.g., 5 acres"
            />

            <InputField
              label="Primary Crop"
              value={formData.primaryCrop}
              onChangeText={(text: string) => setFormData({...formData, primaryCrop: text})}
              placeholder="e.g., Wheat, Rice, Cotton"
            />

            <InputField
              label="Password *"
              value={formData.password}
              onChangeText={(text: string) => setFormData({...formData, password: text})}
              placeholder="Create a strong password"
              secureTextEntry={true}
              showPasswordToggle={true}
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
            />

            <InputField
              label="Confirm Password *"
              value={formData.confirmPassword}
              onChangeText={(text: string) => setFormData({...formData, confirmPassword: text})}
              placeholder="Confirm your password"
              secureTextEntry={true}
              showPasswordToggle={true}
              showPassword={showConfirmPassword}
              onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
            />

            <ModernButton
              title="Create Account"
              onPress={handleRegister}
              style={styles.registerButton}
            />

            <View style={styles.loginPrompt}>
              <ModernText variant="body" color="secondary">
                Already have an account?{' '}
              </ModernText>
              <TouchableOpacity onPress={() => navigation?.navigate('Login')}>
                <ModernText variant="body" style={styles.loginLink}>
                  Sign In
                </ModernText>
              </TouchableOpacity>
            </View>
          </ModernCard>

          {/* Benefits Section */}
          <ModernCard style={styles.benefitsCard}>
            <ModernText variant="h4" style={styles.benefitsTitle}>
              🌾 Why Join KrishiSahayak?
            </ModernText>
            
            <View style={styles.benefitsList}>
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={20} color={newTheme.colors.success} />
                <ModernText variant="body" style={styles.benefitText}>
                  Personalized crop recommendations
                </ModernText>
              </View>
              
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={20} color={newTheme.colors.success} />
                <ModernText variant="body" style={styles.benefitText}>
                  Real-time weather alerts
                </ModernText>
              </View>
              
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={20} color={newTheme.colors.success} />
                <ModernText variant="body" style={styles.benefitText}>
                  Market price updates
                </ModernText>
              </View>
              
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={20} color={newTheme.colors.success} />
                <ModernText variant="body" style={styles.benefitText}>
                  AI-powered farming assistance
                </ModernText>
              </View>
            </View>
          </ModernCard>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
    justifyContent: 'center',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: newTheme.spacing[8],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[4],
    paddingTop: newTheme.spacing[6],
  },
  backButton: {
    padding: newTheme.spacing[2],
    marginRight: newTheme.spacing[3],
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
    marginBottom: newTheme.spacing[1],
  },
  headerSubtitle: {
    lineHeight: 20,
  },
  iconContainer: {
    alignItems: 'center',
    paddingVertical: newTheme.spacing[6],
  },
  welcomeIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: newTheme.colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: newTheme.spacing[2],
  },
  formCard: {
    margin: newTheme.spacing[6],
    padding: newTheme.spacing[6],
  },
  inputContainer: {
    marginBottom: newTheme.spacing[5],
  },
  inputLabel: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[2],
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: newTheme.colors.border,
    borderRadius: newTheme.borderRadius.md,
    backgroundColor: newTheme.colors.surface,
  },
  textInput: {
    flex: 1,
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[4],
    fontSize: 16,
    color: newTheme.colors.text,
  },
  passwordToggle: {
    padding: newTheme.spacing[4],
  },
  registerButton: {
    marginTop: newTheme.spacing[4],
    marginBottom: newTheme.spacing[4],
  },
  loginPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginLink: {
    color: newTheme.colors.primary,
    fontWeight: '600',
  },
  benefitsCard: {
    margin: newTheme.spacing[6],
    marginTop: 0,
    padding: newTheme.spacing[5],
    backgroundColor: newTheme.colors.primary + '05',
    borderLeftWidth: 4,
    borderLeftColor: newTheme.colors.primary,
  },
  benefitsTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[4],
    textAlign: 'center',
  },
  benefitsList: {
    gap: newTheme.spacing[3],
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[3],
  },
  benefitText: {
    color: newTheme.colors.text,
    flex: 1,
  },
});