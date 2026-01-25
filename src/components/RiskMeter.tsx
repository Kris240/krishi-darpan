import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { theme } from '@/constants/theme';

interface RiskMeterProps {
  level: 'Low' | 'Medium' | 'High';
  title: string;
  style?: ViewStyle;
}

export const RiskMeter: React.FC<RiskMeterProps> = ({ level, title, style }) => {
  const getRiskColor = () => {
    switch (level) {
      case 'Low':
        return '#4CAF50';
      case 'Medium':
        return '#FF9800';
      case 'High':
        return '#F44336';
      default:
        return '#4CAF50';
    }
  };

  const getRiskPosition = () => {
    switch (level) {
      case 'Low':
        return '20%';
      case 'Medium':
        return '50%';
      case 'High':
        return '80%';
      default:
        return '20%';
    }
  };

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.meterContainer}>
        <View style={styles.track}>
          <View style={[styles.indicator, { 
            backgroundColor: getRiskColor(),
            left: getRiskPosition() 
          }]} />
        </View>
        <View style={styles.labelsContainer}>
          <Text style={[styles.label, level === 'Low' && styles.activeLabel]}>Low</Text>
          <Text style={[styles.label, level === 'Medium' && styles.activeLabel]}>Medium</Text>
          <Text style={[styles.label, level === 'High' && styles.activeLabel]}>High</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: theme.spacing.sm,
  },
  title: {
    ...theme.typography.bodyMedium,
    marginBottom: theme.spacing.sm,
  },
  meterContainer: {
    position: 'relative',
  },
  track: {
    height: 6,
    backgroundColor: theme.colors.lightGray,
    borderRadius: 3,
    position: 'relative',
  },
  indicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: 'absolute',
    top: -3,
    marginLeft: -6,
  },
  labelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.xs,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.mediumGray,
  },
  activeLabel: {
    color: theme.colors.darkText,
    fontWeight: '600',
  },
});
