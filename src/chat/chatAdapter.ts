import { log } from '../lib/logger';
import { CurrentCrop, SHCData, User, WeatherData } from '../store/useAppStore';

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
  context?: ChatContext;
}

export interface ChatContext {
  crop?: string;
  hasSHC?: boolean;
  shcMetrics?: Record<string, string | number>;
  location?: {
    lat: number;
    lon: number;
  };
  weather?: WeatherData['current'];
}

export interface ChatResponse {
  message: string;
  suggestions?: string[];
}

/**
 * Format context for chat responses
 */
export function formatChatContext(
  user: User | null,
  currentCrop: CurrentCrop | null,
  shc: SHCData | null,
  weather: WeatherData | null
): ChatContext {
  const context: ChatContext = {};

  // Add crop information
  if (currentCrop) {
    if (currentCrop.selection === 'Other' && currentCrop.otherText) {
      context.crop = currentCrop.otherText;
    } else {
      context.crop = currentCrop.selection;
    }
  }

  // Add SHC information
  if (shc && Object.keys(shc.parsed).length > 0) {
    context.hasSHC = true;
    context.shcMetrics = shc.parsed;
  } else {
    context.hasSHC = false;
  }

  // Add location information
  if (user?.location) {
    context.location = user.location;
  }

  // Add current weather
  if (weather?.current) {
    context.weather = weather.current;
  }

  return context;
}

/**
 * Generate contextual suggestions based on user state
 */
export function generateSuggestions(
  currentCrop: CurrentCrop | null,
  hasSHC: boolean,
  hasWeather: boolean
): string[] {
  const suggestions: string[] = [];

  // Base suggestions
  if (!hasSHC) {
    suggestions.push('Upload SHC');
  }

  if (!hasWeather) {
    suggestions.push('Weather now');
  }

  suggestions.push('Fertilizer basics');

  // Crop-specific suggestions
  if (currentCrop?.isSupported) {
    switch (currentCrop.selection.toLowerCase()) {
      case 'wheat':
        suggestions.push('Wheat fertilizer schedule');
        suggestions.push('Wheat disease prevention');
        break;
      case 'rice':
        suggestions.push('Rice water management');
        suggestions.push('Rice nutrient needs');
        break;
      case 'maize':
      case 'corn':
        suggestions.push('Maize planting tips');
        suggestions.push('Maize pest control');
        break;
      case 'cotton':
        suggestions.push('Cotton soil requirements');
        suggestions.push('Cotton irrigation');
        break;
      case 'potato':
        suggestions.push('Potato disease management');
        suggestions.push('Potato harvest timing');
        break;
      case 'tomato':
        suggestions.push('Tomato fertilizer program');
        suggestions.push('Tomato pest management');
        break;
      default:
        suggestions.push(`${currentCrop.selection} growing tips`);
        break;
    }
  }

  // SHC-specific suggestions
  if (hasSHC) {
    suggestions.push('Interpret my soil test');
    suggestions.push('Fertilizer recommendations');
  }

  // Weather-specific suggestions
  if (hasWeather) {
    suggestions.push('Best spray timing');
    suggestions.push('Irrigation schedule');
  }

  return suggestions.slice(0, 4); // Limit to 4 suggestions
}

/**
 * Canned responses for common queries
 */
