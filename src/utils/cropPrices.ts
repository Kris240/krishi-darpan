import { logger } from './logger';

// Import the crop prices data
const cropPricesData = require('../../assets/crops_prices.json');

export interface CropPrice {
  crop: string;
  price: string;
  unit: string;
  pricePerKg?: number;
  pricePerQuintal?: number;
  district?: string;
  source?: string;
}

export interface MarketData {
  currentPrice: number;
  priceChange: number;
  formattedPrice: string;
  unit: string;
}

/**
 * Get formatted crop price data from the JSON file
 */
export const getCropPrice = (cropName: string): CropPrice | null => {
  try {
    // Normalize crop name to match JSON keys
    const normalizedCropName = normalizeCropName(cropName);
    logger.info(`Looking for crop price: ${cropName} (normalized: ${normalizedCropName})`);
    
    const priceData = cropPricesData[normalizedCropName];
    
    if (!priceData) {
      logger.warn(`No price data found for crop: ${cropName} (normalized: ${normalizedCropName})`);
      return null;
    }

    // Use Punjab average price if available, otherwise use district prices
    const primaryPrice = priceData.Punjab_Avg_Price_INR || 
                        priceData.Ludhiana_Price_INR || 
                        priceData.Jalandhar_Price_INR;
    
    if (!primaryPrice) {
      logger.warn(`No valid price found for crop: ${cropName}`);
      return null;
    }

    const price = parseInt(primaryPrice);
    const unit = priceData.Unit || '₹/quintal (100 kg)';
    
    return {
      crop: cropName,
      price: `₹${price.toLocaleString()}`,
      unit: 'quintal',
      pricePerQuintal: price,
      pricePerKg: Math.round(price / 100), // Convert quintal to kg
      source: priceData.Source_Note
    };
  } catch (error) {
    logger.error(`Error getting crop price for ${cropName}:`, error as Error);
    return null;
  }
};

/**
 * Get all available crop prices
 */
export const getAllCropPrices = (): CropPrice[] => {
  try {
    const cropPrices: CropPrice[] = [];
    
    Object.keys(cropPricesData).forEach(cropKey => {
      const displayName = formatCropDisplayName(cropKey);
      const price = getCropPrice(displayName);
      if (price) {
        cropPrices.push(price);
      }
    });
    
    return cropPrices.sort((a, b) => a.crop.localeCompare(b.crop));
  } catch (error) {
    logger.error('Error getting all crop prices:', error as Error);
    return [];
  }
};

/**
 * Get market data for AI analytics (returns price per quintal)
 */
export const getMarketDataForCrop = (cropName: string): MarketData | null => {
  try {
    const cropPrice = getCropPrice(cropName);
    if (!cropPrice || !cropPrice.pricePerQuintal) {
      return null;
    }

    // Simulate small market fluctuation (-2% to +2%)
    const fluctuation = (Math.random() - 0.5) * 0.04;
    const currentPrice = cropPrice.pricePerQuintal * (1 + fluctuation);
    const priceChange = fluctuation * 100;

    return {
      currentPrice: Math.round(currentPrice),
      priceChange: Math.round(priceChange * 100) / 100,
      formattedPrice: `₹${Math.round(currentPrice).toLocaleString()} /quintal`,
      unit: 'quintal'
    };
  } catch (error) {
    logger.error(`Error getting market data for ${cropName}:`, error as Error);
    return null;
  }
};

/**
 * Get prices for common crops for quick display
 */
export const getPopularCropPrices = (): CropPrice[] => {
  // Only show 3 popular crops for quick display
  const popularCrops = ['Wheat', 'Rice', 'Cotton'];
  return popularCrops
    .map(crop => getCropPrice(crop))
    .filter(price => price !== null) as CropPrice[];
};

/**
 * Normalize crop name to match JSON keys
 */
function normalizeCropName(cropName: string): string {
  const nameMapping: { [key: string]: string } = {
    'Wheat': 'Wheat',
    'Rice': 'Rice', 
    'Cotton': 'Cotton',
    'Maize': 'Maize',
    'Corn': 'Maize',
    'Groundnut': 'Groundnut',
    'Gram': 'Gram (Chana)',
    'Chana': 'Gram (Chana)',
    'Moong': 'Moong (Green Gram)',
    'Green Gram': 'Moong (Green Gram)',
    'Urad': 'Urad (Black Gram)',
    'Black Gram': 'Urad (Black Gram)',
    'Arhar': 'Arhar (Pigeon Pea)',
    'Pigeon Pea': 'Arhar (Pigeon Pea)',
    'Mustard': 'Mustard (Rapeseed)',
    'Rapeseed': 'Rapeseed',
    'Barley': 'Barley',
    'Sesame': 'Sesame (Til)',
    'Til': 'Sesame (Til)',
    'Sugarcane': 'Sugarcane',
    'Tomato': 'Tomato',
    'Brinjal': 'Brinjal',
    'Okra': 'Okra (Bhindi)',
    'Bhindi': 'Okra (Bhindi)',
    'Onion': 'Onion',
    'Potato': 'Potato',
    'Lentil': 'Lentil (Masoor)',
    'Masoor': 'Lentil (Masoor)',
    'Kinnow': 'Kinnow',
    'Pearl millet': 'Pearl_millet (Bajra)',
    'Bajra': 'Pearl_millet (Bajra)',
    'Sorghum': 'Sorghum (Jowar)',
    'Jowar': 'Sorghum (Jowar)'
  };

  return nameMapping[cropName] || cropName;
}

/**
 * Format crop key to display name
 */
function formatCropDisplayName(cropKey: string): string {
  // Remove underscores and parenthetical info for display
  return cropKey
    .replace(/_/g, ' ')
    .replace(/\s*\([^)]*\)/g, '') // Remove content in parentheses
    .replace(/\b\w/g, l => l.toUpperCase()); // Capitalize first letter of each word
}

/**
 * Search crops by name
 */
export const searchCrops = (query: string): CropPrice[] => {
  if (!query.trim()) return getAllCropPrices();
  
  const allPrices = getAllCropPrices();
  const lowerQuery = query.toLowerCase();
  
  return allPrices.filter(crop => 
    crop.crop.toLowerCase().includes(lowerQuery)
  );
};