/**
 * NEW AGRICULTURAL APP DESIGN SYSTEM
 * Modern, fresh, world-class design for farming professionals
 */

// Fresh Color Palette for Modern Agriculture App
const freshColors = {
  // Primary Greens - Fresh & Modern
  emerald: '#10B981',
  emeraldDark: '#059669',
  emeraldLight: '#34D399',
  sage: '#84CC16',
  forest: '#166534',
  
  // Background & Surfaces
  white: '#FFFFFF',
  pearl: '#FEFEFE', 
  cloud: '#F8FAFC',
  mist: '#F1F5F9',
  smoke: '#E2E8F0',
  
  // Text & Content
  midnight: '#0F172A',
  charcoal: '#1E293B',
  slate: '#475569',
  gray: '#64748B',
  silver: '#94A3B8',
  
  // Accent Colors
  sky: '#0EA5E9',
  sunset: '#F59E0B',
  coral: '#EF4444',
  violet: '#8B5CF6',
  
  // Status Colors
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',
  
  // Specialty Colors
  soil: '#8B4513',
  harvest: '#F97316',
  seed: '#65A30D',
  water: '#06B6D4',
};

// Typography Scale
const typography = {
  // Font Families
  primary: 'Inter',
  secondary: 'SF Pro Display',
  mono: 'SF Mono',
  
  // Font Sizes
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  '6xl': 60,
  
  // Font Weights
  thin: '100' as '100',
  light: '300' as '300',
  normal: '400' as '400',
  medium: '500' as '500',
  semibold: '600' as '600',
  bold: '700' as '700',
  extrabold: '800' as '800',
  black: '900' as '900',
  
  // Line Heights
  lineHeight: {
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
};

// Spacing System
const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
  32: 128,
  40: 160,
  48: 192,
  56: 224,
  64: 256,
};

// Border Radius
const borderRadius = {
  none: 0,
  sm: 4,
  base: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
};

// Shadows
const shadows = {
  sm: {
    shadowColor: freshColors.midnight,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  base: {
    shadowColor: freshColors.midnight,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: freshColors.midnight,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: freshColors.midnight,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  xl: {
    shadowColor: freshColors.midnight,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },
};

// Light Theme
export const lightTheme = {
  colors: {
    // Primary Colors
    primary: freshColors.emerald,
    primaryDark: freshColors.emeraldDark,
    primaryLight: freshColors.emeraldLight,
    secondary: freshColors.sage,
    accent: freshColors.sky,
    
    // Background Colors
    background: freshColors.white,
    surface: freshColors.white,
    surfaceVariant: freshColors.cloud,
    surfaceSecondary: freshColors.mist,
    
    // Text Colors
    text: freshColors.midnight,
    textSecondary: freshColors.charcoal,
    textTertiary: freshColors.slate,
    textMuted: freshColors.gray,
    textDisabled: freshColors.silver,
    onPrimary: freshColors.white,
    
    // Border & Divider
    border: freshColors.smoke,
    borderLight: freshColors.mist,
    divider: freshColors.smoke,
    
    // Status Colors
    success: freshColors.success,
    warning: freshColors.warning,
    danger: freshColors.danger,
    info: freshColors.info,
    
    // Card Colors
    card: freshColors.white,
    cardElevated: freshColors.pearl,
    
    // Interactive Colors
    hover: freshColors.mist,
    pressed: freshColors.smoke,
    selected: freshColors.emerald + '10',
    
    // Specialty Colors
    soil: freshColors.soil,
    harvest: freshColors.harvest,
    seed: freshColors.seed,
    water: freshColors.water,
    
    // Legacy support (will be removed)
    white: freshColors.white,
    black: freshColors.midnight,
  },
  
  typography,
  spacing,
  borderRadius,
  shadows,
};

// Dark Theme
export const darkTheme = {
  colors: {
    // Primary Colors (adjusted for dark mode)
    primary: freshColors.emeraldLight,
    primaryDark: freshColors.emerald,
    primaryLight: '#6EE7B7',
    secondary: '#A3E635',
    accent: '#38BDF8',
    
    // Background Colors
    background: '#0A0F0A',
    surface: '#111916',
    surfaceVariant: '#1A2119',
    surfaceSecondary: '#223328',
    
    // Text Colors
    text: '#F1F5F9',
    textSecondary: '#E2E8F0',
    textTertiary: '#CBD5E1',
    textMuted: '#94A3B8',
    textDisabled: '#64748B',
    onPrimary: freshColors.midnight,
    
    // Border & Divider
    border: '#334155',
    borderLight: '#475569',
    divider: '#334155',
    
    // Status Colors
    success: '#16A34A',
    warning: '#EAB308',
    danger: '#DC2626',
    info: '#2563EB',
    
    // Card Colors
    card: '#1A2119',
    cardElevated: '#223328',
    
    // Interactive Colors
    hover: '#334155',
    pressed: '#475569',
    selected: freshColors.emeraldLight + '20',
    
    // Specialty Colors
    soil: '#A0522D',
    harvest: '#FB923C',
    seed: '#84CC16',
    water: '#22D3EE',
    
    // Legacy support
    white: '#F1F5F9',
    black: '#0A0F0A',
  },
  
  typography,
  spacing,
  borderRadius,
  shadows: {
    ...shadows,
    // Darker shadows for dark mode
    sm: { ...shadows.sm, shadowColor: '#000000', shadowOpacity: 0.25 },
    base: { ...shadows.base, shadowColor: '#000000', shadowOpacity: 0.35 },
    md: { ...shadows.md, shadowColor: '#000000', shadowOpacity: 0.45 },
    lg: { ...shadows.lg, shadowColor: '#000000', shadowOpacity: 0.55 },
    xl: { ...shadows.xl, shadowColor: '#000000', shadowOpacity: 0.65 },
  },
};

// Animation & Transition
export const animations = {
  fast: 150,
  normal: 250,
  slow: 350,
  
  easing: {
    linear: 'linear',
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

// Component Variants
export const variants = {
  button: {
    primary: {
      backgroundColor: lightTheme.colors.primary,
      color: lightTheme.colors.onPrimary,
    },
    secondary: {
      backgroundColor: lightTheme.colors.surfaceVariant,
      color: lightTheme.colors.text,
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: lightTheme.colors.border,
      color: lightTheme.colors.text,
    },
    ghost: {
      backgroundColor: 'transparent',
      color: lightTheme.colors.text,
    },
  },
  
  card: {
    default: {
      backgroundColor: lightTheme.colors.card,
      ...shadows.base,
    },
    elevated: {
      backgroundColor: lightTheme.colors.cardElevated,
      ...shadows.md,
    },
    outlined: {
      backgroundColor: lightTheme.colors.card,
      borderColor: lightTheme.colors.border,
      borderWidth: 1,
    },
  },
};

export default lightTheme;