import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Image, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { ModernButton, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

const { height, width } = Dimensions.get('window');
const statusBarHeight = StatusBar.currentHeight || 0;
const screenHeight = height - statusBarHeight;

export default function WelcomeScreen({ navigation }: { navigation: any }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={newTheme.colors.background} />
      
      {/* Animated Hero Section */}
      <Animated.View 
        style={[
          styles.heroSection,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Hero Image - Responsive and contained */}
        <View style={styles.imageContainer}>
          <Image 
            source={require('../assets/images/home.png')}
            style={styles.farmerImage}
            resizeMode="contain"
          />
        </View>
      </Animated.View>

      {/* Animated Content Section - 75% of screen */}
      <Animated.View 
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.textSection}>
          <ModernText variant="h1" weight="bold" style={styles.welcomeTitle}>
            Welcome to Krishi-Darpan
          </ModernText>
          
          <ModernText variant="body" color="secondary" style={styles.description}>
            Your trusted companion for smart farming. Access real-time insights, weather updates, and expert advice to maximize your yield.
          </ModernText>
        </View>

        {/* Buttons */}
        <View style={styles.buttonSection}>
          <ModernButton
            title="Log In"
            variant="primary"
            onPress={() => navigation.navigate('Login')}
            style={styles.loginButton}
            fullWidth
          />
          
          <ModernButton
            title="Sign Up"
            variant="outline"
            onPress={() => navigation.navigate('Register')}
            style={styles.signupButton}
            fullWidth
          />

          {/* Terms */}
          <View style={styles.termsContainer}>
            <ModernText variant="caption" color="muted" style={styles.termsText}>
              By continuing, you agree to our{' '}
              <ModernText variant="caption" weight="semibold" style={styles.linkText}>Terms of Service</ModernText>
              {' '}and{' '}
              <ModernText variant="caption" weight="semibold" style={styles.linkText}>Privacy Policy</ModernText>
            </ModernText>
          </View>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  heroSection: {
    height: screenHeight * 0.25, // 25% of screen for hero section
  },
  imageContainer: {
    height: '100%',
    width: '100%',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: newTheme.colors.primaryLight + '10',
  },
  farmerImage: {
    width: '95%',
    height: '95%',
    maxWidth: width * 0.95,
    maxHeight: screenHeight * 0.26,
  },
  content: {
    flex: 1, // Takes remaining 75% of space
    paddingHorizontal: 24,
    paddingVertical: 20,
    justifyContent: 'space-between',
  },
  textSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  welcomeTitle: {
    textAlign: 'center',
    marginBottom: 16,
    color: newTheme.colors.text,
    lineHeight: 40,
  },
  description: {
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  buttonSection: {
    paddingBottom: 20,
  },
  loginButton: {
    marginBottom: 12,
  },
  signupButton: {
    marginBottom: 24,
  },
  termsContainer: {
    alignItems: 'center',
  },
  termsText: {
    textAlign: 'center',
    lineHeight: 18,
  },
  linkText: {
    color: newTheme.colors.primary,
  },
});