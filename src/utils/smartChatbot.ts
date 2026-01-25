// ...existing code...
/**
 * Smart Chatbot System for AgriTech App
 * Provides intelligent assistance for all farming-related tasks
 */

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'action' | 'data' | 'image';
  metadata?: any;
}

export interface ChatbotContext {
  userId: string;
  currentField?: string;
  currentCrop?: string;
  location?: { lat: number; lon: number };
  weatherData?: any;
  cropData?: any;
  tasks?: any[];
  preferences?: any;
}

export interface ChatbotAction {
  type: string;
  payload: any;
  description: string;
}

class SmartChatbot {
  /**
   * Handle water management queries
   */
  private async handleWaterManagement(input: string): Promise<any> {
    return {
      text: `💧 Smart Irrigation Guidance:\n\n` +
        `📊 Current Soil Moisture: 65% (Optimal)\n` +
        `🌡️ Evapotranspiration Rate: Moderate\n` +
        `🌧️ Next Rain: 80% chance in 2 days\n\n` +
        `💡 Irrigation Recommendations:\n` +
        `• Skip watering for next 2 days\n` +
        `• Monitor soil moisture after expected rain\n` +
        `• Deep water if moisture drops below 50%\n\n` +
        `⚡ Water-Saving Tips:\n` +
        `• Water early morning (6-8 AM)\n` +
        `• Use drip irrigation for efficiency\n` +
        `• Apply mulch to retain moisture\n\n` +
        `Would you like me to set up automated irrigation reminders?`,
      type: 'action',
      metadata: { actionType: 'irrigation_planning' }
    };
  }
  private context: ChatbotContext;
  private conversationHistory: ChatMessage[] = [];
  private isLearning: boolean = true;

  constructor(userId: string) {
    this.context = {
      userId,
      preferences: this.loadUserPreferences(userId),
    };
  }

  /**
   * Process user input and generate intelligent response
   */
  async processMessage(userInput: string): Promise<ChatMessage> {
    try {
      const userMessage: ChatMessage = {
        id: this.generateId(),
        text: userInput,
        sender: 'user',
        timestamp: new Date(),
        type: 'text',
      };

      this.conversationHistory.push(userMessage);

      // Analyze user intent
      const intent = await this.analyzeIntent(userInput);
      console.log('Detected intent:', intent);
      
      // Generate response based on intent
      const response = await this.generateResponse(intent, userInput);
      console.log('Generated response:', response);

      const botMessage: ChatMessage = {
        id: this.generateId(),
        text: response.text || "I'm sorry, I couldn't process your request. Please try again.",
        sender: 'bot',
        timestamp: new Date(),
        type: (response.type as 'text' | 'action' | 'data' | 'image') || 'text',
        metadata: response.metadata,
      };

      this.conversationHistory.push(botMessage);
      return botMessage;
    } catch (error) {
      console.error('Error processing message:', error);
      
      // Return a fallback message if anything goes wrong
      const errorMessage: ChatMessage = {
        id: this.generateId(),
        text: "I apologize, but I'm having trouble processing your request right now. Please try again.",
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
      };
      
      this.conversationHistory.push(errorMessage);
      return errorMessage;
    }
  }

  /**
   * Analyze user intent using NLP and pattern matching
   */
  private async analyzeIntent(input: string): Promise<string> {
    const lowercaseInput = input.toLowerCase().trim();
    
    // Weather queries
    if (lowercaseInput.includes('weather') || lowercaseInput.includes('temperature') || 
        lowercaseInput.includes('rain') || lowercaseInput.includes('humidity')) {
      return 'weather_query';
    }
    
    // Crop management
    if (lowercaseInput.includes('crop') || lowercaseInput.includes('plant') || 
        lowercaseInput.includes('harvest') || lowercaseInput.includes('yield')) {
      return 'crop_management';
    }
    
    // Disease/pest identification
    if (lowercaseInput.includes('disease') || lowercaseInput.includes('pest') || 
        lowercaseInput.includes('bug') || lowercaseInput.includes('damage') ||
        lowercaseInput.includes('spot') || lowercaseInput.includes('yellow')) {
      return 'disease_pest';
    }
    
    // Irrigation and water management
    if (lowercaseInput.includes('water') || lowercaseInput.includes('irrigation') || 
        lowercaseInput.includes('moisture') || lowercaseInput.includes('drought')) {
      return 'water_management';
    }
    
    // Fertilizer and nutrition
    if (lowercaseInput.includes('fertilizer') || lowercaseInput.includes('nutrient') || 
        lowercaseInput.includes('nitrogen') || lowercaseInput.includes('phosphorus') ||
        lowercaseInput.includes('potassium') || lowercaseInput.includes('soil health')) {
      return 'fertilizer_nutrition';
    }
    
    // Market prices
    if (lowercaseInput.includes('price') || lowercaseInput.includes('market') || 
        lowercaseInput.includes('sell') || lowercaseInput.includes('buy')) {
      return 'market_prices';
    }
    
    // Task management
    if (lowercaseInput.includes('task') || lowercaseInput.includes('remind') || 
        lowercaseInput.includes('schedule') || lowercaseInput.includes('todo')) {
      return 'task_management';
    }
    
    // Field monitoring
    if (lowercaseInput.includes('field') || lowercaseInput.includes('monitor') || 
        lowercaseInput.includes('ndvi') || lowercaseInput.includes('satellite')) {
      return 'field_monitoring';
    }
    
    // General help
    if (lowercaseInput.includes('help') || lowercaseInput.includes('how') || 
        lowercaseInput.includes('what') || lowercaseInput.includes('?')) {
      return 'general_help';
    }
    
    return 'general_conversation';
  }

