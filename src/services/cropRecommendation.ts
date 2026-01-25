import { logger } from '../utils/logger';

export interface SoilData {
  ph: number;
  nitrogen: number; // ppm
  phosphorus: number; // ppm
  potassium: number; // ppm
  organicMatter: number; // percentage
  moisture: number; // percentage
  temperature: number; // Celsius
  ec: number; // Electrical conductivity (dS/m)
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number; // mm
  windSpeed: number;
  condition: string;
}

export interface CropRecommendation {
  id: string;
  name: string;
  scientificName: string;
  suitabilityScore: number; // 0-100
  reason: string;
  requirements: {
    ph: { min: number; max: number };
    temperature: { min: number; max: number };
    rainfall: { min: number; max: number };
    growingDays: number;
  };
  benefits: string[];
  plantingAdvice: string;
  expectedYield: string;
  marketPrice: string;
  riskFactors: string[];
  seasonality: 'Kharif' | 'Rabi' | 'Zaid' | 'Perennial';
}

export interface CropDatabase {
  [key: string]: {
    name: string;
    scientificName: string;
    requirements: {
      ph: { min: number; max: number };
      temperature: { min: number; max: number };
      rainfall: { min: number; max: number };
      nitrogen: { min: number; max: number };
      phosphorus: { min: number; max: number };
      potassium: { min: number; max: number };
      organicMatter: { min: number };
      growingDays: number;
    };
    benefits: string[];
    plantingAdvice: string;
    expectedYield: string;
    marketPrice: string;
    riskFactors: string[];
    seasonality: 'Kharif' | 'Rabi' | 'Zaid' | 'Perennial';
  };
}

