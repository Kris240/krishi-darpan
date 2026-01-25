/**
 * Clean Agriculture App Theme System
 * Professional design matching modern farming apps
 * Supports both light and dark modes
 */

import { Platform } from 'react-native';

// Clean color palette matching the uploaded design
const cleanColors = {
  // Primary greens (clean agriculture style)
  primaryGreen: '#4CAF50',
  primaryGreenDark: '#388E3C',
  primaryGreenLight: '#66BB6A',
  accentGreen: '#2E7D32',
  
  // Clean neutrals
  white: '#FFFFFF',
  lightGray: '#F5F5F5',
  mediumGray: '#E0E0E0',
  darkGray: '#757575',
  textGray: '#424242',
  borderGray: '#E1E1E1',
  
  // Status colors (clean style)
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
  
  // Card and surface colors
  cardWhite: '#FFFFFF',
  cardShadow: 'rgba(0, 0, 0, 0.08)',
  surfaceGray: '#FAFAFA',
  
  // Text colors
  primaryText: '#212121',
  secondaryText: '#757575',
  disabledText: '#BDBDBD',
  whiteText: '#FFFFFF',
};

const lightTheme = {
  colors: {
    // Primary colors
    primary: cleanColors.primaryGreen,
    primaryDark: cleanColors.primaryGreenDark,
    primaryLight: cleanColors.primaryGreenLight,
    secondary: cleanColors.info,
    accent: cleanColors.accentGreen,
    
    // Background colors
    background: cleanColors.white,
    backgroundSecondary: cleanColors.lightGray,
    surface: cleanColors.cardWhite,
    surfaceVariant: cleanColors.surfaceGray,
    surfaceHighlight: cleanColors.lightGray,
    
    // Text colors
    textPrimary: cleanColors.primaryText,
    textSecondary: cleanColors.secondaryText,
    textTertiary: cleanColors.darkGray,
    textDisabled: cleanColors.disabledText,
    textOnPrimary: cleanColors.whiteText,
    
    // Card and component colors
    cardBg: cleanColors.cardWhite,
    cardBorder: cleanColors.borderGray,
    divider: cleanColors.borderGray,
    
    // Status colors
    success: cleanColors.success,
    successBg: '#E8F5E9',
    warning: cleanColors.warning,
    warningBg: '#FFF3E0',
    error: cleanColors.error,
    errorBg: '#FFEBEE',
    info: cleanColors.info,
    infoBg: '#E3F2FD',
    
    // Interactive colors
    border: cleanColors.borderGray,
    borderFocus: cleanColors.primaryGreen,
    overlay: 'rgba(0, 0, 0, 0.4)',
    shadow: cleanColors.cardShadow,
    
    // Legacy support (minimal gradients for clean design)
    gradientStart: cleanColors.primaryGreen,
    gradientEnd: cleanColors.primaryGreenDark,
    backgroundGradientStart: cleanColors.white,
    backgroundGradientEnd: cleanColors.lightGray,
    
    // Legacy support
    darkText: cleanColors.primaryText,
    lightText: cleanColors.whiteText,
    white: cleanColors.white,
    black: cleanColors.primaryText,
    lightGray: cleanColors.lightGray,
    darkGray: cleanColors.darkGray,
    
    // Additional legacy colors for compatibility
    appBg: cleanColors.white,
    accentBg: '#E8F5E9', // Light green background
    bodyText: cleanColors.primaryText,
    mediumGray: cleanColors.darkGray,
    warningText: cleanColors.warning,
    warningBorder: '#FFB74D', // Amber border
    gray: cleanColors.darkGray,
  },
  
  gradients: {
    // Minimal gradients for clean design
    primary: [cleanColors.primaryGreen, cleanColors.primaryGreenDark],
    secondary: [cleanColors.info, '#1976D2'],
    warm: [cleanColors.warning, '#F57C00'],
    earth: [cleanColors.primaryGreen, cleanColors.accentGreen],
    background: [cleanColors.white, cleanColors.surfaceGray],
    card: [cleanColors.cardWhite, cleanColors.cardWhite], // No gradient for clean cards
    success: [cleanColors.success, cleanColors.primaryGreenDark],
    sky: [cleanColors.info, '#1976D2'],
  }
};

