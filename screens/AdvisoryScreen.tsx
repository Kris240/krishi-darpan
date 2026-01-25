import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { getMarketDataForCrop } from '../src/utils/cropPrices';

interface AdvisoryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  category: 'crop' | 'weather' | 'market' | 'pest';
  priority: 'high' | 'medium' | 'low';
  action: () => void;
}

export default function AdvisoryScreen({ navigation }: { navigation: any }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [marketDescription, setMarketDescription] = useState('Loading market data...');

  useEffect(() => {
    loadMarketData();
  }, []);

  const loadMarketData = () => {
    try {
      const wheatData = getMarketDataForCrop('Wheat');
      if (wheatData) {
        const changeText = wheatData.priceChange >= 0 ? 'increased' : 'decreased';
        const changePercent = Math.abs(wheatData.priceChange).toFixed(1);
        setMarketDescription(`Wheat prices ${changeText} by ${changePercent}% this week`);
      } else {
        setMarketDescription('Wheat prices increased by 5% this week');
      }
    } catch (error) {
      setMarketDescription('Wheat prices increased by 5% this week');
    }
  };

  const advisoryItems: AdvisoryItem[] = [
    {
      id: '1',
      title: 'Fertilizer Application',
      subtitle: 'Stage-wise fertilizer plan',
      description: 'Apply basal fertilizer for optimal crop growth',
      icon: 'leaf-outline',
      category: 'crop',
      priority: 'high',
      action: () => navigation?.navigate('Fertilizer')
    },
    {
      id: '2',
      title: 'Weather Alert',
      subtitle: 'Heavy rainfall expected',
      description: 'Protect crops from potential waterlogging',
      icon: 'rainy-outline',
      category: 'weather',
      priority: 'high',
      action: () => navigation?.navigate('Weather')
    },
    {
      id: '3',
      title: 'Market Prices',
      subtitle: 'Current mandi rates',
      description: marketDescription,
      icon: 'trending-up-outline',
      category: 'market',
      priority: 'medium',
      action: () => navigation?.navigate('Market')
    },
    {
      id: '4',
      title: 'Pest Management',
      subtitle: 'Aphid control measures',
      description: 'Early detection and treatment recommended',
      icon: 'bug-outline',
      category: 'pest',
      priority: 'medium',
      action: () => navigation?.navigate('PestManagement')
    },
    {
      id: '5',
      title: 'Irrigation Schedule',
      subtitle: 'Optimal watering plan',
      description: 'Adjust irrigation based on soil moisture',
      icon: 'water-outline',
      category: 'crop',
      priority: 'low',
      action: () => {}
    },
    {
      id: '6',
      title: 'Crop Monitoring',
      subtitle: 'Health assessment',
      description: 'Regular field inspection recommended',
      icon: 'eye-outline',
      category: 'crop',
      priority: 'low',
      action: () => {}
    }
  ];

  const categories = [
    { id: 'all', label: 'All', icon: 'grid-outline' },
    { id: 'crop', label: 'Crop', icon: 'leaf-outline' },
    { id: 'weather', label: 'Weather', icon: 'partly-sunny-outline' },
    { id: 'market', label: 'Market', icon: 'trending-up-outline' },
    { id: 'pest', label: 'Pest', icon: 'bug-outline' }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return newTheme.colors.danger;
      case 'medium': return newTheme.colors.warning;
      case 'low': return newTheme.colors.success;
      default: return newTheme.colors.textMuted;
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
            <Ionicons name={item.icon} size={24} color={newTheme.colors.primary} />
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
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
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
        color={selectedCategory === category.id ? newTheme.colors.white : newTheme.colors.textMuted} 
      />
      <ModernText 
        variant="caption" 
        weight={selectedCategory === category.id ? 'bold' : 'normal'}
        style={[
          styles.categoryLabel,
          selectedCategory === category.id && styles.activeCategoryLabel
        ]}
      >
        {category.label}
      </ModernText>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <ModernText variant="h3" weight="bold" style={styles.headerTitle}>
          Advisory
        </ModernText>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color={newTheme.colors.text} />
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
            <ModernText variant="caption" color="muted">High Priority</ModernText>
          </View>
          <View style={styles.statItem}>
            <ModernText variant="h4" weight="bold" color="primary">
              {filteredItems.length}
            </ModernText>
            <ModernText variant="caption" color="muted">Total Items</ModernText>
          </View>
          <View style={styles.statItem}>
            <ModernText variant="h4" weight="bold" color="primary">
              {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </ModernText>
            <ModernText variant="caption" color="muted">Updated</ModernText>
          </View>
        </View>

        <View style={styles.advisoryList}>
          {filteredItems.map((item) => (
            <AdvisoryCard key={item.id} item={item} />
          ))}
        </View>

        {filteredItems.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="document-outline" size={48} color={newTheme.colors.textMuted} />
            <ModernText variant="body" color="muted" style={styles.emptyText}>
              No advisory items found for this category
            </ModernText>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: newTheme.colors.white,
    ...newTheme.shadows.sm,
  },
  headerTitle: {
    color: newTheme.colors.text,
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
    backgroundColor: newTheme.colors.danger,
  },
  categoriesContainer: {
    maxHeight: 60,
    backgroundColor: newTheme.colors.white,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  categoryTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: newTheme.colors.surfaceVariant,
    gap: 6,
  },
  activeCategoryTab: {
    backgroundColor: newTheme.colors.primary,
  },
  categoryLabel: {
    color: newTheme.colors.textMuted,
  },
  activeCategoryLabel: {
    color: newTheme.colors.white,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: newTheme.colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    ...newTheme.shadows.sm,
  },
  statItem: {
    alignItems: 'center',
  },
  advisoryList: {
    gap: 12,
  },
  advisoryCard: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: newTheme.colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  priorityContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: newTheme.colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    marginBottom: 12,
  },
  cardTitle: {
    color: newTheme.colors.text,
    marginBottom: 4,
  },
  cardSubtitle: {
    marginBottom: 4,
  },
  cardDescription: {
    lineHeight: 18,
  },
  cardFooter: {
    alignItems: 'flex-end',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    marginTop: 16,
    textAlign: 'center',
  },
});