const cropDatabase: CropDatabase = {
  rice: {
    name: 'Rice',
    scientificName: 'Oryza sativa',
    requirements: {
      ph: { min: 5.5, max: 7.0 },
      temperature: { min: 20, max: 35 },
      rainfall: { min: 1000, max: 2000 },
      nitrogen: { min: 40, max: 120 },
      phosphorus: { min: 10, max: 25 },
      potassium: { min: 15, max: 40 },
      organicMatter: { min: 1.5 },
      growingDays: 120,
    },
    benefits: ['High carbohydrate content', 'Staple food crop', 'Good market demand'],
    plantingAdvice: 'Plant during monsoon season with proper water management',
    expectedYield: '3-5 tons per hectare',
    marketPrice: '₹20-25 per kg',
    riskFactors: ['Water dependency', 'Pest attacks', 'Weather sensitivity'],
    seasonality: 'Kharif',
  },
  wheat: {
    name: 'Wheat',
    scientificName: 'Triticum aestivum',
    requirements: {
      ph: { min: 6.0, max: 7.5 },
      temperature: { min: 15, max: 25 },
      rainfall: { min: 300, max: 600 },
      nitrogen: { min: 60, max: 150 },
      phosphorus: { min: 15, max: 30 },
      potassium: { min: 20, max: 50 },
      organicMatter: { min: 1.0 },
      growingDays: 110,
    },
    benefits: ['High protein content', 'Excellent storage life', 'Multiple uses'],
    plantingAdvice: 'Sow in cool, dry weather with adequate irrigation',
    expectedYield: '4-6 tons per hectare',
    marketPrice: '₹22-28 per kg',
    riskFactors: ['Rust diseases', 'Heat stress', 'Late sowing'],
    seasonality: 'Rabi',
  },
  maize: {
    name: 'Maize',
    scientificName: 'Zea mays',
    requirements: {
      ph: { min: 5.8, max: 7.8 },
      temperature: { min: 21, max: 27 },
      rainfall: { min: 500, max: 800 },
      nitrogen: { min: 80, max: 200 },
      phosphorus: { min: 20, max: 40 },
      potassium: { min: 25, max: 60 },
      organicMatter: { min: 2.0 },
      growingDays: 90,
    },
    benefits: ['Versatile crop', 'Good fodder value', 'Industrial uses'],
    plantingAdvice: 'Plant in well-drained soil with proper spacing',
    expectedYield: '5-8 tons per hectare',
    marketPrice: '₹18-22 per kg',
    riskFactors: ['Stem borer', 'Drought stress', 'Wind damage'],
    seasonality: 'Kharif',
  },
  soybean: {
    name: 'Soybean',
    scientificName: 'Glycine max',
    requirements: {
      ph: { min: 6.0, max: 7.5 },
      temperature: { min: 20, max: 30 },
      rainfall: { min: 450, max: 700 },
      nitrogen: { min: 20, max: 40 }, // Lower due to nitrogen fixation
      phosphorus: { min: 25, max: 50 },
      potassium: { min: 30, max: 70 },
      organicMatter: { min: 1.5 },
      growingDays: 95,
    },
    benefits: ['Nitrogen fixation', 'High protein content', 'Oil extraction'],
    plantingAdvice: 'Inoculate seeds with rhizobium for better nodulation',
    expectedYield: '2-3 tons per hectare',
    marketPrice: '₹40-50 per kg',
    riskFactors: ['Yellow mosaic virus', 'Pod borer', 'Waterlogging'],
    seasonality: 'Kharif',
  },
  cotton: {
    name: 'Cotton',
    scientificName: 'Gossypium hirsutum',
    requirements: {
      ph: { min: 5.8, max: 8.0 },
      temperature: { min: 21, max: 30 },
      rainfall: { min: 500, max: 1000 },
      nitrogen: { min: 100, max: 250 },
      phosphorus: { min: 30, max: 60 },
      potassium: { min: 40, max: 100 },
      organicMatter: { min: 1.0 },
      growingDays: 180,
    },
    benefits: ['High economic value', 'Industrial importance', 'Export potential'],
    plantingAdvice: 'Ensure proper drainage and pest management',
    expectedYield: '15-20 quintals per hectare',
    marketPrice: '₹5000-6000 per quintal',
    riskFactors: ['Bollworm attack', 'Bacterial blight', 'Weather dependency'],
    seasonality: 'Kharif',
  },
  sugarcane: {
    name: 'Sugarcane',
    scientificName: 'Saccharum officinarum',
    requirements: {
      ph: { min: 6.0, max: 8.5 },
      temperature: { min: 20, max: 30 },
      rainfall: { min: 1000, max: 1500 },
      nitrogen: { min: 150, max: 300 },
      phosphorus: { min: 40, max: 80 },
      potassium: { min: 60, max: 120 },
      organicMatter: { min: 2.5 },
      growingDays: 365,
    },
    benefits: ['Long crop duration', 'Multiple products', 'Ratoon crops'],
    plantingAdvice: 'Plant healthy setts with proper irrigation management',
    expectedYield: '70-100 tons per hectare',
    marketPrice: '₹300-350 per quintal',
    riskFactors: ['Red rot', 'Drought periods', 'High water requirement'],
    seasonality: 'Perennial',
  },
  tomato: {
    name: 'Tomato',
    scientificName: 'Solanum lycopersicum',
    requirements: {
      ph: { min: 6.0, max: 7.0 },
      temperature: { min: 18, max: 29 },
      rainfall: { min: 400, max: 600 },
      nitrogen: { min: 80, max: 150 },
      phosphorus: { min: 40, max: 80 },
      potassium: { min: 80, max: 150 },
      organicMatter: { min: 2.0 },
      growingDays: 75,
    },
    benefits: ['High market value', 'Rich in vitamins', 'Year-round cultivation'],
    plantingAdvice: 'Use disease-resistant varieties with proper staking',
    expectedYield: '25-40 tons per hectare',
    marketPrice: '₹15-25 per kg',
    riskFactors: ['Late blight', 'Fruit borer', 'Market fluctuations'],
    seasonality: 'Rabi',
  },
  onion: {
    name: 'Onion',
    scientificName: 'Allium cepa',
    requirements: {
      ph: { min: 6.0, max: 7.5 },
      temperature: { min: 13, max: 24 },
      rainfall: { min: 350, max: 550 },
      nitrogen: { min: 60, max: 120 },
      phosphorus: { min: 25, max: 50 },
      potassium: { min: 50, max: 100 },
      organicMatter: { min: 1.5 },
      growingDays: 110,
    },
    benefits: ['Essential vegetable', 'Good storage life', 'Export potential'],
    plantingAdvice: 'Transplant at proper spacing with adequate drainage',
    expectedYield: '20-30 tons per hectare',
    marketPrice: '₹10-20 per kg',
    riskFactors: ['Purple blotch', 'Thrips', 'Storage losses'],
    seasonality: 'Rabi',
  },
};

