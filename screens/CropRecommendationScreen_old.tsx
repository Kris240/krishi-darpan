import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ModernText, ModernCard, ModernButton } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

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
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=300&h=200&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=300&h=200&fit=crop',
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
    score: 75,
    reason: 'Good water retention capacity',
    image: '🎋',
    details: {
      season: 'Year round',
      duration: '12-18 months',
      expectedYield: '400-500 quintals/acre',
      requirements: ['Nitrogen: 200 kg/ha', 'Phosphorus: 80 kg/ha', 'Potassium: 100 kg/ha']
    }
  }
];

export default function CropRecommendationScreen({ navigation }: { navigation: any }) {
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);

  const getScoreColor = (score: number) => {
    if (score >= 90) return newTheme.colors.success;
    if (score >= 75) return newTheme.colors.warning;
    return newTheme.colors.danger;
  };

  const CropRecommendationCard = ({ crop }: { crop: CropRecommendation }) => (
    <ModernCard style={styles.cropCard}>
      <View style={styles.cropHeader}>
        <View style={styles.cropInfo}>
          <ModernText style={styles.cropEmoji}>{crop.image}</ModernText>
          <View style={styles.cropDetails}>
            <ModernText variant="h4" style={styles.cropName}>{crop.crop}</ModernText>
            <ModernText variant="body" color="secondary">{crop.reason}</ModernText>
          </View>
        </View>
        
        <View style={styles.scoreContainer}>
          <View style={[styles.scoreCircle, { borderColor: getScoreColor(crop.score) }]}>
            <ModernText 
              variant="h3" 
              style={[styles.scoreText, { color: getScoreColor(crop.score) }] as any}
            >
              {crop.score}%
            </ModernText>
          </View>
          <ModernText variant="caption" color="secondary">Score</ModernText>
        </View>
      </View>

      <View style={styles.cropMetrics}>
        <View style={styles.metric}>
          <ModernText variant="caption" color="secondary">Season</ModernText>
          <ModernText variant="body" style={styles.metricValue}>{crop.details.season}</ModernText>
        </View>
        
        <View style={styles.metric}>
          <ModernText variant="caption" color="secondary">Duration</ModernText>
          <ModernText variant="body" style={styles.metricValue}>{crop.details.duration}</ModernText>
        </View>
        
        <View style={styles.metric}>
          <ModernText variant="caption" color="secondary">Expected Yield</ModernText>
          <ModernText variant="body" style={styles.metricValue}>{crop.details.expectedYield}</ModernText>
        </View>
      </View>

      <View style={styles.requirements}>
        <ModernText variant="h4" style={styles.requirementsTitle}>Nutrient Requirements</ModernText>
        {crop.details.requirements.map((req, index) => (
          <View key={index} style={styles.requirementItem}>
            <Ionicons name="nutrition" size={16} color={newTheme.colors.primary} />
            <ModernText variant="body" style={styles.requirementText}>{req}</ModernText>
          </View>
        ))}
      </View>

      <ModernButton
        title="View Products"
        variant="primary"
        size="sm"
        onPress={() => {}}
        style={styles.viewProductsButton}
      />
    </ModernCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        
        <ModernText variant="h3" style={styles.title}>
          Crop Recommendation
        </ModernText>
        
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ModernCard style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle" size={24} color={newTheme.colors.primary} />
            <ModernText variant="h4" style={styles.infoTitle}>
              Recommendations based on your soil analysis
            </ModernText>
          </View>
          <ModernText variant="body" color="secondary">
            These crop suggestions are tailored to your soil's pH level, nutrient content, 
            and organic matter for optimal growth and yield.
          </ModernText>
        </ModernCard>

        <View style={styles.recommendationsList}>
          {mockRecommendations.map((crop) => (
            <CropRecommendationCard key={crop.id} crop={crop} />
          ))}
        </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surface,
    ...newTheme.shadows.sm,
  },
  backButton: {
    padding: newTheme.spacing[2],
  },
  title: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
  },
  filterButton: {
    padding: newTheme.spacing[2],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: newTheme.spacing[6],
    gap: newTheme.spacing[5],
  },
  infoCard: {
    padding: newTheme.spacing[5],
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[3],
    marginBottom: newTheme.spacing[3],
  },
  infoTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    flex: 1,
  },
  recommendationsList: {
    gap: newTheme.spacing[4],
  },
  cropCard: {
    padding: newTheme.spacing[6],
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: newTheme.spacing[5],
  },
  cropInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: newTheme.spacing[4],
  },
  cropEmoji: {
    fontSize: 32,
  },
  cropDetails: {
    flex: 1,
  },
  cropName: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[1],
  },
  scoreContainer: {
    alignItems: 'center',
    gap: newTheme.spacing[2],
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    fontWeight: 'bold',
  },
  cropMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: newTheme.spacing[4],
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: newTheme.colors.border,
    marginBottom: newTheme.spacing[5],
  },
  metric: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    color: newTheme.colors.text,
    fontWeight: '500',
    marginTop: newTheme.spacing[1],
    textAlign: 'center',
  },
  requirements: {
    marginBottom: newTheme.spacing[5],
  },
  requirementsTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[3],
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[3],
    marginBottom: newTheme.spacing[2],
  },
  requirementText: {
    color: newTheme.colors.text,
    flex: 1,
  },
  viewProductsButton: {
    alignSelf: 'flex-start',
  },
});