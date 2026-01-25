import { useTheme } from '@/src/context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  ImageStyle,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

const { width } = Dimensions.get('window');

type TabType = 'Overview' | 'Activity' | 'Plan' | 'Analytics';

// Mock field detail data
const mockFieldData = {
  name: 'Wheat Field',
  area: '5.2 acres',
  location: 'North Field',
  image: require('@/assets/images/icon.png'),
  ndvi: 0.78,
  lastActivity: 'Seed Checked',
  activityDate: '2 days ago',
  health: 'healthy',
  soilProperties: {
    ph: 6.5,
    nitrogen: 45,
    phosphorus: 20,
    potassium: 35,
    organicMatter: 2.1,
    moisture: 65,
  },
  recentActivity: [
    {
      id: 1,
      type: 'Seed Checked',
      date: 'Just Now',
      description: 'Field was inspected',
      icon: 'checkmark-circle',
      color: '#4CAF50',
    },
    {
      id: 2,
      type: 'Water Applied',
      date: '1 day ago',
      description: 'Irrigation completed',
      icon: 'water',
      color: '#2196F3',
    },
    {
      id: 3,
      type: 'Fertilizer Applied',
      date: '3 days ago',
      description: 'NPK fertilizer application',
      icon: 'nutrition',
      color: '#FF9800',
    },
  ],
};

