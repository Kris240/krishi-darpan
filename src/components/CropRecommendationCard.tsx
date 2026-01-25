import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  CropRecommendation,
  cropRecommendationService,
  SoilData,
  WeatherData,
} from '../services/cropRecommendation';
import { getCropPrice } from '../utils/cropPrices';
import { logger } from '../utils/logger';

const { width } = Dimensions.get('window');

interface CropRecommendationCardProps {
  recommendations: CropRecommendation[];
  onRecommendationPress: (recommendation: CropRecommendation) => void;
  onRefresh: () => void;
  loading?: boolean;
}

export const CropRecommendationCard: React.FC<CropRecommendationCardProps> = ({
  recommendations,
  onRecommendationPress,
  onRefresh,
  loading = false,
}) => {
  const getSuitabilityColor = (score: number): string => {
    if (score >= 80) return '#4CAF50'; // Green
    if (score >= 60) return '#8BC34A'; // Light Green
    if (score >= 40) return '#FF9800'; // Orange
    return '#F44336'; // Red
  };

  const getSuitabilityLabel = (score: number): string => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Moderate';
    return 'Poor';
  };

  const renderRecommendationItem = (recommendation: CropRecommendation, index: number) => (
    <TouchableOpacity
      key={recommendation.id}
      style={[
        styles.recommendationItem,
        index === 0 && styles.topRecommendation,
      ]}
      onPress={() => onRecommendationPress(recommendation)}
    >
      <View style={styles.recommendationHeader}>
        <View style={styles.cropInfo}>
          <Text style={styles.cropName}>{recommendation.name}</Text>
          <Text style={styles.scientificName}>{recommendation.scientificName}</Text>
        </View>
        <View style={styles.scoreContainer}>
          <View style={[
            styles.scoreBadge,
            { backgroundColor: getSuitabilityColor(recommendation.suitabilityScore) }
          ]}>
            <Text style={styles.scoreText}>{recommendation.suitabilityScore}%</Text>
          </View>
          <Text style={styles.suitabilityLabel}>
            {getSuitabilityLabel(recommendation.suitabilityScore)}
          </Text>
        </View>
      </View>

      <Text style={styles.reason} numberOfLines={2}>
        {recommendation.reason}
      </Text>

      <View style={styles.quickInfo}>
        <View style={styles.infoItem}>
          <Ionicons name="time-outline" size={14} color="#666666" />
          <Text style={styles.infoText}>{recommendation.requirements.growingDays} days</Text>
        </View>
        <View style={styles.infoItem}>
          <Ionicons name="water-outline" size={14} color="#666666" />
          <Text style={styles.infoText}>
            {recommendation.requirements.rainfall.min}-{recommendation.requirements.rainfall.max}mm
          </Text>
        </View>
        <View style={styles.infoItem}>
          <Ionicons name="thermometer-outline" size={14} color="#666666" />
          <Text style={styles.infoText}>
            {recommendation.requirements.temperature.min}-{recommendation.requirements.temperature.max}°C
          </Text>
        </View>
        <View style={styles.infoItem}>
          <Ionicons name="cash-outline" size={14} color="#4CAF50" />
          <Text style={styles.infoText}>
            {(() => {
              const priceData = getCropPrice(recommendation.name);
              return priceData ? `₹${priceData.pricePerKg}/kg` : 'Price N/A';
            })()}
          </Text>
        </View>
      </View>

      <View style={styles.bottomInfo}>
        <Text style={styles.expectedYield}>{recommendation.expectedYield}</Text>
        <Text style={styles.marketPrice}>{recommendation.marketPrice}</Text>
      </View>

      {index === 0 && (
        <View style={styles.topBadge}>
          <Ionicons name="trophy" size={12} color="#FFD700" />
          <Text style={styles.topBadgeText}>Top Pick</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Crop Recommendations</Text>
          <TouchableOpacity onPress={onRefresh} disabled={loading}>
            <Ionicons name="refresh" size={20} color="#666666" />
          </TouchableOpacity>
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Analyzing soil and weather conditions...</Text>
        </View>
      </View>
    );
  }

  if (recommendations.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Crop Recommendations</Text>
          <TouchableOpacity onPress={onRefresh}>
            <Ionicons name="refresh" size={20} color="#666666" />
          </TouchableOpacity>
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="leaf-outline" size={48} color="#CCCCCC" />
          <Text style={styles.emptyText}>No recommendations available</Text>
          <Text style={styles.emptySubtext}>Check your soil and weather data</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Crop Recommendations</Text>
        <TouchableOpacity onPress={onRefresh}>
          <Ionicons name="refresh" size={20} color="#666666" />
        </TouchableOpacity>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
        {recommendations.map((recommendation, index) => 
          renderRecommendationItem(recommendation, index)
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Based on current soil and weather conditions
        </Text>
        <TouchableOpacity>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Hook for crop recommendations
export const useCropRecommendations = () => {
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mock soil data - in real app, this would come from sensors or user input
  const mockSoilData: SoilData = {
    ph: 6.8,
    nitrogen: 45,
    phosphorus: 20,
    potassium: 35,
    organicMatter: 2.1,
    moisture: 65,
    temperature: 25,
    ec: 1.2,
  };

  // Mock weather data - in real app, this would come from weather service
  const mockWeatherData: WeatherData = {
    temperature: 28,
    humidity: 68,
    rainfall: 650,
    windSpeed: 12,
    condition: 'partly-cloudy',
  };

  const getCurrentSeason = (): 'Kharif' | 'Rabi' | 'Zaid' => {
    const currentMonth = new Date().getMonth() + 1; // 1-12
    
    if (currentMonth >= 6 && currentMonth <= 10) {
      return 'Kharif'; // June to October
    } else if (currentMonth >= 11 || currentMonth <= 3) {
      return 'Rabi'; // November to March
    } else {
      return 'Zaid'; // April to May
    }
  };

  const fetchRecommendations = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      logger.info('Fetching crop recommendations');
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      const currentSeason = getCurrentSeason();
      const recs = cropRecommendationService.getCropRecommendations(
        mockSoilData,
        mockWeatherData,
        currentSeason,
        650 // Annual rainfall
      );

      setRecommendations(recs);
      logger.info('Crop recommendations fetched successfully', { 
        count: recs.length,
        season: currentSeason 
      });
    } catch (err) {
      const errorMessage = 'Failed to fetch crop recommendations';
      setError(errorMessage);
      logger.error('Error fetching crop recommendations', err);
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  return {
    recommendations,
    loading,
    error,
    refresh: fetchRecommendations,
  };
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    margin: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  scrollView: {
    padding: 16,
  },
  recommendationItem: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: width * 0.75,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    position: 'relative',
  },
  topRecommendation: {
    borderColor: '#4CAF50',
    borderWidth: 2,
  },
  recommendationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cropInfo: {
    flex: 1,
    marginRight: 12,
  },
  cropName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  scientificName: {
    fontSize: 12,
    color: '#666666',
    fontStyle: 'italic',
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 4,
  },
  scoreText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  suitabilityLabel: {
    fontSize: 10,
    color: '#666666',
    textAlign: 'center',
  },
  reason: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
    marginBottom: 12,
  },
  quickInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoText: {
    fontSize: 10,
    color: '#666666',
    marginLeft: 4,
  },
  bottomInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expectedYield: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  marketPrice: {
    fontSize: 12,
    color: '#2196F3',
    fontWeight: '500',
  },
  topBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9C4',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  topBadgeText: {
    fontSize: 10,
    color: '#F57F17',
    fontWeight: '500',
    marginLeft: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8F9FA',
  },
  footerText: {
    fontSize: 12,
    color: '#666666',
  },
  viewAllText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  loadingContainer: {
    padding: 32,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '500',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 12,
    color: '#999999',
    marginTop: 4,
  },
});