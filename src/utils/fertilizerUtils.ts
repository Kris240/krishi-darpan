import fertRules from '../../fert_rules.json';
import thresholds from '../../thresholds.json';

// Types for soil nutrient status
export type NutrientLevel = 'Low' | 'Medium' | 'High';
export type pHLevel = 'Acidic' | 'Slightly alkaline' | 'Moderately alkaline' | 'Normal';
export type Micronutrient = 'Zn' | 'B' | 'S' | 'Fe' | 'Cu' | 'Mn';

// Type for fertilizer recommendation
export interface FertilizerRecommendation {
  fert_name: string;
  nutrient_content?: string;
  notes?: string;
  application_rate?: string;
  timing?: string;
}

/**
 * Determine the level of a nutrient based on thresholds
 */
export const getNutrientLevel = (nutrient: 'N' | 'P' | 'K', value: number): NutrientLevel => {
  if (!value) return 'Medium'; // Default if no value

  if (value < thresholds[nutrient].low) {
    return 'Low';
  } else if (value <= thresholds[nutrient].medium) {
    return 'Medium';
  } else {
    return 'High';
  }
};

/**
 * Determine pH status based on thresholds
 */
export const getPHLevel = (value: number): pHLevel => {
  if (!value) return 'Normal'; // Default if no value

  if (value < thresholds.pH.acidic) {
    return 'Acidic';
  } else if (value <= thresholds.pH.normal_upper) {
    return 'Normal';
  } else if (value <= thresholds.pH.slightly_alkaline_upper) {
    return 'Slightly alkaline';
  } else {
    return 'Moderately alkaline';
  }
};

/**
 * Get fertilizer recommendations based on soil nutrient levels
 */
export const getFertilizerRecommendations = (
  nitrogenValue: number,
  phosphorusValue: number, 
  potassiumValue: number,
  phValue: number,
  micronutrients?: Record<Micronutrient, 'Deficient' | 'Sufficient'>
): FertilizerRecommendation[] => {
  const recommendations: FertilizerRecommendation[] = [];
  
  // Get nutrient levels
  const nLevel = getNutrientLevel('N', nitrogenValue);
  const pLevel = getNutrientLevel('P', phosphorusValue);
  const kLevel = getNutrientLevel('K', potassiumValue);
  const phLevel = getPHLevel(phValue);
  
  // Count deficient primary nutrients
  const deficientPrimaryCount = [
    nLevel === 'Low' ? 1 : 0,
    pLevel === 'Low' ? 1 : 0,
    kLevel === 'Low' ? 1 : 0
  ].reduce((a, b) => a + b, 0);
  
  // Add recommendations for primary nutrients (N, P, K)
  if (deficientPrimaryCount >= 2) {
    // If multiple primary nutrients are deficient, recommend NPK blend
    const compositeRecs = fertRules.composite_rules.multiple_primary_deficiencies.recommend;
    recommendations.push(...compositeRecs);
  } else {
    // Handle individual nutrients
    if (nLevel === 'Low' || nLevel === 'Medium') {
      recommendations.push(...fertRules.major.N[nLevel]);
    }
    
    if (pLevel === 'Low' || pLevel === 'Medium') {
      recommendations.push(...fertRules.major.P[pLevel]);
    }
    
    if (kLevel === 'Low') {
      recommendations.push(...fertRules.major.K[kLevel]);
    }
  }
  
  // Add pH correction if needed
  if (phLevel !== 'Normal') {
    if (fertRules.ph_adjust[phLevel]) {
      recommendations.push(...fertRules.ph_adjust[phLevel]);
    }
  }
  
  // Handle micronutrients if provided
  if (micronutrients) {
    Object.entries(micronutrients).forEach(([nutrient, status]) => {
      if (status === 'Deficient' && fertRules.micronutrients[nutrient as Micronutrient]) {
        recommendations.push(...fertRules.micronutrients[nutrient as Micronutrient].Deficient);
      }
    });
  }
  
  // Add default zinc recommendation for all crops (common in most soils)
  if (!micronutrients || !micronutrients.Zn) {
    recommendations.push(...fertRules.micronutrients.Zn.Deficient);
  }
  
  return recommendations;
};

/**
 * Generate a user-friendly description of the recommendation
 */
export const getRecommendationDescription = (recommendation: FertilizerRecommendation): string => {
  let description = `${recommendation.fert_name}`;
  
  if (recommendation.nutrient_content) {
    description += ` (${recommendation.nutrient_content})`;
  }
  
  if (recommendation.notes) {
    description += `\n${recommendation.notes}`;
  }
  
  return description;
};