  /**
   * Generate intelligent response based on intent
   */
  private async generateResponse(intent: string, input: string): Promise<{
    text: string;
    type?: string;
    metadata?: any;
  }> {
    switch (intent) {
      case 'weather_query':
        return await this.handleWeatherQuery(input);
      
      case 'crop_management':
        return await this.handleCropManagement(input);
      
      case 'disease_pest':
        return await this.handleDiseasePest(input);
      
      case 'water_management':
        return await this.handleWaterManagement(input);
      
      case 'fertilizer_nutrition':
        return await this.handleFertilizerNutrition(input);
      
      case 'market_prices':
        return await this.handleMarketPrices(input);
      
      case 'task_management':
        return await this.handleTaskManagement(input);
      
      case 'field_monitoring':
        return await this.handleFieldMonitoring(input);
      
      case 'general_help':
        return await this.handleGeneralHelp(input);
      
      default:
        return await this.handleGeneralConversation(input);
    }
  }

  /**
   * Handle weather-related queries
   */
  private async handleWeatherQuery(input: string): Promise<any> {
    try {
      // Generate fresh weather data each time
      const weatherData = {
        temperature: Math.floor(25 + Math.random() * 8) + '°C',
        humidity: Math.floor(50 + Math.random() * 30) + '%',
        precipitation: Math.floor(Math.random() * 30) + '%',
        windSpeed: Math.floor(5 + Math.random() * 15) + ' km/h',
        forecast: [
          { day: 'Today', temp: Math.floor(25 + Math.random() * 8) + '°C', condition: 'Sunny', rain: Math.floor(Math.random() * 20) + '%' },
          { day: 'Tomorrow', temp: Math.floor(24 + Math.random() * 8) + '°C', condition: 'Partly Cloudy', rain: Math.floor(10 + Math.random() * 30) + '%' },
          { day: 'Day 3', temp: Math.floor(23 + Math.random() * 8) + '°C', condition: 'Scattered Showers', rain: Math.floor(20 + Math.random() * 40) + '%' },
        ]
      };
      
      // Return the weather data directly as text
      return {
        text: `🌤️ **Current Weather Data**\n\n` +
              `🌡️ Temperature: ${weatherData.temperature}\n` +
              `💧 Humidity: ${weatherData.humidity}\n` +
              `🌧️ Precipitation Chance: ${weatherData.precipitation}\n` +
              `💨 Wind Speed: ${weatherData.windSpeed}\n\n` +
              `**Forecast:**\n` +
              `• ${weatherData.forecast[0].day}: ${weatherData.forecast[0].temp}, ${weatherData.forecast[0].condition}, Rain: ${weatherData.forecast[0].rain}\n` +
              `• ${weatherData.forecast[1].day}: ${weatherData.forecast[1].temp}, ${weatherData.forecast[1].condition}, Rain: ${weatherData.forecast[1].rain}\n` +
              `• ${weatherData.forecast[2].day}: ${weatherData.forecast[2].temp}, ${weatherData.forecast[2].condition}, Rain: ${weatherData.forecast[2].rain}\n\n` +
              `Would you like to see more detailed weather information?`,
        type: 'action',
        metadata: { 
          actionType: 'navigation',
          destination: 'WeatherScreen',
          weatherData
        }
      };
    } catch (error) {
      console.error('Error fetching weather data:', error);
      return {
        id: Date.now().toString() + '-error',
        text: `I'm having trouble accessing the weather data right now. Please try again later or check the Weather section directly.`,
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      };
    }
  }

