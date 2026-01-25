import React, { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  Alert,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useLanguage } from '../../context/LanguageContext';
import { logger } from '../../utils/logger';
import { t, LanguageCode } from '../../utils/translations';

// Define theme with proper color mappings
const theme = {
  colors: {
    primary: '#10B981', // emerald
    primaryDark: '#059669', // emeraldDark
    primaryLight: '#34D399', // emeraldLight
    secondary: '#84CC16', // sage
    accent: '#0EA5E9', // sky
    background: '#F8FAFC', // cloud
    surface: '#FFFFFF', // white
    darkText: '#0F172A', // midnight
    mediumGray: '#475569', // slate
    lightGray: '#94A3B8', // silver
    success: '#22C55E',
    warning: '#F59E0B',
    danger: '#EF4444',
    info: '#3B82F6'
  }
};

interface AdvisoryScreenProps {
  navigation: any;
}

interface Advisory {
  id: string;
  type: 'Weather' | 'Pest' | 'Disease' | 'Market' | 'Seasonal' | 'Emergency';
  title: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  date: string;
  actionRequired: boolean;
  category: string;
  source: string;
  readTime: number; // in minutes
  tags: string[];
  link?: string;
}

interface ExpertTip {
  id: string;
  expert: string;
  expertise: string;
  tip: string;
  category: string;
  likes: number;
  avatar: string;
}

// We'll define the advisories in the component to access language context
const getAdvisories = (language: LanguageCode): Advisory[] => [
  {
    id: '1',
    type: 'Weather',
    title: t('weather', 'weatherAlert', language),
    description: t('weather', 'protectCropsFromWaterlogging', language),
    severity: 'High',
    date: '2024-01-16',
    actionRequired: true,
    category: t('weather', 'weather', language),
    source: 'National Weather Service',
    readTime: 3,
    tags: ['rainfall', 'drainage', 'crop protection'],
  },
  {
    id: '2',
    type: 'Market',
    title: t('market', 'wheatPrice', language),
    description: t('market', 'increased', language) + ' 15% ' + t('market', 'punjabAvg', language),
    severity: 'Medium',
    date: '2024-01-15',
    actionRequired: false,
    category: t('market', 'market', language),
    source: 'Commodity Markets Report',
    readTime: 4,
    tags: ['wheat', 'price', 'market'],
  },
  {
    id: '3',
    type: 'Market',
    title: t('market', 'ricePrice', language),
    description: t('market', 'decreased', language) + ' 8% ' + t('market', 'punjabAvg', language),
    severity: 'Low',
    date: '2024-01-14',
    actionRequired: false,
    category: t('market', 'market', language),
    source: 'Commodity Markets Report',
    readTime: 4,
    tags: ['wheat', 'prices', 'market trends'],
  },
  {
    id: '4',
    type: 'Seasonal',
    title: 'Optimal Planting Window for Spring Crops',
    description: 'Based on soil temperature and weather forecasts, the optimal planting window for spring crops is approaching.',
    severity: 'Low',
    date: '2024-01-13',
    actionRequired: false,
    category: 'Seasonal Guidance',
    source: 'Agricultural Research Institute',
    readTime: 6,
    tags: ['planting', 'spring crops', 'timing'],
  },
  {
    id: '5',
    type: 'Disease',
    title: 'Fungal Disease Risk in High Humidity',
    description: 'Current weather conditions favor fungal disease development. Monitor crops closely and consider preventive treatments.',
    severity: 'High',
    date: '2024-01-12',
    actionRequired: true,
    category: 'Disease Prevention',
    source: 'Plant Pathology Department',
    readTime: 4,
    tags: ['fungal disease', 'humidity', 'prevention'],
  },
];

const mockExpertTips: ExpertTip[] = [
  {
    id: '1',
    expert: 'Dr. Sarah Martinez',
    expertise: 'Soil Science Specialist',
    tip: 'Test soil pH every season. Most crops thrive in slightly acidic to neutral soil (6.0-7.0 pH). Adjust with lime or sulfur as needed.',
    category: 'Soil Management',
    likes: 234,
    avatar: '👩‍🔬',
  },
  {
    id: '2',
    expert: 'Prof. Michael Chen',
    expertise: 'Integrated Pest Management',
    tip: 'Use companion planting to naturally deter pests. Marigolds with tomatoes, basil with peppers - nature\'s own pest control system.',
    category: 'Pest Control',
    likes: 189,
    avatar: '👨‍🌾',
  },
  {
    id: '3',
    expert: 'Dr. Emily Rodriguez',
    expertise: 'Crop Nutrition Expert',
    tip: 'Split nitrogen applications for better uptake. Apply 1/3 at planting, 1/3 at early growth, and 1/3 during active growth periods.',
    category: 'Fertilization',
    likes: 156,
    avatar: '👩‍🎓',
  },
];

