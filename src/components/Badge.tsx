import React from 'react';
import { StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { theme } from '@/constants/theme';

interface BadgeProps {
  text: string;
  variant?: 'success' | 'warning' | 'primary' | 'neutral';
  size?: 'small' | 'medium';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  text,
  variant = 'neutral',
  size = 'medium',
  style,
  textStyle,
}) => {
  return (
    <View style={[
      styles.base,
      styles[variant],
      styles[size],
      style,
    ]}>
      <Text style={[
        styles.text,
        styles[`${variant}Text` as keyof typeof styles],
        styles[`${size}Text` as keyof typeof styles],
        textStyle,
      ]}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    alignSelf: 'flex-start',
  },
  success: {
    backgroundColor: theme.colors.accentBg,
  },
  warning: {
    backgroundColor: theme.colors.warningBg,
    borderWidth: 1,
    borderColor: theme.colors.warningBorder,
  },
  primary: {
    backgroundColor: theme.colors.primary,
  },
  neutral: {
    backgroundColor: theme.colors.lightGray,
  },
  small: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs / 2,
  },
  medium: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  text: {
    fontWeight: '500',
    textAlign: 'center',
  },
  successText: {
    color: theme.colors.accentText,
    fontSize: 12,
  },
  warningText: {
    color: theme.colors.warningText,
    fontSize: 12,
  },
  primaryText: {
    color: theme.colors.white,
    fontSize: 12,
  },
  neutralText: {
    color: theme.colors.darkText,
    fontSize: 12,
  },
  smallText: {
    fontSize: 11,
  },
  mediumText: {
    fontSize: 12,
  },
});
