import { theme } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge, Card } from '../../components';
import { fieldsData } from '../../mock';

interface FieldDetailScreenProps {
  navigation: any;
  route: any;
}

export const FieldDetailScreen: React.FC<FieldDetailScreenProps> = ({ navigation, route }) => {
  const { fieldId } = route.params;
  const field = fieldsData.find(f => f.id === fieldId) || fieldsData[0];
  const [activeTab, setActiveTab] = useState<'overview' | 'plan' | 'history'>('overview');

  const renderOverview = () => (
    <View>
      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Field Health</Text>
        <Text style={[styles.soilValue, { color: theme.colors.success }]}>Good</Text>
      </Card>
      {/* NDVI Section */}
      <Card style={styles.card}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>NDVI Value</Text>
          <Badge text="Healthy" variant="success" />
        </View>
        <View style={styles.ndviContainer}>
          <Text style={styles.ndviValue}>{field.ndvi}</Text>
          <Text style={styles.ndviLabel}>Current NDVI</Text>
        </View>
        <View style={styles.chartContainer}>
          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartText}>📈 5-day NDVI trend</Text>
          </View>
        </View>
        <Text style={styles.chartCaption}>5-day NDVI trend</Text>
      </Card>

      {/* Soil Properties */}
      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Soil Properties</Text>
        <View style={styles.soilGrid}>
          <View style={styles.soilItem}>
            <Text style={styles.soilLabel}>pH</Text>
            <Text style={styles.soilValue}>{field.soilProperties.ph}</Text>
          </View>
          <View style={styles.soilItem}>
            <Text style={styles.soilLabel}>Organic Carbon</Text>
            <Text style={styles.soilValue}>{field.soilProperties.organicCarbon}%</Text>
          </View>
          <View style={styles.soilItem}>
            <Text style={styles.soilLabel}>Clay Content</Text>
            <Text style={styles.soilValue}>{field.soilProperties.clay}%</Text>
          </View>
        </View>
      </Card>

      {/* Recent Activity */}
      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {field.recentActivity.map((activity, index) => (
          <View key={index} style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>{activity.activity}</Text>
              <Text style={styles.activityDate}>{activity.date}</Text>
            </View>
          </View>
        ))}
      </Card>
    </View>
  );

  const renderPlan = () => (
    <View>
      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Crop Plan</Text>
        <Text style={styles.comingSoon}>Plan details coming soon...</Text>
      </Card>
    </View>
  );

  const renderHistory = () => (
    <View>
      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Field History</Text>
        <Text style={styles.comingSoon}>Historical data coming soon...</Text>
      </Card>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{field.name}</Text>
          <Text style={styles.headerSubtitle}>{field.crop} • {field.size}</Text>
        </View>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="ellipsis-vertical" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {(['overview', 'plan', 'history'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'plan' && renderPlan()}
        {activeTab === 'history' && renderHistory()}
        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.appBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  backButton: {
    padding: theme.spacing.sm,
    marginRight: theme.spacing.md,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
  },
  menuButton: {
    padding: theme.spacing.sm,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  tab: {
    flex: 1,
    paddingVertical: theme.spacing.lg,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: theme.colors.primary,
  },
  tabText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.mediumGray,
  },
  activeTabText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  card: {
    marginBottom: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.md,
  },
  ndviContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  ndviValue: {
    fontSize: 48,
    fontWeight: '700',
    color: theme.colors.primary,
    lineHeight: 56,
  },
  ndviLabel: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    marginTop: theme.spacing.xs,
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  chartPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: theme.colors.lightGray,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartText: {
    ...theme.typography.body,
    color: theme.colors.mediumGray,
  },
  chartCaption: {
    ...theme.typography.caption,
    textAlign: 'center',
    color: theme.colors.mediumGray,
  },
  soilGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  soilItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    marginHorizontal: theme.spacing.xs,
    backgroundColor: theme.colors.lightGray,
    borderRadius: theme.radii.md,
  },
  soilLabel: {
    ...theme.typography.caption,
    color: theme.colors.mediumGray,
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
  },
  soilValue: {
    ...theme.typography.cardTitle,
    color: theme.colors.darkText,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginTop: theme.spacing.sm,
    marginRight: theme.spacing.md,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.xs,
  },
  activityDate: {
    ...theme.typography.caption,
    color: theme.colors.mediumGray,
  },
  comingSoon: {
    ...theme.typography.body,
    color: theme.colors.mediumGray,
    textAlign: 'center',
    paddingVertical: theme.spacing.xl,
  },
  bottomSpace: {
    height: theme.spacing.xl,
  },
});
