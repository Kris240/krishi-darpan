import { Ionicons } from '@expo/vector-icons';
import * as React from 'react';
import {
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
const { useEffect, useState } = React;
// Fix import paths to use correct relative paths
import FloatingChatbotButton from '../components/FloatingChatbotButton';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import { useLanguage } from '../src/context/LanguageContext';
import { SHCStorage } from '../src/storage/shcStorage';
import { getMarketDataForCrop } from '../src/utils/cropPrices';
import responsive from '../src/utils/responsive';
import { t } from '../src/utils/translations';

const { spacing, borderRadius, fontSize, iconSize, moderateScale } = responsive;

interface Advisory {
  id: string;
  type: 'Weather' | 'Market' | 'Pest' | 'Disease' | 'Seasonal' | 'Emergency';
  title: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  date: string;
  actionRequired: boolean;
  category: string;
  source: string;
  readTime: number;
  tags: string[];
}

interface AdvisoryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  category: string;
  priority: string;
  action: () => void;
}

export default function AdvisoryScreen({ navigation }: { navigation: any }) {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [marketDescription, setMarketDescription] = useState(t('common', 'loadingMarketData', language));
  const [hasUploadedSHC, setHasUploadedSHC] = useState(false);
  const [advisories, setAdvisories] = useState<AdvisoryItem[]>([]);

  // Debug logging - detailed diagnostics
  useEffect(() => {
    console.log('=== AdvisoryScreen Translation Diagnostics ===');
    console.log('1. Current language:', language);
    console.log('2. Language type:', typeof language);
    
    // Import and check translations object directly
    const { translations } = require('../src/utils/translations');
    console.log('3. translations object exists:', !!translations);
    console.log('4. translations.common exists:', !!translations.common);
    console.log('4.5 TEST KEY:', translations.common?.testKey123);
    console.log('5. translations.common.getFertilizerPlan:', translations.common?.getFertilizerPlan);
    
    // Test the translation function
    const testResult = t('common', 'getFertilizerPlan', language);
    console.log('6. t() function result:', testResult);
    console.log('7. Result type:', typeof testResult);
    
    if (testResult === 'getFertilizerPlan') {
      console.error('❌ FAILED: Returning key name');
      
      // Check what the actual entry looks like
      const entry = translations.common?.getFertilizerPlan;
      console.log('8. Entry value:', entry);
      console.log('9. Entry[language]:', entry?.[language]);
      console.log('10. Entry.en:', entry?.en);
      console.log('11. Entry.hi:', entry?.hi);
    } else {
      console.log('✅ SUCCESS:', testResult);
    }
    console.log('==========================================');
  }, [language]);

  useEffect(() => {
    loadMarketData();
    checkSHCStatus();

    // Add focus listener to refresh SHC status when returning to screen
    const unsubscribe = navigation?.addListener('focus', () => {
      checkSHCStatus();
    });

    return unsubscribe;
  }, [navigation]);

  // Reload market data when language changes
  useEffect(() => {
    loadMarketData();
  }, [language]);

  const checkSHCStatus = async () => {
    try {
      const shcUploaded = await SHCStorage.hasUploadedSHC();
      setHasUploadedSHC(shcUploaded);
    } catch (error) {
      console.error('Error checking SHC status:', error);
    }
  };

  const loadMarketData = () => {
    try {
      const wheatData = getMarketDataForCrop('Wheat');
      if (wheatData) {
        const changeText = wheatData.priceChange >= 0 ? t('market', 'increased', language) : t('market', 'decreased', language);
        const changePercent = Math.abs(wheatData.priceChange).toFixed(1);
        setMarketDescription(`${t('market', 'wheatPrice', language)}: ₹${wheatData.currentPrice.toLocaleString()}${t('market', 'perQuintal', language)} (${changeText} ${changePercent}%)`);
      } else {
        // Fallback to static price from JSON
        // Get direct price data from crops_prices.json
        const wheatPrice = require('../assets/crops_prices.json')['Wheat'];
        if (wheatPrice) {
          setMarketDescription(`${t('market', 'wheatPrice', language)}: ₹${wheatPrice.Punjab_Avg_Price_INR}${t('market', 'perQuintal', language)} ${t('market', 'punjabAvg', language)}`);
        } else {
          setMarketDescription(`${t('market', 'wheatPrice', language)}: ₹2,550${t('market', 'perQuintal', language)} ${t('market', 'punjabAvg', language)}`);
        }
      }
    } catch (error) {
      setMarketDescription(`${t('market', 'wheatPrice', language)}: ₹2,550${t('market', 'perQuintal', language)} ${t('market', 'punjabAvg', language)}`);
    }
  };

  const advisoryItems: AdvisoryItem[] = [
    {
      id: '1',
      title: hasUploadedSHC ? t('common', 'getFertilizerPlan', language) : t('common', 'uploadSoilHealthCard', language),
      subtitle: hasUploadedSHC ? t('common', 'viewPersonalizedRecommendations', language) : t('common', 'getFertilizerPlan', language),
      description: hasUploadedSHC ? t('common', 'viewPersonalizedRecommendations', language) : t('common', 'uploadSoilHealthCard', language),
      icon: hasUploadedSHC ? 'leaf' : 'leaf-outline',
      category: 'crop',
      priority: 'high',
      action: () => navigation?.navigate('Fertilizer')
    },
    {
      id: '2',
      title: t('common', 'weatherAlert', language),
      subtitle: t('common', 'heavyRainfallExpected', language),
      description: t('common', 'protectCropsFromWaterlogging', language),
      icon: 'rainy-outline',
      category: 'weather',
      priority: 'high',
      action: () => navigation?.navigate('Weather')
    },
    {
      id: '3',
      title: t('market', 'marketPrices', language),
      subtitle: t('common', 'currentMandiRates', language),
      description: marketDescription + '\n\n' + t('common', 'viewMoreCropPrices', language),
      icon: 'trending-up-outline',
      category: 'market',
      priority: 'medium',
      action: () => navigation?.navigate('Market')
    },
    {
      id: '4',
      title: t('common', 'pestManagement', language),
      subtitle: t('common', 'aphidControlMeasures', language),
      description: t('common', 'earlyDetectionTreatmentRecommended', language),
      icon: 'bug-outline',
      category: 'pest',
      priority: 'medium',
      action: () => navigation?.navigate('PestManagement')
    },
    {
      id: 'plant-disease',
      title: t('common', 'plantDisease', language),
      subtitle: t('common', 'diseaseDetectionInfo', language),
      description: t('common', 'detectPlantDiseasesDesc', language),
      icon: 'medkit-outline',
      category: 'disease',
      priority: 'medium',
      action: () => navigation?.navigate('PlantDiseaseScreen'),
    },
    {
      id: '5',
      title: t('common', 'irrigationSchedule', language),
      subtitle: t('common', 'optimalWateringPlan', language),
      description: t('common', 'adjustIrrigationBasedSoilMoisture', language),
      icon: 'water-outline',
      category: 'crop',
      priority: 'low',
      action: () => {}
    },
    {
      id: '6',
      title: t('common', 'cropMonitoring', language),
      subtitle: t('common', 'healthAssessment', language),
      description: t('common', 'regularFieldInspectionRecommended', language),
      icon: 'eye-outline',
      category: 'crop',
      priority: 'low',
      action: () => {}
    }
  ];

  const categories = [
    { id: 'all', label: t('common', 'all', language), icon: 'grid-outline' },
    { id: 'crop', label: t('navigation', 'fields', language), icon: 'leaf-outline' },
    { id: 'weather', label: t('home', 'weather', language), icon: 'partly-sunny-outline' },
    { id: 'market', label: t('navigation', 'market', language), icon: 'trending-up-outline' },
    { id: 'pest', label: t('common', 'pestManagement', language), icon: 'bug-outline' }
  ];

  // Format category name for display
  const formatCategoryName = (category: string) => {
    if (category === 'all') return t('common', 'all', language);
    // Simple camelCase to Title Case conversion
    return category.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#FF3B30'; // danger color
      case 'medium': return '#FF9500'; // warning color
      case 'low': return '#34C759'; // success color
      default: return '#8E8E93'; // textMuted color
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return 'alert-circle';
      case 'medium': return 'warning';
      case 'low': return 'information-circle';
      default: return 'help-circle';
    }
  };

  const filteredItems = selectedCategory === 'all' 
    ? advisoryItems 
    : advisoryItems.filter(item => item.category === selectedCategory);

  const AdvisoryCard = ({ item }: { item: AdvisoryItem }) => (
    <TouchableOpacity onPress={item.action}>
      <ModernCard style={styles.advisoryCard}>
        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Ionicons name={item.icon as any} size={24} color="#007AFF" />
          </View>
          <View style={styles.priorityContainer}>
            <Ionicons 
              name={getPriorityIcon(item.priority) as any} 
              size={12} 
              color={getPriorityColor(item.priority)} 
            />
          </View>
        </View>
        
        <View style={styles.cardContent}>
          <ModernText variant="body" weight="bold" style={styles.cardTitle}>
            {item.title}
          </ModernText>
          <ModernText variant="caption" color="secondary" style={styles.cardSubtitle}>
            {item.subtitle}
          </ModernText>
          <ModernText variant="caption" color="muted" style={styles.cardDescription}>
            {item.description}
          </ModernText>
        </View>

        <View style={styles.cardFooter}>
          <Ionicons name="chevron-forward" size={16} color="#8E8E93" />
        </View>
      </ModernCard>
    </TouchableOpacity>
  );

  const CategoryTab = ({ category }: { category: any }) => (
    <TouchableOpacity
      style={[
        styles.categoryTab,
        selectedCategory === category.id && styles.activeCategoryTab
      ]}
      onPress={() => setSelectedCategory(category.id)}
    >
      <Ionicons 
        name={category.icon} 
        size={20} 
        color={selectedCategory === category.id ? "#FFFFFF" : "#8E8E93"} 
      />
      <ModernText 
        variant="caption" 
        weight={selectedCategory === category.id ? 'bold' : 'normal'}
        style={{
          ...styles.categoryLabel,
          ...(selectedCategory === category.id ? styles.activeCategoryLabel : {})
        }}
      >
        {category.label}
      </ModernText>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0 }]}> 
      {/* Header */}
      <View style={styles.header}>
        <ModernText variant="h3" weight="bold" style={styles.headerTitle}>
          {t('common', 'advisory', language)}
        </ModernText>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color="#000000" />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => (
          <CategoryTab key={category.id} category={category} />
        ))}
      </ScrollView>

      {/* Advisory Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <ModernText variant="h4" weight="bold" color="primary">
              {filteredItems.filter(item => item.priority === 'high').length}
            </ModernText>
            <ModernText variant="caption" color="muted">{t('common', 'highPriority', language)}</ModernText>
          </View>
          <View style={styles.statItem}>
            <ModernText variant="h4" weight="bold" color="primary">
              {filteredItems.length}
            </ModernText>
            <ModernText variant="caption" color="muted">{t('common', 'totalItems', language)}</ModernText>
          </View>
          <View style={styles.statItem}>
            <ModernText variant="h4" weight="bold" color="primary">
              {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </ModernText>
            <ModernText variant="caption" color="muted">{t('common', 'lastUpdated', language)}</ModernText>
          </View>
        </View>

        <View style={styles.advisoryList}>
          {filteredItems.map((item) => (
            <AdvisoryCard key={item.id} item={item} />
          ))}
        </View>

        {filteredItems.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="document-outline" size={48} color="#8E8E93" />
            <ModernText variant="body" color="muted" style={styles.emptyText}>
              {t('common', 'noAdvisoryItems', language)}
            </ModernText>
          </View>
        )}
      </ScrollView>
      <FloatingChatbotButton />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  headerTitle: {
    color: '#000000',
  },
  notificationButton: {
    position: 'relative',
    padding: 4,
  },
  notificationBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
  },
  categoriesContainer: {
    maxHeight: moderateScale(60),
    backgroundColor: '#FFFFFF',
  },
  categoriesContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  categoryTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: '#F2F2F7',
    gap: spacing.xs,
  },
  activeCategoryTab: {
    backgroundColor: '#007AFF',
  },
  categoryLabel: {
    color: '#8E8E93',
  },
  activeCategoryLabel: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: moderateScale(2) },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(3),
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
  },
  advisoryList: {
    gap: spacing.md,
  },
  advisoryCard: {
    padding: spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: iconSize.xl,
    height: iconSize.xl,
    borderRadius: iconSize.xl / 2,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  priorityContainer: {
    width: iconSize.md,
    height: iconSize.md,
    borderRadius: iconSize.md / 2,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    marginBottom: spacing.md,
  },
  cardTitle: {
    color: '#000000',
    marginBottom: spacing.xs,
  },
  cardSubtitle: {
    marginBottom: spacing.xs,
  },
  cardDescription: {
    lineHeight: fontSize.base * 1.3,
  },
  cardFooter: {
    alignItems: 'flex-end',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyText: {
    marginTop: spacing.lg,
    textAlign: 'center',
  },
});