const darkTheme = {
  colors: {
    // Primary colors
    primary: cleanColors.primaryGreen,
    primaryDark: cleanColors.primaryGreenDark,
    primaryLight: cleanColors.primaryGreenLight,
    secondary: cleanColors.info,
    accent: cleanColors.accentGreen,
    
    // Background colors
    background: '#121212',
    backgroundSecondary: '#1E1E1E',
    surface: '#1E1E1E',
    surfaceVariant: '#2A2A2A',
    surfaceHighlight: '#333333',
    
    // Text colors
    textPrimary: '#FFFFFF',
    textSecondary: '#B3B3B3',
    textTertiary: '#8A8A8A',
    textDisabled: '#666666',
    textOnPrimary: '#FFFFFF',
    
    // Card and component colors
    cardBg: '#1E1E1E',
    cardBorder: '#333333',
    divider: '#333333',
    
    // Status colors
    success: cleanColors.success,
    successBg: '#1B4332',
    warning: cleanColors.warning,
    warningBg: '#3E2723',
    error: cleanColors.error,
    errorBg: '#3C1518',
    info: cleanColors.info,
    infoBg: '#1E3A8A',
    
    // Interactive colors
    border: '#333333',
    borderFocus: cleanColors.primaryGreen,
    overlay: 'rgba(0, 0, 0, 0.6)',
    shadow: 'rgba(0, 0, 0, 0.3)',
    
    // Legacy support (minimal gradients for clean design)
    gradientStart: cleanColors.primaryGreen,
    gradientEnd: cleanColors.primaryGreenDark,
    backgroundGradientStart: '#121212',
    backgroundGradientEnd: '#1E1E1E',
    
    // Legacy support
    darkText: '#FFFFFF',
    lightText: '#FFFFFF',
    white: '#FFFFFF',
    black: '#121212',
    lightGray: '#333333',
    darkGray: '#B3B3B3',
    
    // Additional legacy colors for compatibility (dark theme)
    appBg: '#121212',
    accentBg: '#1B4332', // Dark green background
    bodyText: '#FFFFFF',
    mediumGray: '#B3B3B3',
    warningText: cleanColors.warning,
    warningBorder: '#FFB74D', // Amber border
    gray: '#B3B3B3',
  },
  
  gradients: {
    // Minimal gradients for clean design
    primary: [cleanColors.primaryGreen, cleanColors.primaryGreenDark],
    secondary: [cleanColors.info, '#1976D2'],
    warm: [cleanColors.warning, '#F57C00'],
    earth: [cleanColors.primaryGreen, cleanColors.accentGreen],
    background: ['#121212', '#1E1E1E'],
    card: ['#1E1E1E', '#1E1E1E'], // No gradient for clean cards
    success: [cleanColors.success, cleanColors.primaryGreenDark],
    sky: [cleanColors.info, '#1976D2'],
  }
};

export const themeConfig = {
  light: lightTheme,
  dark: darkTheme,
};

// Common properties shared between themes
const commonTheme = {
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    xxxxl: 40,
  },
  
  radii: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    round: 50,
  },
  
  typography: {
    // Clean, modern typography matching the uploaded design
    h1: {
      fontSize: 28,
      fontWeight: '700' as const,
      lineHeight: 34,
      letterSpacing: -0.3,
    },
    h2: {
      fontSize: 24,
      fontWeight: '600' as const,
      lineHeight: 30,
      letterSpacing: -0.2,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 26,
    },
    h4: {
      fontSize: 18,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
    h5: {
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 22,
    },
    h6: {
      fontSize: 14,
      fontWeight: '600' as const,
      lineHeight: 20,
    },
    
    // Body text
    body1: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 24,
    },
    body2: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 20,
    },
    
    // Special text styles
    caption: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 16,
    },
    overline: {
      fontSize: 10,
      fontWeight: '500' as const,
      lineHeight: 16,
      textTransform: 'uppercase' as const,
      letterSpacing: 1.5,
    },
    button: {
      fontSize: 14,
      fontWeight: '600' as const,
      lineHeight: 20,
      textTransform: 'uppercase' as const,
      letterSpacing: 0.5,
    },
    
    // Legacy support
    title: {
      fontSize: 28,
      fontWeight: '700' as const,
      lineHeight: 36,
    },
    section: {
      fontSize: 20,
      fontWeight: '700' as const,
      lineHeight: 26,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 24,
    },
    bodyMedium: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 20,
    },
    small: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 16,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: '700' as const,
      lineHeight: 24,
    },
  },
  
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.15,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 4,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 8,
      },
      shadowOpacity: 0.3,
      shadowRadius: 16,
      elevation: 8,
    },
  },
};

// Create the theme function that accepts isDark parameter
export const createTheme = (isDark: boolean = false) => {
  const selectedTheme = isDark ? themeConfig.dark : themeConfig.light;
  
  return {
    ...commonTheme,
    colors: {
      ...selectedTheme.colors,
    },
    gradients: {
      ...selectedTheme.gradients,
    },
    isDark,
  };
};

// Default theme (dark mode as requested)
export const theme = createTheme(true);

// Theme type
export type Theme = ReturnType<typeof createTheme>;

// Legacy support - keep existing Colors export for backward compatibility
const tintColorLight = '#2ECC71';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