const CANNED_RESPONSES: Record<string, (context: ChatContext) => ChatResponse> = {
  'fertilizer basics': (context) => ({
    message: `Here are basic fertilizer guidelines:\n\n• NPK (Nitrogen, Phosphorus, Potassium) are primary nutrients\n• Apply based on soil test results${context.hasSHC ? ' (I can see you have uploaded your SHC!)' : ''}\n• Time applications with crop growth stages\n• Consider soil pH for nutrient availability${context.crop ? `\n\nFor ${context.crop}, I recommend focusing on balanced nutrition during early growth.` : ''}`,
    suggestions: context.hasSHC ? ['Interpret my soil test', 'NPK ratios'] : ['Upload SHC', 'NPK ratios'],
  }),

  'upload shc': () => ({
    message: 'Great! Upload your Soil Health Card to get personalized recommendations. I can read the test results and suggest fertilizers based on your soil\'s nutrient levels.\n\nUse the camera button on the home screen to scan your SHC.',
    suggestions: ['Fertilizer basics', 'What is SHC?'],
  }),

  'weather now': (context) => ({
    message: context.weather 
      ? `Current weather: ${context.weather.temperature}°C, ${context.weather.condition}\nHumidity: ${context.weather.humidity}%\nWind: ${context.weather.windSpeed} km/h\n\nPerfect for checking spray conditions!`
      : 'I need access to your location to provide weather updates. Enable weather on the home screen to get personalized forecasts.',
    suggestions: context.weather ? ['Best spray timing', 'Irrigation advice'] : ['Enable weather', 'Fertilizer basics'],
  }),

  'interpret my soil test': (context) => {
    if (!context.hasSHC || !context.shcMetrics) {
      return {
        message: 'I don\'t see any soil test data. Please upload your Soil Health Card first so I can provide specific recommendations.',
        suggestions: ['Upload SHC', 'Fertilizer basics'],
      };
    }

    const metrics = context.shcMetrics;
    let interpretation = 'Based on your soil test:\n\n';

    // pH interpretation
    if (metrics.pH) {
      const ph = Number(metrics.pH);
      if (ph < 6.0) {
        interpretation += '• pH is acidic - consider lime application\n';
      } else if (ph > 8.0) {
        interpretation += '• pH is alkaline - may need sulfur or organic matter\n';
      } else {
        interpretation += '• pH is in good range for most crops\n';
      }
    }

    // Organic Carbon
    if (metrics.OC || metrics.OrganicCarbon) {
      const oc = Number(metrics.OC || metrics.OrganicCarbon);
      if (oc < 0.5) {
        interpretation += '• Organic carbon is low - add compost or FYM\n';
      } else if (oc > 0.75) {
        interpretation += '• Good organic carbon levels\n';
      }
    }

    // NPK status
    ['N', 'P', 'K'].forEach(nutrient => {
      if (metrics[nutrient]) {
        const level = Number(metrics[nutrient]);
        interpretation += `• ${nutrient}: ${level} kg/ha\n`;
      }
    });

    return {
      message: interpretation + `\n${context.crop ? `For ${context.crop}, I recommend specific fertilizer adjustments.` : 'Select your crop for targeted recommendations.'}`,
      suggestions: ['Fertilizer recommendations', 'Soil improvement', 'Nutrient deficiency'],
    };
  },

  'best spray timing': (context) => {
    let message = 'Best spray timing depends on:\n\n• Wind speed < 15 km/h\n• Temperature 20-30°C\n• Low humidity (< 60%)\n• No rain expected for 4-6 hours';
    
    if (context.weather) {
      const { temperature, humidity, windSpeed } = context.weather;
      const isGoodCondition = windSpeed < 15 && temperature >= 20 && temperature <= 30 && humidity < 60;
      
      message += `\n\nCurrent conditions:\n• Temperature: ${temperature}°C\n• Humidity: ${humidity}%\n• Wind: ${windSpeed} km/h\n\n${isGoodCondition ? '✅ Conditions look good for spraying!' : '⚠️ Wait for better conditions'}`;
    } else {
      message += '\n\nEnable weather updates for real-time spray recommendations.';
    }

    return {
      message,
      suggestions: context.weather ? ['Weather forecast', 'Spray equipment'] : ['Enable weather', 'Spray techniques'],
    };
  },
};

/**
 * Main chat adapter function
 */
