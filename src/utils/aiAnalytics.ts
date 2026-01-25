import { logger } from '../utils/logger';
import { getMarketDataForCrop } from './cropPrices';

interface FieldData {
  id: string;
  ndvi: number;
  soilMoisture: number;
  temperature: number;
  humidity: number;
  timestamp: number;
}

interface WeatherData {
  temperature: number;
  humidity: number;
  precipitation: number;
  windSpeed: number;
  timestamp: number;
}

interface CropPrediction {
  yieldPrediction: number;
  confidence: number;
  factors: {
    weather: number;
    soil: number;
    irrigation: number;
    pest: number;
  };
  recommendations: string[];
}

interface IrrigationOptimization {
  shouldIrrigate: boolean;
  optimalTime: string;
  duration: number; // minutes
  waterAmount: number; // liters
  reasoning: string;
}

interface PestRiskAssessment {
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  confidence: number;
  pests: {
    name: string;
    probability: number;
    severity: number;
  }[];
  preventionMeasures: string[];
}

interface MarketInsight {
  cropType: string;
  currentPrice: number;
  priceChange: number;
  optimalSellTime: string;
  priceProjection: {
    week1: number;
    month1: number;
    month3: number;
  };
}

class AIAnalyticsEngine {
  private static instance: AIAnalyticsEngine;
  
  static getInstance(): AIAnalyticsEngine {
    if (!AIAnalyticsEngine.instance) {
      AIAnalyticsEngine.instance = new AIAnalyticsEngine();
    }
    return AIAnalyticsEngine.instance;
  }

  async generateCropPrediction(fieldData: FieldData[], weatherData: WeatherData[]): Promise<CropPrediction> {
    try {
      // Simulate advanced ML model processing
      await new Promise(resolve => setTimeout(resolve, 1000));

      const avgNDVI = fieldData.reduce((sum, data) => sum + data.ndvi, 0) / fieldData.length;
      const avgSoilMoisture = fieldData.reduce((sum, data) => sum + data.soilMoisture, 0) / fieldData.length;
      const avgTemp = weatherData.reduce((sum, data) => sum + data.temperature, 0) / weatherData.length;
      const avgHumidity = weatherData.reduce((sum, data) => sum + data.humidity, 0) / weatherData.length;

      // Advanced yield prediction algorithm (simplified for demo)
      const baseYield = 4.2; // tons per acre
      const ndviMultiplier = (avgNDVI - 0.3) / 0.7; // Normalize NDVI to 0-1
      const moistureMultiplier = Math.min(avgSoilMoisture / 80, 1); // Optimal at 80%
      const tempMultiplier = avgTemp >= 20 && avgTemp <= 30 ? 1 : 0.8;
      
      const yieldPrediction = baseYield * ndviMultiplier * moistureMultiplier * tempMultiplier;
      const confidence = Math.min(0.95, 0.6 + (fieldData.length * 0.05)); // More data = higher confidence

      const factors = {
        weather: Math.round(tempMultiplier * 100),
        soil: Math.round(moistureMultiplier * 100),
        irrigation: avgSoilMoisture > 60 ? 85 : 65,
        pest: this.calculatePestFactor(avgTemp, avgHumidity),
      };

      const recommendations = this.generateRecommendations(factors, avgNDVI, avgSoilMoisture);

      logger.info('Generated crop prediction', { yieldPrediction, confidence });

      return {
        yieldPrediction: Math.round(yieldPrediction * 100) / 100,
        confidence: Math.round(confidence * 100) / 100,
        factors,
        recommendations,
      };
    } catch (error) {
      logger.error('Failed to generate crop prediction', error as Error);
      throw error;
    }
  }

  async optimizeIrrigation(fieldData: FieldData, weatherForecast: WeatherData[]): Promise<IrrigationOptimization> {
    try {
      // Advanced irrigation optimization algorithm
      const currentMoisture = fieldData.soilMoisture;
      const upcomingRain = weatherForecast.reduce((sum, day) => sum + day.precipitation, 0);
      const avgTemp = weatherForecast.reduce((sum, day) => sum + day.temperature, 0) / weatherForecast.length;
      
      let shouldIrrigate = false;
      let optimalTime = '';
      let duration = 0;
      let waterAmount = 0;
      let reasoning = '';

      if (currentMoisture < 40) {
        shouldIrrigate = true;
        reasoning = 'Critical soil moisture level detected';
        duration = 45;
        waterAmount = 200;
        optimalTime = '6:00 AM';
      } else if (currentMoisture < 60 && upcomingRain < 10) {
        shouldIrrigate = true;
        reasoning = 'Low soil moisture with minimal rain forecast';
        duration = 30;
        waterAmount = 150;
        optimalTime = '7:00 AM';
      } else if (upcomingRain > 25) {
        shouldIrrigate = false;
        reasoning = 'Sufficient rainfall expected in forecast';
      } else {
        shouldIrrigate = false;
        reasoning = 'Current moisture levels are adequate';
      }

      logger.info('Generated irrigation optimization', { shouldIrrigate, optimalTime });

      return {
        shouldIrrigate,
        optimalTime,
        duration,
        waterAmount,
        reasoning,
      };
    } catch (error) {
      logger.error('Failed to optimize irrigation', error as Error);
      throw error;
    }
  }

