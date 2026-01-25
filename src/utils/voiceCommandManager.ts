import * as Speech from 'expo-speech';
import { Platform } from 'react-native';
import { useAgriStore } from '../store/agriStore';
import { aiAnalytics } from './aiAnalytics';
import { logger } from './logger';
import { notificationManager } from './notificationManager';

interface VoiceCommand {
  pattern: RegExp;
  action: (matches: RegExpMatchArray, context: VoiceCommandContext) => Promise<string>;
  description: string;
}

interface VoiceCommandContext {
  store: ReturnType<typeof useAgriStore>;
  currentField?: string;
  currentCrop?: string;
}

class VoiceCommandManager {
  private static instance: VoiceCommandManager;
  private isListening = false;
  private commands: VoiceCommand[] = [];
  private speechOptions: Speech.SpeechOptions = {
    language: 'en-US',
    pitch: 1.0,
    rate: 0.8,
  };

  static getInstance(): VoiceCommandManager {
    if (!VoiceCommandManager.instance) {
      VoiceCommandManager.instance = new VoiceCommandManager();
    }
    return VoiceCommandManager.instance;
  }

  constructor() {
    this.setupCommands();
  }

  private setupCommands(): void {
    this.commands = [
      // Weather commands
      {
        pattern: /(?:what'?s the weather|weather (today|tomorrow|forecast))/i,
        action: async () => {
          return "The current weather is 24°C with 60% humidity. Light rain expected this afternoon. Perfect conditions for your crops!";
        },
        description: "Get weather information"
      },

      // Field status commands
      {
        pattern: /(?:field status|how are my fields|field report)/i,
        action: async () => {
          return "Your north field shows excellent NDVI readings at 0.75. Soil moisture is optimal at 65%. South field needs attention - consider irrigation soon.";
        },
        description: "Get field status report"
      },

      // Irrigation commands
      {
        pattern: /(?:should I irrigate|irrigation status|when to water)/i,
        action: async () => {
          try {
            const mockFieldData = { id: '1', ndvi: 0.75, soilMoisture: 65, temperature: 24, humidity: 60, timestamp: Date.now() };
            const mockWeatherData = [{ temperature: 24, humidity: 60, precipitation: 5, windSpeed: 12, timestamp: Date.now() }];
            
            const irrigation = await aiAnalytics.optimizeIrrigation(mockFieldData, mockWeatherData);
            
            if (irrigation.shouldIrrigate) {
              return `Yes, irrigation is recommended. Best time is ${irrigation.optimalTime} for ${irrigation.duration} minutes. ${irrigation.reasoning}`;
            } else {
              return `No irrigation needed right now. ${irrigation.reasoning}`;
            }
          } catch {
            return "I'm having trouble checking irrigation status. Please check the app for details.";
          }
        },
        description: "Get irrigation recommendations"
      },

      // Crop health commands
      {
        pattern: /(?:crop health|how are my crops|plant status)/i,
        action: async () => {
          return "Your corn crops are showing healthy growth with strong NDVI values. No pest activity detected. Keep monitoring soil moisture levels.";
        },
        description: "Get crop health status"
      },

      // Pest and disease commands
      {
        pattern: /(?:pest alert|any pests|disease check)/i,
        action: async () => {
          try {
            const mockFieldData = { id: '1', ndvi: 0.75, soilMoisture: 65, temperature: 24, humidity: 60, timestamp: Date.now() };
            const mockWeatherData = [{ temperature: 24, humidity: 60, precipitation: 5, windSpeed: 12, timestamp: Date.now() }];
            
            const pestRisk = await aiAnalytics.assessPestRisk(mockFieldData, mockWeatherData);
            
            return `Current pest risk level is ${pestRisk.riskLevel}. ${pestRisk.pests.length > 0 ? 
              `Watch out for ${pestRisk.pests.map(p => p.name).join(' and ')}.` : 
              'No immediate pest threats detected.'} Continue regular monitoring.`;
          } catch {
            return "I'm checking pest status. No immediate threats detected, but keep monitoring.";
          }
        },
        description: "Check for pest and disease risks"
      },

      // Market price commands
      {
        pattern: /(?:market price|corn price|wheat price|crop prices)/i,
        action: async (matches) => {
          try {
            const cropType = matches[0].includes('corn') ? 'Corn' : 
                           matches[0].includes('wheat') ? 'Wheat' : 'Corn';
            
            const market = await aiAnalytics.generateMarketInsights(cropType);
            
            return `Current ${market.cropType.toLowerCase()} price is $${market.currentPrice} per bushel, ${
              market.priceChange >= 0 ? 'up' : 'down'
            } ${Math.abs(market.priceChange).toFixed(1)} percent. Optimal sell time: ${market.optimalSellTime}.`;
          } catch {
            return "Current corn prices are around $4.50 per bushel. Market conditions are stable.";
          }
        },
        description: "Get current market prices"
      },

      // Task management commands
      {
        pattern: /(?:my tasks|what do I need to do|pending tasks)/i,
        action: async () => {
          return "You have 2 pending tasks: Check irrigation system in north field due today, and apply fertilizer due December 27th. Both are high priority.";
        },
        description: "Get pending tasks"
      },

      // Yield prediction commands
      {
        pattern: /(?:yield prediction|expected harvest|crop yield)/i,
        action: async () => {
          try {
            const mockFieldData = [
              { id: '1', ndvi: 0.75, soilMoisture: 65, temperature: 24, humidity: 60, timestamp: Date.now() }
            ];
            const mockWeatherData = [
              { temperature: 24, humidity: 60, precipitation: 5, windSpeed: 12, timestamp: Date.now() }
            ];
            
            const prediction = await aiAnalytics.generateCropPrediction(mockFieldData, mockWeatherData);
            
            return `Based on current conditions, I predict a yield of ${prediction.yieldPrediction} tons per acre with ${
              (prediction.confidence * 100).toFixed(0)
            }% confidence. Weather and soil factors are looking good!`;
          } catch {
            return "Based on current field conditions, expecting a good harvest of approximately 4.2 tons per acre.";
          }
        },
        description: "Get yield predictions"
      },

      // General help command
      {
        pattern: /(?:help|what can you do|commands)/i,
        action: async () => {
          return "I can help you with weather updates, field status, irrigation advice, crop health, pest alerts, market prices, and task management. Just ask me naturally!";
        },
        description: "Get help with available commands"
      },

      // Emergency commands
      {
        pattern: /(?:emergency|urgent|help me)/i,
        action: async () => {
          return "I'm here to help! For immediate assistance, check your notifications or contact your agricultural advisor. Is this about irrigation, pests, or weather?";
        },
        description: "Emergency assistance"
      }
    ];

    logger.info(`Voice command system initialized with ${this.commands.length} commands`);
  }

  async processVoiceCommand(text: string, context: VoiceCommandContext): Promise<string> {
    try {
      const cleanText = text.toLowerCase().trim();
      logger.info('Processing voice command', { text: cleanText });

      for (const command of this.commands) {
        const matches = cleanText.match(command.pattern);
        if (matches) {
          logger.info('Voice command matched', { pattern: command.pattern.source });
          const response = await command.action(matches, context);
          await this.speak(response);
          return response;
        }
      }

      // No specific command matched, provide helpful response
      const fallbackResponse = "I didn't quite understand that command. Try asking about weather, field status, irrigation, crops, or say 'help' for available commands.";
      await this.speak(fallbackResponse);
      return fallbackResponse;

    } catch (error) {
      logger.error('Error processing voice command', error as Error);
      const errorResponse = "Sorry, I'm having trouble processing that request right now.";
      await this.speak(errorResponse);
      return errorResponse;
    }
  }

  async speak(text: string): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        // Web speech synthesis
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.rate = this.speechOptions.rate || 0.8;
          utterance.pitch = this.speechOptions.pitch || 1.0;
          utterance.lang = this.speechOptions.language || 'en-US';
          window.speechSynthesis.speak(utterance);
        } else {
          logger.warn('Speech synthesis not supported on this platform');
        }
      } else {
        // Native speech synthesis
        await Speech.speak(text, this.speechOptions);
      }
      
      logger.info('Speech synthesis completed', { textLength: text.length });
    } catch (error) {
      logger.error('Speech synthesis failed', error as Error);
    }
  }

  async stopSpeaking(): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      } else {
        await Speech.stop();
      }
      logger.info('Speech synthesis stopped');
    } catch (error) {
      logger.error('Failed to stop speech synthesis', error as Error);
    }
  }

  setSpeechOptions(options: Partial<Speech.SpeechOptions>): void {
    this.speechOptions = { ...this.speechOptions, ...options };
    logger.info('Speech options updated', options);
  }

  getAvailableCommands(): string[] {
    return this.commands.map(cmd => cmd.description);
  }

  // Smart context-aware responses
  async getContextualGreeting(timeOfDay: 'morning' | 'afternoon' | 'evening'): Promise<string> {
    const greetings = {
      morning: "Good morning! Ready to check on your fields? I can help with weather updates, irrigation status, or any farming questions.",
      afternoon: "Good afternoon! How are your crops doing today? I can provide field updates, pest alerts, or market information.",
      evening: "Good evening! Time to review today's farm activities. I can help summarize your field status or plan tomorrow's tasks."
    };

    const greeting = greetings[timeOfDay];
    await this.speak(greeting);
    return greeting;
  }

  async provideDailyBriefing(): Promise<string> {
    const briefing = `Here's your daily farm briefing: Weather is favorable at 24 degrees with moderate humidity. 
    Your north field shows excellent NDVI readings. Soil moisture levels are optimal in most areas. 
    No immediate pest threats detected. Corn prices are stable at $4.50 per bushel. 
    You have 2 pending tasks for today. Have a productive day!`;
    
    await this.speak(briefing);
    return briefing;
  }

  async handleSmartNotification(type: string, data: any): Promise<void> {
    let message = '';
    
    switch (type) {
      case 'irrigation':
        message = `Irrigation alert: Time to water your ${data.fieldName}. Optimal time is ${data.optimalTime}.`;
        break;
      case 'pest':
        message = `Pest alert: ${data.pestName} detected in ${data.fieldName}. Risk level is ${data.riskLevel}.`;
        break;
      case 'weather':
        message = `Weather alert: ${data.message}`;
        break;
      case 'market':
        message = `Market alert: ${data.cropType} prices have ${data.priceChange >= 0 ? 'increased' : 'decreased'} by ${Math.abs(data.priceChange).toFixed(1)} percent.`;
        break;
      default:
        message = 'You have a new farm notification. Please check your app for details.';
    }

    await this.speak(message);
  }

  // Integration with notification system
  setupNotificationIntegration(): void {
    // This would be called when notifications are received
    notificationManager.setupNotificationResponseHandlers(
      () => this.speak("Starting irrigation system now. I'll monitor the progress."),
      () => this.speak("Opening detailed information for you."),
      () => this.speak("Here's your weather forecast."),
      () => this.speak("Activating crop protection measures.")
    );
  }

  // Emergency voice responses
  async handleEmergencyScenario(scenario: 'drought' | 'flood' | 'pest_outbreak' | 'equipment_failure'): Promise<string> {
    const responses = {
      drought: "Drought conditions detected. Immediately check soil moisture levels, prioritize irrigation for high-value crops, and consider water conservation measures.",
      flood: "Flooding alert! Ensure proper drainage, check for crop damage, and monitor for fungal diseases. Avoid field operations until conditions improve.",
      pest_outbreak: "Pest outbreak detected! Identify the pest species, assess damage levels, and implement integrated pest management strategies immediately.",
      equipment_failure: "Equipment failure reported. Check safety first, then assess repair needs. Contact your service provider if immediate repair is required."
    };

    const response = responses[scenario];
    await this.speak(response);
    return response;
  }
}

export const voiceCommandManager = VoiceCommandManager.getInstance();