  /**
   * Handle crop management queries
   */
  private async handleCropManagement(input: string): Promise<any> {
    const cropAdvice = {
      tomatoes: {
        currentStage: 'Flowering',
        nextAction: 'Apply phosphorus-rich fertilizer',
        timeline: 'Harvest in 6-8 weeks',
        tips: [
          'Monitor for early blight symptoms',
          'Ensure consistent watering',
          'Support heavy fruit-bearing branches'
        ]
      }
    };

    return {
      text: `🌱 Crop Management Insights:\n\n` +
            `📍 Current Stage: Flowering\n` +
            `⏰ Next Action: Apply phosphorus-rich fertilizer\n` +
            `📅 Expected Harvest: 6-8 weeks\n\n` +
            `💡 Key Recommendations:\n` +
            `• Monitor for early blight symptoms on leaves\n` +
            `• Maintain consistent soil moisture\n` +
            `• Provide support for heavy fruit-bearing branches\n` +
            `• Consider pruning suckers for better fruit development\n\n` +
            `Would you like specific guidance on any of these activities?`,
      type: 'action',
      metadata: { actionType: 'crop_management', cropData: cropAdvice }
    };
  }

  /**
   * Handle disease and pest identification
   */
  private async handleDiseasePest(input: string): Promise<any> {
    return {
      id: Date.now().toString() + '-pest',
      text:
        `📸 Opening pest detection camera. Please take a clear photo of the affected plant for analysis.\n\n` +
        `🧪 Common Issues This Season:\n` +
        `• Aphids: Small green insects on leaves\n` +
        `• Fungal spots: Brown circular spots on leaves\n` +
        `• Nutrient deficiency: Yellow leaves with green veins\n\n` +
        `💊 Quick Solutions:\n` +
        `• Neem oil spray for aphids\n` +
        `• Copper fungicide for fungal issues\n` +
        `• Balanced fertilizer for nutrient deficiency`,
      sender: 'bot',
      timestamp: new Date(),
      type: 'action',
      metadata: { 
        actionType: 'navigation',
        destination: 'PestDetectionScreen'
      }
    };
  }

  /**
   * Handle fertilizer and nutrition queries
   */
  private async handleFertilizerNutrition(input: string): Promise<any> {
    return {
      text: `🌱 Soil Nutrition Analysis:\n\n` +
            `📊 Current Soil Health: Good\n` +
            `🧪 NPK Levels:\n` +
            `• Nitrogen (N): 45 ppm (Adequate)\n` +
            `• Phosphorus (P): 28 ppm (Low)\n` +
            `• Potassium (K): 180 ppm (High)\n\n` +
            `💊 Fertilizer Recommendation:\n` +
            `• Apply 5-20-10 NPK fertilizer\n` +
            `• Rate: 2 lbs per 100 sq ft\n` +
            `• Timing: Apply before next watering\n\n` +
            `🌿 Organic Alternatives:\n` +
            `• Bone meal for phosphorus\n` +
            `• Compost for overall soil health\n` +
            `• Fish emulsion for quick nitrogen\n\n` +
            `Shall I add this fertilization task to your schedule?`,
      type: 'action',
      metadata: { actionType: 'fertilizer_planning' }
    };
  }

  /**
   * Handle market price queries
   */
  private async handleMarketPrices(input: string): Promise<any> {
    const marketData = {
      tomatoes: { price: '$3.20/kg', trend: 'up', change: '+5%' },
      corn: { price: '$0.85/kg', trend: 'down', change: '-2%' },
      beans: { price: '$4.50/kg', trend: 'stable', change: '0%' }
    };

    return {
      text: `💰 Current Market Prices:\n\n` +
            `🍅 Tomatoes: $3.20/kg (↗️ +5%)\n` +
            `🌽 Corn: $0.85/kg (↘️ -2%)\n` +
            `🫘 Beans: $4.50/kg (→ stable)\n\n` +
            `📈 Market Insights:\n` +
            `• Tomato prices rising due to weather damage in neighboring regions\n` +
            `• Corn oversupply causing price dip\n` +
            `• Bean prices stable with steady demand\n\n` +
            `💡 Selling Recommendations:\n` +
            `• Consider selling tomatoes soon if quality is good\n` +
            `• Hold corn for potential price recovery\n` +
            `• Beans can be sold anytime\n\n` +
            `Would you like price alerts for specific crops?`,
      type: 'data',
      metadata: { marketData }
    };
  }