  async assessPestRisk(fieldData: FieldData, weatherData: WeatherData[]): Promise<PestRiskAssessment> {
    try {
      const avgTemp = weatherData.reduce((sum, data) => sum + data.temperature, 0) / weatherData.length;
      const avgHumidity = weatherData.reduce((sum, data) => sum + data.humidity, 0) / weatherData.length;
      const avgMoisture = fieldData.soilMoisture;

      // Pest risk assessment based on environmental conditions
      let riskLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
      let confidence = 0.8;
      const pests = [];

      if (avgTemp > 25 && avgHumidity > 70) {
        riskLevel = 'High';
        pests.push(
          { name: 'Aphids', probability: 0.8, severity: 3 },
          { name: 'Spider Mites', probability: 0.6, severity: 2 }
        );
      } else if (avgTemp > 20 && avgMoisture > 80) {
        riskLevel = 'Medium';
        pests.push(
          { name: 'Fungal Diseases', probability: 0.7, severity: 3 },
          { name: 'Root Rot', probability: 0.5, severity: 4 }
        );
      } else if (avgTemp < 15 && avgHumidity > 80) {
        riskLevel = 'Medium';
        pests.push(
          { name: 'Slugs and Snails', probability: 0.6, severity: 2 }
        );
      }

      const preventionMeasures = this.generatePreventionMeasures(riskLevel, pests);

      logger.info('Generated pest risk assessment', { riskLevel, confidence });

      return {
        riskLevel,
        confidence,
        pests,
        preventionMeasures,
      };
    } catch (error) {
      logger.error('Failed to assess pest risk', error as Error);
      throw error;
    }
  }

  async generateMarketInsights(cropType: string): Promise<MarketInsight> {
    try {
      // Simulate market data analysis
      await new Promise(resolve => setTimeout(resolve, 800));

      // Get real market data from crop prices
      const marketData = getMarketDataForCrop(cropType);
      
      if (!marketData) {
        // Fallback to old method if crop not found in price data
        const basePrice = this.getBasePriceForCrop(cropType);
        const marketVolatility = Math.random() * 0.2 - 0.1;
        const currentPrice = basePrice * (1 + marketVolatility);
        const priceChange = (Math.random() - 0.5) * 20;
        
        const week1 = currentPrice * (1 + (Math.random() * 0.1 - 0.05));
        const month1 = currentPrice * (1 + (Math.random() * 0.2 - 0.1));
        const month3 = currentPrice * (1 + (Math.random() * 0.3 - 0.15));

        return {
          cropType,
          currentPrice: Math.round(currentPrice * 100) / 100,
          priceChange: Math.round(priceChange * 100) / 100,
          optimalSellTime: month1 > currentPrice ? '1 month' : 'Now',
          priceProjection: {
            week1: Math.round(week1 * 100) / 100,
            month1: Math.round(month1 * 100) / 100,
            month3: Math.round(month3 * 100) / 100,
          },
        };
      }

      // Use real market data
      const currentPrice = marketData.currentPrice;
      const priceChange = marketData.priceChange;
      
      // Simulate realistic price projections based on current price
      const week1 = currentPrice * (1 + (Math.random() * 0.05 - 0.025)); // ±2.5%
      const month1 = currentPrice * (1 + (Math.random() * 0.1 - 0.05)); // ±5%
      const month3 = currentPrice * (1 + (Math.random() * 0.15 - 0.075)); // ±7.5%

      const optimalSellTime = month1 > currentPrice ? '1 month' : 'Now';

      logger.info('Generated market insights with real data', { cropType, currentPrice });

      return {
        cropType,
        currentPrice: Math.round(currentPrice * 100) / 100,
        priceChange: Math.round(priceChange * 100) / 100,
        optimalSellTime,
        priceProjection: {
          week1: Math.round(week1 * 100) / 100,
          month1: Math.round(month1 * 100) / 100,
          month3: Math.round(month3 * 100) / 100,
        },
      };
    } catch (error) {
      logger.error('Failed to generate market insights', error as Error);
      throw error;
    }
  }

  private calculatePestFactor(temperature: number, humidity: number): number {
    if (temperature > 25 && humidity > 70) return 40; // High pest risk
    if (temperature > 20 && humidity > 60) return 70; // Medium pest risk
    return 85; // Low pest risk
  }

  private generateRecommendations(factors: any, ndvi: number, soilMoisture: number): string[] {
    const recommendations = [];

    if (factors.soil < 70) {
      recommendations.push('Consider irrigation to improve soil moisture');
    }
    
    if (ndvi < 0.6) {
      recommendations.push('Monitor crop health and consider fertilization');
    }
    
    if (factors.pest < 70) {
      recommendations.push('Implement pest monitoring and prevention measures');
    }
    
    if (factors.weather < 80) {
      recommendations.push('Protect crops from adverse weather conditions');
    }

    return recommendations;
  }

  private generatePreventionMeasures(riskLevel: string, pests: any[]): string[] {
    const measures = [];

    if (riskLevel === 'High' || riskLevel === 'Critical') {
      measures.push('Increase monitoring frequency to daily inspections');
      measures.push('Consider preventive pesticide application');
    }

    if (pests.some(p => p.name.includes('Fungal'))) {
      measures.push('Improve air circulation between plants');
      measures.push('Reduce watering frequency');
    }

    if (pests.some(p => p.name.includes('Aphids'))) {
      measures.push('Introduce beneficial insects like ladybugs');
      measures.push('Use reflective mulch to deter aphids');
    }

    return measures.length > 0 ? measures : ['Continue regular monitoring'];
  }

  private getBasePriceForCrop(cropType: string): number {
    const prices: { [key: string]: number } = {
      'Corn': 4.50,
      'Wheat': 6.20,
      'Soybeans': 12.80,
      'Rice': 14.50,
      'Cotton': 68.30,
    };
    
    return prices[cropType] || 5.00;
  }
}

export const aiAnalytics = AIAnalyticsEngine.getInstance();