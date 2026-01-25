import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import { lightTheme } from '../../constants/newTheme';
import responsive from '../../src/utils/responsive';

const { fontSize, spacing, borderRadius, iconSize, moderateScale } = responsive;

interface ModernButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export const ModernButton: React.FC<ModernButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
}) => {
  const theme = lightTheme;
  
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: borderRadius.md,
      ...theme.shadows.sm,
    };
    
    // Size variants
    const sizeStyles = {
      sm: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
      md: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
      lg: { paddingHorizontal: spacing.xl, paddingVertical: spacing.md },
    };
    
    // Color variants
    const variantStyles = {
      primary: {
        backgroundColor: theme.colors.primary,
      },
      secondary: {
        backgroundColor: theme.colors.surfaceVariant,
        ...theme.shadows.base,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.colors.border,
      },
      ghost: {
        backgroundColor: 'transparent',
      },
    };
    
    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...(fullWidth && { width: '100%' }),
      ...(disabled && { opacity: 0.6 }),
    };
  };
  
  const getTextStyle = (): TextStyle => {
    const sizeStyles = {
      sm: { fontSize: fontSize.sm },
      md: { fontSize: fontSize.base },
      lg: { fontSize: fontSize.lg },
    };
    
    const variantStyles = {
      primary: { color: theme.colors.onPrimary },
      secondary: { color: theme.colors.text },
      outline: { color: theme.colors.text },
      ghost: { color: theme.colors.text },
    };
    
    return {
      ...sizeStyles[size],
      ...variantStyles[variant],
      fontWeight: theme.typography.medium,
      lineHeight: theme.typography.lineHeight.normal * sizeStyles[size].fontSize,
    };
  };
  
  const buttonIconSize = size === 'sm' ? iconSize.sm : size === 'md' ? iconSize.md : iconSize.lg;
  const iconColor = variant === 'primary' ? theme.colors.onPrimary : theme.colors.text;
  
  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {icon && iconPosition === 'left' && (
        <Ionicons 
          name={icon} 
          size={buttonIconSize} 
          color={iconColor} 
          style={{ marginRight: spacing.xs }} 
        />
      )}
      <Text style={getTextStyle()}>{title}</Text>
      {icon && iconPosition === 'right' && (
        <Ionicons 
          name={icon} 
          size={buttonIconSize} 
          color={iconColor} 
          style={{ marginLeft: spacing.xs }} 
        />
      )}
    </TouchableOpacity>
  );
};

interface ModernCardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  style?: ViewStyle;
  onPress?: () => void;
}

export const ModernCard: React.FC<ModernCardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  style,
  onPress,
}) => {
  const theme = lightTheme;
  
  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: borderRadius.lg,
    };
    
    const paddingStyles = {
      none: { padding: 0 },
      sm: { padding: spacing.sm },
      md: { padding: spacing.md },
      lg: { padding: spacing.xl },
    };
    
    const variantStyles = {
      default: {
        backgroundColor: theme.colors.card,
        ...theme.shadows.base,
      },
      elevated: {
        backgroundColor: theme.colors.cardElevated,
        ...theme.shadows.md,
      },
      outlined: {
        backgroundColor: theme.colors.card,
        borderWidth: moderateScale(1),
        borderColor: theme.colors.border,
      },
    };
    
    return {
      ...baseStyle,
      ...paddingStyles[padding],
      ...variantStyles[variant],
    };
  };
  
  if (onPress) {
    return (
      <TouchableOpacity style={[getCardStyle(), style]} onPress={onPress} activeOpacity={0.9}>
        {children}
      </TouchableOpacity>
    );
  }
  
  return (
    <View style={[getCardStyle(), style]}>
      {children}
    </View>
  );
};

interface ModernTextProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'overline';
  color?: 'primary' | 'secondary' | 'tertiary' | 'muted' | 'disabled';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  align?: 'left' | 'center' | 'right';
  style?: TextStyle;
}

export const ModernText: React.FC<ModernTextProps> = ({
  children,
  variant = 'body',
  color = 'primary',
  weight = 'normal',
  align = 'left',
  style,
}) => {
  const theme = lightTheme;
  
  const getTextStyle = (): TextStyle => {
    const variantStyles = {
      h1: { fontSize: fontSize.huge, lineHeight: fontSize.huge * 1.25 },
      h2: { fontSize: fontSize.xxxl, lineHeight: fontSize.xxxl * 1.25 },
      h3: { fontSize: fontSize.xxl, lineHeight: fontSize.xxl * 1.375 },
      h4: { fontSize: fontSize.xl, lineHeight: fontSize.xl * 1.375 },
      body: { fontSize: fontSize.base, lineHeight: fontSize.base * 1.5 },
      caption: { fontSize: fontSize.sm, lineHeight: fontSize.sm * 1.5 },
      overline: { 
        fontSize: fontSize.xs, 
        lineHeight: fontSize.xs * 1.5, 
        textTransform: 'uppercase' as 'uppercase', 
        letterSpacing: moderateScale(0.5) 
      },
    };
    
    const colorStyles = {
      primary: { color: theme.colors.text },
      secondary: { color: theme.colors.textSecondary },
      tertiary: { color: theme.colors.textTertiary },
      muted: { color: theme.colors.textMuted },
      disabled: { color: theme.colors.textDisabled },
    };
    
    const weightStyles = {
      normal: { fontWeight: theme.typography.normal },
      medium: { fontWeight: theme.typography.medium },
      semibold: { fontWeight: theme.typography.semibold },
      bold: { fontWeight: theme.typography.bold },
    };
    
    return {
      ...variantStyles[variant],
      ...colorStyles[color],
      ...weightStyles[weight],
      textAlign: align,
    };
  };
  
  return (
    <Text style={[getTextStyle(), style]}>
      {children}
    </Text>
  );
};