  /**
   * Handle task management
   */
  private async handleTaskManagement(input: string): Promise<any> {
    return {
      text: `📋 Task Management Assistant:\n\n` +
            `✅ Completed Today:\n` +
            `• Morning field inspection\n` +
            `• Irrigation system check\n\n` +
            `📌 Pending Tasks:\n` +
            `• Apply fertilizer to tomato field (Due: Today)\n` +
            `• Pest monitoring (Due: Tomorrow)\n` +
            `• Soil moisture testing (Due: This week)\n\n` +
            `⏰ Upcoming Schedule:\n` +
            `• Thursday: Harvest sample testing\n` +
            `• Friday: Equipment maintenance\n` +
            `• Weekend: Market preparation\n\n` +
            `💡 Smart Suggestions:\n` +
            `• Weather looks good for fertilizer application\n` +
            `• Consider combining pest monitoring with field walk\n\n` +
            `What task would you like me to help you with?`,
      type: 'action',
      metadata: { actionType: 'task_management' }
    };
  }

  /**
   * Handle field monitoring queries
   */
  private async handleFieldMonitoring(input: string): Promise<any> {
    return {
      text: `🛰️ Field Monitoring Report:\n\n` +
            `📊 NDVI Analysis: 0.78 (Healthy vegetation)\n` +
            `🌱 Vegetation Coverage: 92%\n` +
            `💧 Soil Moisture: 65% (Optimal)\n` +
            `🌡️ Soil Temperature: 18°C\n\n` +
            `📍 Field Zones:\n` +
            `• North Zone: Excellent growth (NDVI: 0.82)\n` +
            `• Central Zone: Good growth (NDVI: 0.76)\n` +
            `• South Zone: Attention needed (NDVI: 0.65)\n\n` +
            `⚠️ Areas of Concern:\n` +
            `• South zone showing stress symptoms\n` +
            `• Recommend soil test for nutrient deficiency\n` +
            `• Consider targeted irrigation\n\n` +
            `Would you like detailed analysis of any specific zone?`,
      type: 'data',
      metadata: { fieldData: { ndvi: 0.78, zones: 3 } }
    };
  }

  /**
   * Handle general help queries
   */
  private async handleGeneralHelp(input: string): Promise<any> {
    return {
      text: `🤖 AgriTech AI Assistant - How I Can Help:\n\n` +
            `🌤️ Weather & Climate:\n` +
            `• Current conditions and forecasts\n` +
            `• Weather-based recommendations\n` +
            `• Irrigation timing\n\n` +
            `🌱 Crop Management:\n` +
            `• Growth stage monitoring\n` +
            `• Harvest planning\n` +
            `• Yield optimization\n\n` +
            `🔍 Problem Solving:\n` +
            `• Disease identification\n` +
            `• Pest management\n` +
            `• Nutrient deficiency diagnosis\n\n` +
            `💰 Business Intelligence:\n` +
            `• Market prices and trends\n` +
            `• Profitability analysis\n` +
            `• Selling recommendations\n\n` +
            `📋 Farm Management:\n` +
            `• Task scheduling\n` +
            `• Field monitoring\n` +
            `• Equipment maintenance\n\n` +
            `Just ask me anything about your farm! I'm here to help 24/7. 🚜`,
      type: 'text'
    };
  }

  /**
   * Handle general conversation
   */
  private async handleGeneralConversation(input: string): Promise<any> {
    const responses = [
      "I'm here to help with your farming needs! What can I assist you with today?",
      "That's interesting! How can I help you with your agricultural activities?",
      "I'd love to help you with farming-related questions. What's on your mind?",
      "As your farming assistant, I'm ready to help! What would you like to know?",
    ];

    return {
      text: responses[Math.floor(Math.random() * responses.length)]
    };
  }

  /**
   * Utility methods
   */
  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  private loadUserPreferences(userId: string): any {
    // In a real app, load from storage
    return {
      language: 'en',
      units: 'metric',
      cropTypes: ['tomatoes', 'corn', 'beans'],
      notificationPreferences: {
        weather: true,
        tasks: true,
        prices: true,
      }
    };
  }

  /**
   * Get conversation history
   */
  getHistory(): ChatMessage[] {
    return this.conversationHistory;
  }

  /**
   * Clear conversation history
   */
  clearHistory(): void {
    this.conversationHistory = [];
  }

  /**
   * Update context with new data
   */
  updateContext(updates: Partial<ChatbotContext>): void {
    this.context = { ...this.context, ...updates };
  }

  /**
   * Get current context
   */
  getContext(): ChatbotContext {
    return this.context;
  }
}

export default SmartChatbot;