class CropRecommendationService {
  /**
   * Calculate suitability score for a crop based on soil and weather conditions
   */
  private calculateSuitabilityScore(
    cropId: string,
    soilData: SoilData,
    weatherData: WeatherData,
    rainfall: number
  ): number {
    const crop = cropDatabase[cropId];
    if (!crop) return 0;

    let score = 0;
    let maxScore = 0;

    // pH score (weight: 20)
    maxScore += 20;
    if (soilData.ph >= crop.requirements.ph.min && soilData.ph <= crop.requirements.ph.max) {
      score += 20;
    } else {
      const phDeviation = Math.min(
        Math.abs(soilData.ph - crop.requirements.ph.min),
        Math.abs(soilData.ph - crop.requirements.ph.max)
      );
      score += Math.max(0, 20 - phDeviation * 5);
    }

    // Temperature score (weight: 20)
    maxScore += 20;
    if (weatherData.temperature >= crop.requirements.temperature.min && 
        weatherData.temperature <= crop.requirements.temperature.max) {
      score += 20;
    } else {
      const tempDeviation = Math.min(
        Math.abs(weatherData.temperature - crop.requirements.temperature.min),
        Math.abs(weatherData.temperature - crop.requirements.temperature.max)
      );
      score += Math.max(0, 20 - tempDeviation * 2);
    }

    // Rainfall score (weight: 15)
    maxScore += 15;
    if (rainfall >= crop.requirements.rainfall.min && rainfall <= crop.requirements.rainfall.max) {
      score += 15;
    } else {
      const rainfallDeviation = Math.min(
        Math.abs(rainfall - crop.requirements.rainfall.min),
        Math.abs(rainfall - crop.requirements.rainfall.max)
      );
      score += Math.max(0, 15 - rainfallDeviation * 0.01);
    }

    // Nitrogen score (weight: 15)
    maxScore += 15;
    if (soilData.nitrogen >= crop.requirements.nitrogen.min && 
        soilData.nitrogen <= crop.requirements.nitrogen.max) {
      score += 15;
    } else {
      const nDeviation = Math.min(
        Math.abs(soilData.nitrogen - crop.requirements.nitrogen.min),
        Math.abs(soilData.nitrogen - crop.requirements.nitrogen.max)
      );
      score += Math.max(0, 15 - nDeviation * 0.2);
    }

    // Phosphorus score (weight: 10)
    maxScore += 10;
    if (soilData.phosphorus >= crop.requirements.phosphorus.min && 
        soilData.phosphorus <= crop.requirements.phosphorus.max) {
      score += 10;
    } else {
      const pDeviation = Math.min(
        Math.abs(soilData.phosphorus - crop.requirements.phosphorus.min),
        Math.abs(soilData.phosphorus - crop.requirements.phosphorus.max)
      );
      score += Math.max(0, 10 - pDeviation * 0.3);
    }

    // Potassium score (weight: 10)
    maxScore += 10;
    if (soilData.potassium >= crop.requirements.potassium.min && 
        soilData.potassium <= crop.requirements.potassium.max) {
      score += 10;
    } else {
      const kDeviation = Math.min(
        Math.abs(soilData.potassium - crop.requirements.potassium.min),
        Math.abs(soilData.potassium - crop.requirements.potassium.max)
      );
      score += Math.max(0, 10 - kDeviation * 0.2);
    }

    // Organic matter score (weight: 10)
    maxScore += 10;
    if (soilData.organicMatter >= crop.requirements.organicMatter.min) {
      score += 10;
    } else {
      score += Math.max(0, soilData.organicMatter * 5);
    }

    return Math.round((score / maxScore) * 100);
  }

