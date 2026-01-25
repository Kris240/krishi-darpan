import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { getCropPrice } from '../src/utils/cropPrices';

interface CropRecommendation {
  id: string;
  crop: string;
  score: number;
  reason: string;
  image: string;
  details: {
    season: string;
    duration: string;
    expectedYield: string;
    requirements: string[];
  };
}

const mockRecommendations: CropRecommendation[] = [
  {
    id: '1',
    crop: 'Wheat',
    score: 95,
    reason: 'Perfect soil pH and nutrient levels for wheat cultivation',
  image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop', // external image
    details: {
      season: 'Rabi Season',
      duration: '120-150 days',
      expectedYield: '25-30 quintals/acre',
      requirements: ['Nitrogen: 120 kg/ha', 'Phosphorus: 60 kg/ha', 'Potassium: 40 kg/ha']
    }
  },
  {
    id: '2',
    crop: 'Rice',
    score: 88,
    reason: 'High organic matter content suitable for rice cultivation',
  image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=300&h=200&fit=crop', // external image
    details: {
      season: 'Kharif Season',
      duration: '90-120 days',
      expectedYield: '20-25 quintals/acre',
      requirements: ['Nitrogen: 100 kg/ha', 'Phosphorus: 50 kg/ha', 'Potassium: 30 kg/ha']
    }
  },
  {
    id: '3',
    crop: 'Sugarcane',
    score: 82,
    reason: 'Good water availability and climate conditions',
  image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=300&h=200&fit=crop', // external image
    details: {
      season: 'Year Round',
      duration: '12-18 months',
      expectedYield: '400-500 quintals/acre',
      requirements: ['Nitrogen: 280 kg/ha', 'Phosphorus: 90 kg/ha', 'Potassium: 150 kg/ha']
    }
  },
];

export default function CropRecommendationScreen({ navigation }: { navigation: any }) {
  const [selectedCrop, setSelectedCrop] = useState<CropRecommendation | null>(null);

  const getScoreColor = (score: number) => {
    if (score >= 90) return newTheme.colors.success;
    if (score >= 75) return newTheme.colors.warning;
    return newTheme.colors.danger;
  };

  const CropCard = ({ crop, isSelected, onPress }: { 
    crop: CropRecommendation; 
    isSelected: boolean; 
    onPress: () => void; 
  }) => (
    <TouchableOpacity onPress={onPress}>
      <ModernCard style={[styles.cropCard, isSelected && styles.selectedCard]}>
        <View style={styles.cropHeader}>
          <Image 
            source={{ uri: crop.image }}
            style={styles.cropImage}
            defaultSource={require('../assets/images/icon.png')}
          />
          <View style={styles.cropInfo}>
            <ModernText variant="h4" weight="bold">{crop.crop}</ModernText>
            <ModernText variant="caption" color="muted">{crop.details.season}</ModernText>
          </View>
          <View style={styles.scoreContainer}>
            <ModernText variant="h4" weight="bold" style={[styles.score, { color: getScoreColor(crop.score) }]}>
              {crop.score}%
            </ModernText>
            <ModernText variant="caption" color="muted">Match</ModernText>
          </View>
        </View>
        <ModernText variant="body" color="secondary" style={styles.reason}>
          {crop.reason}
        </ModernText>
        {isSelected && (
          <View style={styles.cropDetails}>
            <View style={styles.detailRow}>
              <Ionicons name="time-outline" size={16} color={newTheme.colors.primary} />
              <ModernText variant="caption" style={styles.detailText}>
                Duration: {crop.details.duration}
              </ModernText>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="trending-up-outline" size={16} color={newTheme.colors.primary} />
              <ModernText variant="caption" style={styles.detailText}>
                Expected Yield: {crop.details.expectedYield}
              </ModernText>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="cash-outline" size={16} color={newTheme.colors.success} />
              <ModernText variant="caption" style={styles.detailText}>
                {(() => {
                  const priceData = getCropPrice(crop.crop);
                  return priceData ? `Current Price: ${priceData.price}/quintal` : 'Price: Contact local mandi';
                })()}
              </ModernText>
            </View>
          </View>
        )}
      </ModernCard>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back-outline" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        <ModernText variant="h3" weight="bold" style={styles.headerTitle}>
          Crop Recommendations
        </ModernText>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter-outline" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Info Card */}
        <ModernCard style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle-outline" size={24} color={newTheme.colors.primary} />
            <ModernText variant="body" weight="semibold" style={styles.infoTitle}>
              AI-Powered Recommendations
            </ModernText>
          </View>
          <ModernText variant="caption" color="muted">
            Based on your soil analysis, climate data, and farming history, here are the best crop options for your field.
          </ModernText>
        </ModernCard>

        {/* Recommendations List */}
        <View style={styles.recommendationsContainer}>
          <ModernText variant="h4" weight="bold" style={styles.sectionTitle}>
            Top Recommendations
          </ModernText>
          
          {mockRecommendations.map((crop) => (
            <CropCard
              key={crop.id}
              crop={crop}
              isSelected={selectedCrop?.id === crop.id}
              onPress={() => setSelectedCrop(selectedCrop?.id === crop.id ? null : crop)}
            />
          ))}
        </View>

        {/* Action Buttons */}
        {selectedCrop && (
          <View style={styles.actionsContainer}>
            <ModernButton
              title="Get Detailed Plan"
              onPress={() => navigation?.navigate('CropPlan', { crop: selectedCrop })}
              variant="primary"
              icon="document-text-outline"
              fullWidth
            />
            <ModernButton
              title="Calculate Investment"
              onPress={() => navigation?.navigate('CropCalculator', { crop: selectedCrop })}
              variant="outline"
              icon="calculator-outline"
              fullWidth
            />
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
  backButton: {
    padding: 4,
  },
  headerTitle: {
    color: newTheme.colors.text,
    flex: 1,
    textAlign: 'center',
  },
  filterButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  infoCard: {
    padding: 16,
    marginBottom: 24,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoTitle: {
    marginLeft: 8,
    color: newTheme.colors.text,
  },
  recommendationsContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: newTheme.colors.text,
    marginBottom: 16,
  },
  cropCard: {
    padding: 16,
    marginBottom: 12,
  },
  selectedCard: {
    borderColor: newTheme.colors.primary,
    borderWidth: 2,
  },
  cropHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cropImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  cropInfo: {
    flex: 1,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  score: {
    marginBottom: 2,
  },
  reason: {
    marginBottom: 12,
  },
  cropDetails: {
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border,
    paddingTop: 12,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    marginLeft: 8,
    color: newTheme.colors.text,
  },
  actionsContainer: {
    gap: 12,
    marginBottom: 32,
  },
});