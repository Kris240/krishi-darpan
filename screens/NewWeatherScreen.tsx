import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import { lightTheme } from '../constants/newTheme';

export default function NewWeatherScreen() {
  const theme = lightTheme;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <ModernText variant="h2" weight="bold">Weather</ModernText>
          <ModernText variant="body" color="secondary">Smart farming weather insights</ModernText>
        </View>

        <ModernCard style={styles.comingSoonCard}>
          <ModernText variant="h3" weight="semibold" align="center" style={styles.comingSoonTitle}>
            🌤️ Coming Soon
          </ModernText>
          <ModernText variant="body" color="secondary" align="center">
            Advanced weather dashboard with forecasts, spray windows, and farming advisories.
          </ModernText>
        </ModernCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: lightTheme.spacing[4],
    paddingVertical: lightTheme.spacing[6],
  },
  comingSoonCard: {
    marginHorizontal: lightTheme.spacing[4],
    marginBottom: lightTheme.spacing[6],
    paddingVertical: lightTheme.spacing[8],
  },
  comingSoonTitle: {
    marginBottom: lightTheme.spacing[3],
  },
});