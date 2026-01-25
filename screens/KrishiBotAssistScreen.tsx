import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { getMarketDataForCrop } from '../src/utils/cropPrices';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  action?: {
    type: 'navigate' | 'data' | 'action';
    payload: any;
  };
}

interface SmartAction {
  id: string;
  label: string;
  icon: string;
  command: string;
  category: 'navigation' | 'data' | 'action';
}

export default function KrishiBotAssistScreen({ navigation }: { navigation: any }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI-powered farming assistant. I can help you navigate the app, check your data, and perform actions. Try tapping one of the Quick Actions below!',
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const pulseAnim = useState(new Animated.Value(1))[0];

  const smartActions: SmartAction[] = [
    { id: '1', label: 'Suggest Crops', icon: 'leaf', command: 'show my fields', category: 'navigation' },
    { id: '2', label: 'Weather Update', icon: 'cloud', command: 'check weather', category: 'data' },
    { id: '3', label: 'Market Prices', icon: 'trending-up', command: 'show market prices', category: 'data' },
    { id: '4', label: 'Add Field', icon: 'add-circle', command: 'add new field', category: 'action' },
    { id: '5', label: 'Pest Detection', icon: 'camera', command: 'detect pests', category: 'action' },
    { id: '6', label: 'Fertilizer Guide', icon: 'flask', command: 'fertilizer recommendations', category: 'navigation' },
    { id: '7', label: 'Advisory', icon: 'information-circle', command: 'show advisory', category: 'navigation' },
    { id: '8', label: 'Analytics', icon: 'bar-chart', command: 'show analytics', category: 'data' },
  ];

  useEffect(() => {
    // Pulse animation for bot indicator
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    return () => pulse.stop();
  }, [pulseAnim]);

  const processCommand = (text: string): Message => {
    const lowerText = text.toLowerCase();
    
    // Navigation commands
    if (lowerText.includes('field') || lowerText.includes('farm')) {
      return {
        id: Date.now().toString(),
        text: 'Opening your Fields section...',
        sender: 'bot',
        timestamp: new Date(),
        action: { type: 'navigate', payload: 'Fields' }
      };
    }
    
    if (lowerText.includes('weather')) {
      return {
        id: Date.now().toString(),
        text: 'Here\'s your current weather data:\n\n🌡️ Temperature: 28°C\n💧 Humidity: 65%\n🌪️ Wind: 15 km/h\n☀️ Condition: Sunny\n\nWould you like detailed weather forecast?',
        sender: 'bot',
        timestamp: new Date(),
        action: { type: 'data', payload: 'weather' }
      };
    }
    
    if (lowerText.includes('market') || lowerText.includes('price')) {
      // Get real price data for common crops
      const wheatData = getMarketDataForCrop('Wheat');
      const riceData = getMarketDataForCrop('Rice');
      const cottonData = getMarketDataForCrop('Cotton');
      
      let priceText = 'Current market prices:\n\n';
      
      if (wheatData) {
        const changeStr = wheatData.priceChange >= 0 ? `(+${wheatData.priceChange.toFixed(1)}%)` : `(${wheatData.priceChange.toFixed(1)}%)`;
        priceText += `🌾 Wheat: ₹${wheatData.currentPrice.toFixed(0)}/quintal ${changeStr}\n`;
      }
      
      if (riceData) {
        const changeStr = riceData.priceChange >= 0 ? `(+${riceData.priceChange.toFixed(1)}%)` : `(${riceData.priceChange.toFixed(1)}%)`;
        priceText += `🍚 Rice: ₹${riceData.currentPrice.toFixed(0)}/quintal ${changeStr}\n`;
      }
      
      if (cottonData) {
        const changeStr = cottonData.priceChange >= 0 ? `(+${cottonData.priceChange.toFixed(1)}%)` : `(${cottonData.priceChange.toFixed(1)}%)`;
        priceText += `🌿 Cotton: ₹${cottonData.currentPrice.toFixed(0)}/quintal ${changeStr}\n`;
      }
      
      // Fallback if no prices found
      if (!wheatData && !riceData && !cottonData) {
        priceText += '🌾 Wheat: ₹2,125/quintal (+5%)\n🍚 Rice: ₹2,183/quintal (+2%)\n🌿 Cotton: ₹6,620/quintal (-1%)\n';
      }
      
      priceText += '\nNavigating to Market section...';
      
      return {
        id: Date.now().toString(),
        text: priceText,
        sender: 'bot',
        timestamp: new Date(),
        action: { type: 'navigate', payload: 'Market' }
      };
    }
    
    if (lowerText.includes('add') && lowerText.includes('field')) {
      return {
        id: Date.now().toString(),
        text: 'Let me help you add a new field. Opening the Add Field screen...',
        sender: 'bot',
        timestamp: new Date(),
        action: { type: 'navigate', payload: 'AddFieldDetails' }
      };
    }
    
    if (lowerText.includes('pest') || lowerText.includes('detect')) {
      return {
        id: Date.now().toString(),
        text: 'Starting AI-powered pest detection. Please take a photo of your crop...',
        sender: 'bot',
        timestamp: new Date(),
        action: { type: 'action', payload: 'pest_detection' }
      };
    }
    
    if (lowerText.includes('fertilizer')) {
      return {
        id: Date.now().toString(),
        text: 'Opening fertilizer recommendations based on your soil health card...',
        sender: 'bot',
        timestamp: new Date(),
        action: { type: 'navigate', payload: 'FertilizerScreen' }
      };
    }
    
    if (lowerText.includes('advisory')) {
      return {
        id: Date.now().toString(),
        text: 'Here are your current advisories:\n\n⚠️ Water stress detected in Field 1\n🌱 Optimal planting time for wheat\n💧 Irrigation recommended in 2 days\n\nOpening Advisory section...',
        sender: 'bot',
        timestamp: new Date(),
        action: { type: 'navigate', payload: 'Advisory' }
      };
    }
    
    if (lowerText.includes('analytic') || lowerText.includes('report')) {
      return {
        id: Date.now().toString(),
        text: 'Your farm analytics:\n\n📊 Total Fields: 3\n🌾 Active Crops: 2\n💰 Revenue: ₹45,000\n📈 Growth: +12%\n\nOpening detailed analytics...',
        sender: 'bot',
        timestamp: new Date(),
        action: { type: 'data', payload: 'analytics' }
      };
    }
    
    if (lowerText.includes('help') || lowerText.includes('what can you do')) {
      return {
        id: Date.now().toString(),
        text: 'I can help you with:\n\n📱 Navigate to any screen\n📊 Check your farm data\n🚀 Perform quick actions\n🌾 Provide crop insights\n☁️ Weather updates\n💰 Market prices\n🐛 Pest detection\n🧪 Fertilizer recommendations\n\nJust tell me what you need!',
        sender: 'bot',
        timestamp: new Date(),
      };
    }
    
    // Default response
    return {
      id: Date.now().toString(),
      text: 'I understand you\'re asking about farming. Let me help you with that! You can try commands like:\n\n• "Show my fields"\n• "Check weather"\n• "Market prices"\n• "Add new field"\n• "Detect pests"\n• "Fertilizer guide"\n\nWhat would you like to do?',
      sender: 'bot',
      timestamp: new Date(),
    };
  };

  const sendMessage = async (commandText: string) => {
    if (commandText.trim()) {
      // Don't add user message to chat - only process and respond
      setIsTyping(true);
      
      // Process the command and generate smart response
      setTimeout(() => {
        const botResponse = processCommand(commandText.trim());
        setMessages(prev => [...prev, botResponse]);
        setIsTyping(false);
        
        // Execute action if present
        if (botResponse.action) {
          setTimeout(() => {
            executeAction(botResponse.action!);
          }, 1500);
        }
        
        // Auto-scroll to bottom
        setTimeout(() => {
          scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }, 1000);
    }
  };

  const executeAction = (action: { type: string; payload: any }) => {
    switch (action.type) {
      case 'navigate':
        if (action.payload === 'pest_detection') {
          // Handle pest detection navigation
          navigation?.navigate('PhotoDiagnosisResult');
        } else {
          navigation?.navigate(action.payload);
        }
        break;
      case 'action':
        if (action.payload === 'pest_detection') {
          // Trigger camera for pest detection
          Alert.alert(
            'Pest Detection',
            'Ready to capture image for AI analysis',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Camera', onPress: () => navigation?.navigate('PhotoDiagnosisResult') }
            ]
          );
        }
        break;
      case 'data':
        // Handle data actions (could show inline data or navigate)
        break;
    }
  };

  const handleSmartAction = (action: SmartAction) => {
    // Directly send the command
    sendMessage(action.command);
  };

  const MessageBubble = ({ message }: { message: Message }) => (
    <View style={[
      styles.messageContainer,
      message.sender === 'user' ? styles.userMessageContainer : styles.botMessageContainer
    ]}>
      {message.sender === 'bot' && (
        <View style={styles.botAvatar}>
          <ModernText variant="h4">🤖</ModernText>
        </View>
      )}
      <View style={[
        styles.messageBubble,
        message.sender === 'user' ? styles.userMessage : styles.botMessage
      ]}>
        <ModernText 
          variant="body" 
          style={{
            ...styles.messageText,
            color: message.sender === 'user' ? newTheme.colors.surface : newTheme.colors.text
          }}
        >
          {message.text}
        </ModernText>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        <ModernText variant="h3" style={styles.title}>Krishi Bot Assist</ModernText>
        <View style={styles.placeholder} />
      </View>

      <KeyboardAvoidingView 
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >


        {/* Smart Actions */}
        <View style={styles.smartActionsContainer}>
          <ModernText variant="h4" style={styles.smartActionsTitle}>Quick Actions</ModernText>
          <View style={styles.smartActionsGrid}>
            {smartActions.slice(0, 6).map((action) => (
              <TouchableOpacity 
                key={action.id}
                style={[
                  styles.smartActionButton,
                  action.category === 'navigation' && styles.navigationAction,
                  action.category === 'data' && styles.dataAction,
                  action.category === 'action' && styles.actionAction,
                ]}
                onPress={() => handleSmartAction(action)}
              >
                <Ionicons 
                  name={action.icon as any} 
                  size={20} 
                  color={newTheme.colors.surface} 
                />
                <ModernText variant="caption" style={styles.smartActionText}>
                  {action.label}
                </ModernText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* AI Status Indicator */}
        <View style={styles.aiStatusContainer}>
          <Animated.View style={[styles.aiIndicator, { transform: [{ scale: pulseAnim }] }]}>
            <Ionicons name="sparkles" size={16} color={newTheme.colors.accent} />
          </Animated.View>
          <ModernText variant="caption" style={styles.aiStatusText}>
            AI Assistant Ready
          </ModernText>
        </View>

        {/* Messages */}
        <ScrollView 
          ref={scrollViewRef}
          style={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messagesContent}
        >
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <View style={styles.typingContainer}>
              <View style={styles.botAvatar}>
                <ModernText variant="h4">🤖</ModernText>
              </View>
              <View style={styles.typingBubble}>
                <ModernText variant="caption" style={styles.typingText}>
                  AI is thinking...
                </ModernText>
                <View style={styles.typingDots}>
                  <Animated.View style={[styles.typingDot, { opacity: pulseAnim }]} />
                  <Animated.View style={[styles.typingDot, { opacity: pulseAnim }]} />
                  <Animated.View style={[styles.typingDot, { opacity: pulseAnim }]} />
                </View>
              </View>
            </View>
          )}
        </ScrollView>




      </KeyboardAvoidingView>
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
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  backButton: {
    padding: newTheme.spacing[2],
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  quickActionsContainer: {
    paddingHorizontal: newTheme.spacing[6],
    paddingBottom: newTheme.spacing[4],
    gap: newTheme.spacing[3],
  },
  quickActionButton: {
    backgroundColor: newTheme.colors.surface,
    paddingVertical: newTheme.spacing[3],
    paddingHorizontal: newTheme.spacing[4],
    borderRadius: newTheme.borderRadius.full,
    borderWidth: 1,
    borderColor: newTheme.colors.border,
  },
  quickActionText: {
    color: newTheme.colors.text,
    textAlign: 'center',
  },
  botLabelContainer: {
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[2],
  },
  botLabel: {
    color: newTheme.colors.success,
    fontWeight: '600',
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: newTheme.spacing[6],
  },
  messagesContent: {
    paddingVertical: newTheme.spacing[2],
  },
  messageContainer: {
    flexDirection: 'row',
    marginVertical: newTheme.spacing[2],
    alignItems: 'flex-end',
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  botMessageContainer: {
    justifyContent: 'flex-start',
  },
  botAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: newTheme.colors.success + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: newTheme.spacing[2],
  },
  messageBubble: {
    maxWidth: '80%',
    paddingVertical: newTheme.spacing[3],
    paddingHorizontal: newTheme.spacing[4],
    borderRadius: newTheme.borderRadius.lg,
  },
  userMessage: {
    backgroundColor: newTheme.colors.success,
    marginLeft: 'auto',
  },
  botMessage: {
    backgroundColor: newTheme.colors.surface,
    borderWidth: 1,
    borderColor: newTheme.colors.border,
  },
  messageText: {
    lineHeight: 20,
  },
  // Enhanced AI Chatbot Styles
  smartActionsContainer: {
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surface,
    borderRadius: newTheme.borderRadius.lg,
    marginHorizontal: newTheme.spacing[4],
    marginBottom: newTheme.spacing[4],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  smartActionsTitle: {
    marginBottom: newTheme.spacing[3],
    color: newTheme.colors.text,
    fontWeight: '600',
  },
  smartActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: newTheme.spacing[2],
  },
  smartActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: newTheme.spacing[2],
    paddingHorizontal: newTheme.spacing[3],
    borderRadius: newTheme.borderRadius.md,
    gap: newTheme.spacing[2],
    minWidth: '45%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  navigationAction: {
    backgroundColor: newTheme.colors.primary,
  },
  dataAction: {
    backgroundColor: newTheme.colors.info,
  },
  actionAction: {
    backgroundColor: newTheme.colors.accent,
  },
  smartActionText: {
    color: newTheme.colors.surface,
    fontWeight: '600',
    fontSize: 12,
  },
  aiStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: newTheme.spacing[2],
    gap: newTheme.spacing[2],
  },
  aiIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: newTheme.colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiStatusText: {
    color: newTheme.colors.accent,
    fontWeight: '600',
  },
  // Typing Indicator Styles
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[2],
  },
  typingBubble: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: newTheme.borderRadius.lg,
    paddingVertical: newTheme.spacing[3],
    paddingHorizontal: newTheme.spacing[4],
    marginLeft: newTheme.spacing[2],
    borderWidth: 1,
    borderColor: newTheme.colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  typingText: {
    color: newTheme.colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  typingDots: {
    flexDirection: 'row',
    gap: 4,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: newTheme.colors.primary,
  },
});