const getSeverityColor = (severity: string): string => {
  switch (severity) {
    case 'Critical': return '#D32F2F';
    case 'High': return '#F57C00';
    case 'Medium': return '#FBC02D';
    case 'Low': return '#4CAF50';
    default: return '#9E9E9E';
  }
};

const getTypeIcon = (type: string): string => {
  switch (type) {
    case 'Weather': return 'cloud-outline';
    case 'Pest': return 'bug-outline';
    case 'Disease': return 'medical-outline';
    case 'Market': return 'trending-up-outline';
    case 'Seasonal': return 'calendar-outline';
    case 'Emergency': return 'warning-outline';
    default: return 'information-circle-outline';
  }
};

export const AdvisoryScreen: React.FC<AdvisoryScreenProps> = ({ navigation }) => {
  const { language } = useLanguage();
  const [advisories, setAdvisories] = useState<Advisory[]>(getAdvisories(language));
  const [expertTips, setExpertTips] = useState<ExpertTip[]>(mockExpertTips);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filters = ['All', 'Weather', 'Pest', 'Disease', 'Market', 'Seasonal'];

  useEffect(() => {
    logger.info('AdvisoryScreen mounted');
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Refresh data with latest language
      setAdvisories(getAdvisories(language));
      logger.info('Advisory data refreshed');
    } catch (error) {
      logger.error('Failed to refresh advisory data', error as Error);
      Alert.alert(
        'Refresh Failed',
        'Unable to update advisory information. Please try again later.',
        [{ text: 'OK' }]
      );
    } finally {
      setRefreshing(false);
    }
  };

  const filteredAdvisories = selectedFilter === 'All' 
    ? advisories 
    : advisories.filter(advisory => advisory.type === selectedFilter);

  const handleAdvisoryPress = (advisory: Advisory) => {
    logger.info('Advisory selected', { advisoryId: advisory.id, type: advisory.type });
    
    const actionButtons = advisory.actionRequired 
      ? [
          { text: 'Dismiss', style: 'cancel' as const },
          { text: 'Take Action', onPress: () => {
            logger.info('Action taken on advisory', { advisoryId: advisory.id });
            Alert.alert('Action Logged', 'Your action has been recorded and will be tracked.');
          }},
        ]
      : [{ text: 'OK' }];

    Alert.alert(
      advisory.title,
      `${advisory.description}\n\nSource: ${advisory.source}\nRead time: ${advisory.readTime} min\nTags: ${advisory.tags.join(', ')}`,
      actionButtons
    );
  };

  const handleExpertTipPress = (tip: ExpertTip) => {
    logger.info('Expert tip selected', { tipId: tip.id, expert: tip.expert });
    Alert.alert(
      `${tip.expert} - ${tip.expertise}`,
      tip.tip,
      [
        { text: 'Dismiss', style: 'cancel' },
        { text: 'Save Tip', onPress: () => {
          logger.info('Expert tip saved', { tipId: tip.id });
          Alert.alert('Saved!', 'Tip saved to your personal collection.');
        }},
      ]
    );
  };

  const handleContactExpert = () => {
    logger.info('Contact expert requested');
    Alert.alert(
      'Contact Agricultural Expert',
      'Connect with certified agricultural experts for personalized advice.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Schedule Consultation', onPress: () => {
          logger.info('Expert consultation scheduled');
          Alert.alert('Success', 'Your consultation request has been submitted. An expert will contact you within 24 hours.');
        }},
      ]
    );
  };

  const renderAdvisoryCard = (advisory: Advisory) => (
    <TouchableOpacity
      key={advisory.id}
      style={styles.advisoryCard}
      onPress={() => handleAdvisoryPress(advisory)}
      activeOpacity={0.7}
    >
      <View style={styles.advisoryHeader}>
        <View style={styles.advisoryTypeSection}>
          <View style={[styles.typeIcon, { backgroundColor: getSeverityColor(advisory.severity) + '20' }]}>
            <Ionicons name={getTypeIcon(advisory.type) as any} size={20} color={getSeverityColor(advisory.severity)} />
          </View>
          <View style={styles.advisoryInfo}>
            <Text style={styles.advisoryTitle}>{advisory.title}</Text>
            <Text style={styles.advisoryCategory}>{advisory.category}</Text>
          </View>
        </View>
        <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(advisory.severity) }]}>
          <Text style={styles.severityText}>{advisory.severity}</Text>
        </View>
      </View>

      <Text style={styles.advisoryDescription} numberOfLines={3}>
        {advisory.description}
      </Text>

      <View style={styles.advisoryFooter}>
        <View style={styles.advisoryMeta}>
          <Text style={styles.advisorySource}>{advisory.source}</Text>
          <Text style={styles.advisoryDate}>{new Date(advisory.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</Text>
        </View>
        {advisory.actionRequired && (
          <View style={styles.actionRequired}>
            <Ionicons name="alert-circle" size={16} color="#F57C00" />
            <Text style={styles.actionRequiredText}>Action Required</Text>
          </View>
        )}
      </View>

      <View style={styles.tags}>
        {advisory.tags.map((tag, index) => (
          <React.Fragment key={`${advisory.id}-tag-${index}`}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          </React.Fragment>
        ))}
      </View>
    </TouchableOpacity>
  );

  const renderExpertTip = (tip: ExpertTip) => (
    <TouchableOpacity
      key={tip.id}
      style={styles.tipCard}
      onPress={() => handleExpertTipPress(tip)}
      activeOpacity={0.7}
    >
      <View style={styles.tipHeader}>
        <Text style={styles.expertAvatar}>{tip.avatar}</Text>
        <View style={styles.expertInfo}>
          <Text style={styles.expertName}>{tip.expert}</Text>
          <Text style={styles.expertExpertise}>{tip.expertise}</Text>
        </View>
        <View style={styles.tipStats}>
          <Ionicons name="heart" size={16} color="#F44336" />
          <Text style={styles.likesCount}>{tip.likes}</Text>
        </View>
      </View>
      <Text style={styles.tipText}>{tip.tip}</Text>
      <Text style={styles.tipCategory}>#{tip.category}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation?.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
      </TouchableOpacity>
        <Text style={styles.headerTitle}>Agricultural Advisory</Text>
        <TouchableOpacity
          style={styles.contactButton}
          onPress={handleContactExpert}
        >
          <Ionicons name="call" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Filter Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
          contentContainerStyle={styles.filterContent}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterTab,
                selectedFilter === filter && styles.activeFilterTab
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter && styles.activeFilterText
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Current Advisories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Current Advisories</Text>
            <Text style={styles.sectionSubtitle}>
              {filteredAdvisories.filter(a => a.actionRequired).length} require action
            </Text>
          </View>
          {filteredAdvisories.map(renderAdvisoryCard)}
        </View>

        {/* Expert Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Expert Tips</Text>
          {expertTips.map(renderExpertTip)}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickActionCard}>
            <Ionicons name="cloud-download-outline" size={32} color={theme.colors.primary} />
            <Text style={styles.quickActionTitle}>Weather Alerts</Text>
            <Text style={styles.quickActionSubtitle}>Setup custom notifications</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard}>
            <Ionicons name="library-outline" size={32} color={theme.colors.primary} />
            <Text style={styles.quickActionTitle}>Knowledge Base</Text>
            <Text style={styles.quickActionSubtitle}>Browse farming guides</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.darkText,
  },
  contactButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  filterContainer: {
    marginVertical: 16,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  activeFilterTab: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.mediumGray,
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.darkText,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: theme.colors.mediumGray,
  },
  advisoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  advisoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  advisoryTypeSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  advisoryInfo: {
    flex: 1,
  },
  advisoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.darkText,
    marginBottom: 4,
  },
  advisoryCategory: {
    fontSize: 12,
    color: theme.colors.mediumGray,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  advisoryDescription: {
    fontSize: 14,
    color: theme.colors.darkText,
    lineHeight: 20,
    marginBottom: 12,
  },
  advisoryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  advisoryMeta: {
    flex: 1,
  },
  advisorySource: {
    fontSize: 12,
    color: theme.colors.mediumGray,
    marginBottom: 2,
  },
  advisoryDate: {
    fontSize: 12,
    color: theme.colors.mediumGray,
  },
  actionRequired: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionRequiredText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F57C00',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
    color: theme.colors.mediumGray,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  expertAvatar: {
    fontSize: 24,
    marginRight: 12,
  },
  expertInfo: {
    flex: 1,
  },
  expertName: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.darkText,
    marginBottom: 2,
  },
  expertExpertise: {
    fontSize: 12,
    color: theme.colors.mediumGray,
  },
  tipStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  likesCount: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.mediumGray,
  },
  tipText: {
    fontSize: 14,
    color: theme.colors.darkText,
    lineHeight: 20,
    marginBottom: 8,
  },
  tipCategory: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.darkText,
    marginTop: 8,
    marginBottom: 4,
    textAlign: 'center',
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: theme.colors.mediumGray,
    textAlign: 'center',
  },
});
