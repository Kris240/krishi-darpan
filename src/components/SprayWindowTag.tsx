import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { theme } from '@/constants/theme';

interface SprayWindowTagProps {
  time: string;
  status: 'optimal' | 'good' | 'poor';
  style?: ViewStyle;
}

export const SprayWindowTag: React.FC<SprayWindowTagProps> = ({ time, status, style }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'optimal':
        return {
          backgroundColor: theme.colors.accentBg,
          textColor: theme.colors.accentText,
          borderColor: theme.colors.accentText,
        };
      case 'good':
        return {
          backgroundColor: '#FFF8E5',
          textColor: '#B8860B',
          borderColor: '#DAA520',
        };
      case 'poor':
        return {
          backgroundColor: '#FFE5E5',
          textColor: '#D32F2F',
          borderColor: '#F44336',
        };
      default:
        return {
          backgroundColor: theme.colors.accentBg,
          textColor: theme.colors.accentText,
          borderColor: theme.colors.accentText,
        };
    }
  };

  const colors = getStatusColor();

  return (
    <View style={[
      styles.container,
      { 
        backgroundColor: colors.backgroundColor,
        borderColor: colors.borderColor,
      },
      style,
    ]}>
      <Text style={[styles.text, { color: colors.textColor }]}>
        {time}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  text: {
    ...theme.typography.caption,
    fontWeight: '600',
  },
});