  /**
   * Generate reason for recommendation based on conditions
   */
  private generateRecommendationReason(
    cropId: string,
    soilData: SoilData,
    weatherData: WeatherData,
    suitabilityScore: number
  ): string {
    const crop = cropDatabase[cropId];
    const reasons: string[] = [];

    if (suitabilityScore >= 80) {
      reasons.push('Excellent match for current conditions');
    } else if (suitabilityScore >= 60) {
      reasons.push('Good match with minor adjustments needed');
    } else if (suitabilityScore >= 40) {
      reasons.push('Moderate suitability with careful management');
    } else {
      reasons.push('Low suitability, consider alternatives');
    }

    // Specific condition analysis
    if (soilData.ph >= crop.requirements.ph.min && soilData.ph <= crop.requirements.ph.max) {
      reasons.push('optimal soil pH');
    }

    if (weatherData.temperature >= crop.requirements.temperature.min && 
        weatherData.temperature <= crop.requirements.temperature.max) {
      reasons.push('suitable temperature range');
    }

    if (soilData.nitrogen >= crop.requirements.nitrogen.min) {
      reasons.push('adequate nitrogen levels');
    }

    return reasons.join(', ');
  }

  /**
   * Get crop recommendations based on soil and weather data
   */
  public getCropRecommendations(
    soilData: SoilData,
    weatherData: WeatherData,
    currentSeason: 'Kharif' | 'Rabi' | 'Zaid',
    annualRainfall: number = 600
  ): CropRecommendation[] {
    logger.info('Generating crop recommendations', { soilData, weatherData, currentSeason });

    const recommendations: CropRecommendation[] = [];

    Object.keys(cropDatabase).forEach(cropId => {
      const crop = cropDatabase[cropId];
      
      // Filter by season (allow perennial crops in all seasons)
      if (crop.seasonality !== currentSeason && crop.seasonality !== 'Perennial') {
        return;
      }

      const suitabilityScore = this.calculateSuitabilityScore(
        cropId,
        soilData,
        weatherData,
        annualRainfall
      );

      const reason = this.generateRecommendationReason(
        cropId,
        soilData,
        weatherData,
        suitabilityScore
      );

      recommendations.push({
        id: cropId,
        name: crop.name,
        scientificName: crop.scientificName,
        suitabilityScore,
        reason,
        requirements: {
          ph: crop.requirements.ph,
          temperature: crop.requirements.temperature,
          rainfall: crop.requirements.rainfall,
          growingDays: crop.requirements.growingDays,
        },
        benefits: crop.benefits,
        plantingAdvice: crop.plantingAdvice,
        expectedYield: crop.expectedYield,
        marketPrice: crop.marketPrice,
        riskFactors: crop.riskFactors,
        seasonality: crop.seasonality,
      });
    });

    // Sort by suitability score (highest first)
    recommendations.sort((a, b) => b.suitabilityScore - a.suitabilityScore);

    logger.info('Generated crop recommendations', { 
      count: recommendations.length,
      topCrop: recommendations[0]?.name,
      topScore: recommendations[0]?.suitabilityScore 
    });

    return recommendations.slice(0, 5); // Return top 5 recommendations
  }

  /**
   * Get detailed crop information by ID
   */
  public getCropDetails(cropId: string) {
    return cropDatabase[cropId] || null;
  }

  /**
   * Get seasonal crop suggestions
   */
  public getSeasonalCrops(season: 'Kharif' | 'Rabi' | 'Zaid') {
    return Object.keys(cropDatabase)
      .filter(cropId => {
        const crop = cropDatabase[cropId];
        return crop.seasonality === season || crop.seasonality === 'Perennial';
      })
      .map(cropId => ({
        id: cropId,
        name: cropDatabase[cropId].name,
        seasonality: cropDatabase[cropId].seasonality,
      }));
  }
}

export const cropRecommendationService = new CropRecommendationService();