export default function FieldDetailScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('Overview');

  const tabs: TabType[] = ['Overview', 'Activity', 'Plan', 'Analytics'];

  const TabButton = ({ tab }: { tab: TabType }) => (
    <TouchableOpacity
      style={[
        styles.tabButton,
        activeTab === tab && { backgroundColor: theme.colors.primary },
      ]}
      onPress={() => setActiveTab(tab)}
    >
      <Text
        style={[
          styles.tabText,
          { color: activeTab === tab ? theme.colors.textOnPrimary : theme.colors.textSecondary },
        ]}
      >
        {tab}
      </Text>
    </TouchableOpacity>
  );

  const OverviewContent = () => (
    <View style={styles.tabContent}>
      {/* NDVI Card */}
      <View style={[styles.metricCard, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.metricHeader}>
          <Text style={[styles.metricTitle, { color: theme.colors.textPrimary }]}>NDVI</Text>
          <View style={[styles.metricBadge, { backgroundColor: theme.colors.success }]}>
            <Text style={[styles.metricValue, { color: theme.colors.textOnPrimary }]}>
              {mockFieldData.ndvi}
            </Text>
          </View>
        </View>
        <Text style={[styles.metricSubtitle, { color: theme.colors.textSecondary }]}>
          Last 30 days - 30% growth
        </Text>
        
        {/* Simple chart placeholder */}
        <View style={[styles.chartPlaceholder, { backgroundColor: theme.colors.surfaceVariant }]}>
          <View style={styles.chartLine}>
            <View style={[styles.chartPoint, { backgroundColor: theme.colors.primary }]} />
            <View style={[styles.chartPoint, { backgroundColor: theme.colors.primary }]} />
            <View style={[styles.chartPoint, { backgroundColor: theme.colors.success }]} />
            <View style={[styles.chartPoint, { backgroundColor: theme.colors.success }]} />
          </View>
        </View>
      </View>

      {/* Soil Properties */}
      <View style={[styles.soilCard, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>Soil Properties</Text>
        <View style={styles.soilGrid}>
          <View style={styles.soilProperty}>
            <Text style={[styles.soilLabel, { color: theme.colors.textSecondary }]}>pH Level</Text>
            <Text style={[styles.soilValue, { color: theme.colors.textPrimary }]}>
              {mockFieldData.soilProperties.ph}
            </Text>
          </View>
          <View style={styles.soilProperty}>
            <Text style={[styles.soilLabel, { color: theme.colors.textSecondary }]}>Nitrogen</Text>
            <Text style={[styles.soilValue, { color: theme.colors.textPrimary }]}>
              {mockFieldData.soilProperties.nitrogen}%
            </Text>
          </View>
          <View style={styles.soilProperty}>
            <Text style={[styles.soilLabel, { color: theme.colors.textSecondary }]}>Phosphorus</Text>
            <Text style={[styles.soilValue, { color: theme.colors.textPrimary }]}>
              {mockFieldData.soilProperties.phosphorus}%
            </Text>
          </View>
          <View style={styles.soilProperty}>
            <Text style={[styles.soilLabel, { color: theme.colors.textSecondary }]}>Potassium</Text>
            <Text style={[styles.soilValue, { color: theme.colors.textPrimary }]}>
              {mockFieldData.soilProperties.potassium}%
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  const ActivityContent = () => (
    <View style={styles.tabContent}>
      {mockFieldData.recentActivity.map((activity) => (
        <View key={activity.id} style={[styles.activityItem, { backgroundColor: theme.colors.surface }]}>
          <View style={[styles.activityIcon, { backgroundColor: activity.color + '20' }]}>
            <Ionicons name={activity.icon as any} size={20} color={activity.color} />
          </View>
          <View style={styles.activityContent}>
            <Text style={[styles.activityType, { color: theme.colors.textPrimary }]}>
              {activity.type}
            </Text>
            <Text style={[styles.activityDescription, { color: theme.colors.textSecondary }]}>
              {activity.description}
            </Text>
          </View>
          <Text style={[styles.activityDate, { color: theme.colors.textTertiary }]}>
            {activity.date}
          </Text>
        </View>
      ))}
    </View>
  );

  const PlanContent = () => (
    <View style={styles.tabContent}>
      <View style={[styles.planCard, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>
          Upcoming Activities
        </Text>
        <Text style={[styles.planDescription, { color: theme.colors.textSecondary }]}>
          No activities planned for the next 7 days
        </Text>
        
        <TouchableOpacity 
          style={[styles.addPlanButton, { backgroundColor: theme.colors.primary }]}
        >
          <Ionicons name="add" size={20} color={theme.colors.textOnPrimary} />
          <Text style={[styles.addPlanText, { color: theme.colors.textOnPrimary }]}>
            Add Activity
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const AnalyticsContent = () => (
    <View style={styles.tabContent}>
      <View style={[styles.analyticsCard, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>
          Field Analytics
        </Text>
        <Text style={[styles.analyticsDescription, { color: theme.colors.textSecondary }]}>
          Detailed analytics and insights will be available here
        </Text>
      </View>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Overview':
        return <OverviewContent />;
      case 'Activity':
        return <ActivityContent />;
      case 'Plan':
        return <PlanContent />;
      case 'Analytics':
        return <AnalyticsContent />;
      default:
        return <OverviewContent />;
    }
  };

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.background }]}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={theme.colors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.colors.textPrimary }]}>Field Details</Text>
          <TouchableOpacity style={styles.moreButton}>
            <Ionicons name="ellipsis-vertical" size={20} color={theme.colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Field Info Header */}
          <View style={[styles.fieldHeader, { backgroundColor: theme.colors.surface }]}>
            <Image source={mockFieldData.image} style={styles.fieldImage} />
            <View style={styles.fieldInfo}>
              <Text style={[styles.fieldName, { color: theme.colors.textPrimary }]}>
                {mockFieldData.name}
              </Text>
              <Text style={[styles.fieldLocation, { color: theme.colors.textSecondary }]}>
                {mockFieldData.location} • {mockFieldData.area}
              </Text>
              <View style={styles.fieldStatus}>
                <View style={[styles.statusBadge, { backgroundColor: theme.colors.success + '20' }]}>
                  <Ionicons name="checkmark-circle" size={16} color={theme.colors.success} />
                  <Text style={[styles.statusText, { color: theme.colors.success }]}>Healthy</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Tabs */}
          <View style={[styles.tabsContainer, { backgroundColor: theme.colors.surfaceVariant }]}>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.tabsContent}
            >
              {tabs.map((tab) => (
                <TabButton key={tab} tab={tab} />
              ))}
            </ScrollView>
          </View>

          {/* Tab Content */}
          {renderTabContent()}
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

interface Styles {
  container: ViewStyle;
  header: ViewStyle;
  backButton: ViewStyle;
  headerTitle: TextStyle;
  moreButton: ViewStyle;
  scrollView: ViewStyle;
  fieldHeader: ViewStyle;
  fieldImage: ImageStyle;
  fieldInfo: ViewStyle;
  fieldName: TextStyle;
  fieldLocation: TextStyle;
  fieldStatus: ViewStyle;
  statusBadge: ViewStyle;
  statusText: TextStyle;
  tabsContainer: ViewStyle;
  tabsContent: ViewStyle;
  tabButton: ViewStyle;
  tabText: TextStyle;
  tabContent: ViewStyle;
  metricCard: ViewStyle;
  metricHeader: ViewStyle;
  metricTitle: TextStyle;
  metricBadge: ViewStyle;
  metricValue: TextStyle;
  metricSubtitle: TextStyle;
  chartPlaceholder: ViewStyle;
  chartLine: ViewStyle;
  chartPoint: ViewStyle;
  soilCard: ViewStyle;
  sectionTitle: TextStyle;
  soilGrid: ViewStyle;
  soilProperty: ViewStyle;
  soilLabel: TextStyle;
  soilValue: TextStyle;
  activityItem: ViewStyle;
  activityIcon: ViewStyle;
  activityContent: ViewStyle;
  activityType: TextStyle;
  activityDescription: TextStyle;
  activityDate: TextStyle;
  planCard: ViewStyle;
  planDescription: TextStyle;
  addPlanButton: ViewStyle;
  addPlanText: TextStyle;
  analyticsCard: ViewStyle;
  analyticsDescription: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  fieldHeader: {
    flexDirection: 'row',
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  fieldImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#E8F5E9',
    marginRight: 16,
  },
  fieldInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  fieldName: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  fieldLocation: {
    fontSize: 14,
    marginBottom: 8,
  },
  fieldStatus: {
    flexDirection: 'row',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  tabsContainer: {
    marginHorizontal: 20,
    borderRadius: 8,
    padding: 4,
    marginBottom: 20,
  },
  tabsContent: {
    gap: 4,
  },
  tabButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  tabContent: {
    padding: 20,
    gap: 16,
  },
  // Overview styles
  metricCard: {
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  metricBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  metricSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  chartPlaceholder: {
    height: 120,
    borderRadius: 8,
    padding: 16,
    justifyContent: 'center',
  },
  chartLine: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 80,
  },
  chartPoint: {
    width: 8,
    height: 40,
    borderRadius: 4,
  },
  soilCard: {
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  soilGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  soilProperty: {
    width: (width - 72) / 2,
  },
  soilLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  soilValue: {
    fontSize: 18,
    fontWeight: '600',
  },
  // Activity styles
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityType: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 2,
  },
  activityDescription: {
    fontSize: 13,
  },
  activityDate: {
    fontSize: 12,
  },
  // Plan styles
  planCard: {
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  planDescription: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  addPlanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  addPlanText: {
    fontSize: 14,
    fontWeight: '500',
  },
  // Analytics styles
  analyticsCard: {
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  analyticsDescription: {
    fontSize: 14,
    textAlign: 'center',
  },
});