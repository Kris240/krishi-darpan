/**
 * Theme Toggle Component
 * Beautiful animated toggle for switching between light and dark modes
 * Designed with agricultural aesthetics in mind
 */

import { useTheme } from '@/src/context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface ThemeToggleProps {
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ 
  size = 'medium', 
  showLabel = false 
}) => {
  const { theme, isDark, toggleTheme } = useTheme();
  const animatedValue = useRef(new Animated.Value(isDark ? 1 : 0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isDark ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isDark]);

  const handlePress = () => {
    // Add press animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    toggleTheme();
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: { width: 50, height: 28 },
          thumb: { width: 22, height: 22 },
          icon: 16,
        };
      case 'large':
        return {
          container: { width: 70, height: 38 },
          thumb: { width: 32, height: 32 },
          icon: 24,
        };
      default:
        return {
          container: { width: 60, height: 32 },
          thumb: { width: 26, height: 26 },
          icon: 20,
        };
    }
  };

  const sizeStyles = getSizeStyles();

  const trackColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.colors.primary, theme.colors.backgroundSecondary],
  });

  const thumbTranslateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, sizeStyles.container.width - sizeStyles.thumb.width - 2],
  });

  const thumbColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.colors.textOnPrimary, theme.colors.primary],
  });

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[
          styles.container,
          sizeStyles.container,
          { transform: [{ scale: scaleAnim }] }
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handlePress}
          style={[
            styles.track,
            sizeStyles.container,
            {
              backgroundColor: trackColor as any,
              borderColor: theme.colors.border,
            }
          ]}
        >
          <Animated.View
            style={[
              styles.thumb,
              sizeStyles.thumb,
              {
                transform: [{ translateX: thumbTranslateX }],
                backgroundColor: thumbColor as any,
                shadowColor: theme.colors.shadow,
              }
            ]}
          >
            <Ionicons
              name={isDark ? 'moon' : 'sunny'}
              size={sizeStyles.icon}
              color={isDark ? '#FFD700' : '#FFA500'}
            />
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
      
      {showLabel && (
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  container: {
    justifyContent: 'center',
  },
  track: {
    borderRadius: 50,
    borderWidth: 1,
    justifyContent: 'center',
    position: 'relative',
  },
  thumb: {
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 3,
  },
  label: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default ThemeToggle;