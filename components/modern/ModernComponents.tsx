import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import { lightTheme } from '../../constants/newTheme';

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
      borderRadius: theme.borderRadius.md,
      ...theme.shadows.sm,
    };
    
    // Size variants
    const sizeStyles = {
      sm: { paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2] },
      md: { paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3] },
      lg: { paddingHorizontal: theme.spacing[6], paddingVertical: theme.spacing[4] },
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
      sm: { fontSize: theme.typography.sm },
      md: { fontSize: theme.typography.base },
      lg: { fontSize: theme.typography.lg },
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
  
  const iconSize = size === 'sm' ? 16 : size === 'md' ? 20 : 24;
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
          size={iconSize} 
          color={iconColor} 
          style={{ marginRight: theme.spacing[2] }} 
        />
      )}
      <Text style={getTextStyle()}>{title}</Text>
      {icon && iconPosition === 'right' && (
        <Ionicons 
          name={icon} 
          size={iconSize} 
          color={iconColor} 
          style={{ marginLeft: theme.spacing[2] }} 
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
      borderRadius: theme.borderRadius.lg,
    };
    
    const paddingStyles = {
      none: { padding: 0 },
      sm: { padding: theme.spacing[3] },
      md: { padding: theme.spacing[4] },
      lg: { padding: theme.spacing[6] },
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
        borderWidth: 1,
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
      h1: { fontSize: theme.typography['4xl'], lineHeight: theme.typography.lineHeight.tight * theme.typography['4xl'] },
      h2: { fontSize: theme.typography['3xl'], lineHeight: theme.typography.lineHeight.tight * theme.typography['3xl'] },
      h3: { fontSize: theme.typography['2xl'], lineHeight: theme.typography.lineHeight.snug * theme.typography['2xl'] },
      h4: { fontSize: theme.typography.xl, lineHeight: theme.typography.lineHeight.snug * theme.typography.xl },
      body: { fontSize: theme.typography.base, lineHeight: theme.typography.lineHeight.normal * theme.typography.base },
      caption: { fontSize: theme.typography.sm, lineHeight: theme.typography.lineHeight.normal * theme.typography.sm },
      overline: { 
        fontSize: theme.typography.xs, 
        lineHeight: theme.typography.lineHeight.normal * theme.typography.xs, 
        textTransform: 'uppercase' as 'uppercase', 
        letterSpacing: 0.5 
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