export async function sendMessage(
  userMessage: string,
  context: ChatContext
): Promise<ChatResponse> {
  try {
    log.info('Processing chat message', {
      messageLength: userMessage.length,
      hasCrop: !!context.crop,
      hasSHC: !!context.hasSHC,
      hasWeather: !!context.weather,
    });

    // Normalize user message
    const normalizedMessage = userMessage.toLowerCase().trim();

    // Check for canned responses
    for (const [key, responseGenerator] of Object.entries(CANNED_RESPONSES)) {
      if (normalizedMessage.includes(key)) {
        const response = responseGenerator(context);
        log.event('chat_canned_response', { trigger: key, hasSuggestions: !!response.suggestions });
        return response;
      }
    }

    // Default responses based on context
    if (normalizedMessage.includes('crop') && !context.crop) {
      return {
        message: 'I see you\'re asking about crops! First, please select your current crop from the home screen so I can provide specific advice.',
        suggestions: ['Select crop', 'Fertilizer basics', 'Upload SHC'],
      };
    }

    if (normalizedMessage.includes('soil') && !context.hasSHC) {
      return {
        message: 'For soil-specific advice, I recommend uploading your Soil Health Card. This will help me provide personalized fertilizer and amendment recommendations.',
        suggestions: ['Upload SHC', 'Soil basics', 'Fertilizer types'],
      };
    }

    if ((normalizedMessage.includes('weather') || normalizedMessage.includes('rain')) && !context.weather) {
      return {
        message: 'Enable weather updates on the home screen to get accurate forecasts and spray timing recommendations for your location.',
        suggestions: ['Enable weather', 'Spray timing', 'Irrigation basics'],
      };
    }

    // Unsupported crop message
    if (context.crop && normalizedMessage.includes(context.crop.toLowerCase())) {
      const currentCrop = context.crop;
      // This is a simplified check - in a real app, you'd check against the supported crops list
      const isUnsupported = !['wheat', 'rice', 'maize', 'cotton', 'potato', 'tomato'].includes(currentCrop.toLowerCase());
      
      if (isUnsupported) {
        return {
          message: `I have limited information about ${currentCrop}. However, I can still help with general farming advice, soil health, and weather-based recommendations. Consider uploading your SHC for soil-specific guidance.`,
          suggestions: ['Upload SHC', 'General farming tips', 'Soil health'],
        };
      }
    }

    // Generic fallback response
    const fallbackMessages = [
      'I understand you\'re looking for farming advice. Let me help you with that!',
      'That\'s a great question about agriculture. Here\'s what I can help with:',
      'I\'m here to assist with your farming needs. Let me guide you:',
    ];

    const randomMessage = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)];
    const contextSuggestions = generateSuggestions(
      context.crop ? { selection: context.crop, isSupported: true } : null,
      !!context.hasSHC,
      !!context.weather
    );

    log.event('chat_fallback_response', { originalMessage: userMessage });

    return {
      message: `${randomMessage}\n\n• Soil analysis and fertilizer recommendations\n• Weather-based farming advice\n• Crop-specific guidance\n• Pest and disease management\n\nWhat would you like to know more about?`,
      suggestions: contextSuggestions,
    };

  } catch (error) {
    log.error('Chat message processing failed', error as Error, { userMessage });
    
    return {
      message: 'I apologize, but I\'m having trouble processing your request right now. Please try again or ask about something else.',
      suggestions: ['Fertilizer basics', 'Upload SHC', 'Weather now'],
    };
  }
}

/**
 * Generate welcome message based on user context
 */
export function generateWelcomeMessage(
  user: User | null,
  currentCrop: CurrentCrop | null,
  hasSHC: boolean
): ChatMessage {
  let message = 'Hello! I\'m your AI farming assistant. ';
  
  if (currentCrop?.selection) {
    if (currentCrop.selection === 'Other' && currentCrop.otherText) {
      message += `I see you're growing ${currentCrop.otherText}. `;
    } else {
      message += `I see you're growing ${currentCrop.selection}. `;
    }
    
    if (!currentCrop.isSupported) {
      message += 'While I have limited specific information about this crop, I can still help with general farming advice. ';
    }
  } else {
    message += 'Please select your crop on the home screen for personalized advice. ';
  }

  if (!hasSHC) {
    message += 'Consider uploading your Soil Health Card for detailed soil recommendations.';
  }

  message += '\n\nWhat would you like to know about?';

  return {
    id: Date.now().toString(),
    text: message,
    sender: 'bot',
    timestamp: Date.now(),
  };
}