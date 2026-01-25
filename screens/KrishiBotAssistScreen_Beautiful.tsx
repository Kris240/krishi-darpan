import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Easing,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { useLanguage } from '../src/context/LanguageContext';
import { useAppStore } from '../src/store/useAppStore';

// Get screen dimensions for responsive design
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const wp = (percentage: number) => (screenWidth * percentage) / 100;
const hp = (percentage: number) => (screenHeight * percentage) / 100;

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
  category: 'navigation' | 'data' | 'action' | 'other';
}

// 🎨 Beautiful Modern MessageBubble Component
const MessageBubble = ({ message, index }: { message: Message; index: number }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(30)).current;
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Staggered entrance animation
    const delay = index * 150;
    
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(opacity, { 
          toValue: 1, 
          duration: 600,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true 
        }),
        Animated.timing(translateY, { 
          toValue: 0, 
          duration: 600,
          easing: Easing.out(Easing.back(1.5)),
          useNativeDriver: true 
        }),
        Animated.timing(scale, { 
          toValue: 1, 
          duration: 600,
          easing: Easing.out(Easing.back(1.2)),
          useNativeDriver: true 
        })
      ])
    ]).start();
  }, [opacity, translateY, scale, index]);

  const handleSpeak = () => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      Speech.speak(message.text, {
        language: 'en-US',
        rate: 0.8,
        pitch: 1.0,
        onDone: () => setIsSpeaking(false),
        onStopped: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
    }
  };

  const formatTime = (timestamp: Date) => {
    return timestamp.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const isUser = message.sender === 'user';

  return (
    <Animated.View style={[
      styles.messageContainer,
      isUser ? styles.userMessageContainer : styles.botMessageContainer,
      { 
        opacity, 
        transform: [{ translateY }, { scale }] 
      }
    ]}>
      {/* Bot Avatar */}
      {!isUser && (
        <View style={styles.avatarContainer}>
          <LinearGradient
            colors={[newTheme.colors.primary, newTheme.colors.secondary]}
            style={styles.botAvatar}
          >
            <Ionicons name="leaf" size={16} color="white" />
          </LinearGradient>
        </View>
      )}

      {/* Message Bubble */}
      <View style={[
        styles.messageBubble,
        isUser ? styles.userMessage : styles.botMessage
      ]}>
        {!isUser && (
          <LinearGradient
            colors={['#F8FAFC', '#F1F5F9']}
            style={styles.botMessageGradient}
          >
            <ModernText variant="body" style={styles.botMessageText}>
              {message.text}
            </ModernText>
          </LinearGradient>
        )}
        
        {isUser && (
          <LinearGradient
            colors={[newTheme.colors.primary, newTheme.colors.secondary]}
            style={styles.userMessageGradient}
          >
            <ModernText variant="body" style={styles.userMessageText}>
              {message.text}
            </ModernText>
          </LinearGradient>
        )}

        {/* Message Footer */}
        <View style={styles.messageFooter}>
          <ModernText
            variant="caption"
            style={{
              ...styles.timestamp,
              color: isUser ? newTheme.colors.surface + '80' : newTheme.colors.textMuted
            }}
          >
            {formatTime(message.timestamp)}
          </ModernText>

          {/* Bot Actions */}
          {!isUser && (
            <View style={styles.botActions}>
              <TouchableOpacity 
                style={[styles.actionButton, isSpeaking && styles.speakingButton]}
                onPress={handleSpeak}
              >
                <Ionicons
                  name={isSpeaking ? 'volume-high' : 'volume-medium-outline'}
                  size={14}
                  color={isSpeaking ? newTheme.colors.danger : newTheme.colors.primary}
                />
              </TouchableOpacity>
            </View>
          )}

          {/* User Message Status */}
          {isUser && (
            <View style={styles.messageStatus}>
              <Ionicons name="checkmark-done" size={12} color={newTheme.colors.surface + '60'} />
            </View>
          )}
        </View>
      </View>

      {/* User Avatar */}
      {isUser && (
        <View style={styles.avatarContainer}>
          <LinearGradient
            colors={[newTheme.colors.accent, newTheme.colors.primary]}
            style={styles.userAvatar}
          >
            <Ionicons name="person" size={16} color="white" />
          </LinearGradient>
        </View>
      )}
    </Animated.View>
  );
};

// 🎯 Smart Action Button Component
const SmartActionButton = ({ action, onPress }: { action: SmartAction; onPress: () => void }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(opacityAnim, { toValue: 0.8, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'navigation': return newTheme.colors.info;
      case 'data': return newTheme.colors.success;
      case 'action': return newTheme.colors.warning;
      default: return newTheme.colors.primary;
    }
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }], opacity: opacityAnim }}>
      <TouchableOpacity
        style={[styles.smartActionButton, { borderColor: getCategoryColor(action.category) }]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
      >
        <LinearGradient
          colors={[getCategoryColor(action.category) + '10', getCategoryColor(action.category) + '05']}
          style={styles.actionButtonGradient}
        >
          <View style={[styles.actionIconContainer, { backgroundColor: getCategoryColor(action.category) }]}>
            <Ionicons name={action.icon as any} size={16} color="white" />
          </View>
          <ModernText
            variant="caption"
            style={{
              ...styles.actionLabel,
              color: getCategoryColor(action.category)
            }}
          >
            {action.label}
          </ModernText>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

// 💬 Typing Indicator Component
const TypingIndicator = () => {
  const dotAnims = [
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
  ];

  useEffect(() => {
    const createDotAnimation = (animValue: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(animValue, { toValue: 1, duration: 400, useNativeDriver: true }),
          Animated.timing(animValue, { toValue: 0, duration: 400, useNativeDriver: true }),
        ])
      );
    };

    Animated.parallel([
      createDotAnimation(dotAnims[0], 0),
      createDotAnimation(dotAnims[1], 200),
      createDotAnimation(dotAnims[2], 400),
    ]).start();
  }, []);

  return (
    <View style={styles.typingContainer}>
      <View style={styles.avatarContainer}>
        <LinearGradient
          colors={[newTheme.colors.primary, newTheme.colors.secondary]}
          style={styles.botAvatar}
        >
          <Ionicons name="leaf" size={16} color="white" />
        </LinearGradient>
      </View>
      <View style={styles.typingBubble}>
        <View style={styles.typingDots}>
          {dotAnims.map((anim, index) => (
            <Animated.View
              key={index}
              style={[
                styles.typingDot,
                { opacity: anim }
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

export default function KrishiBotAssistScreen({ navigation }: { navigation: any }) {
  const { shc } = useAppStore();
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputText, setInputText] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const inputRef = useRef<TextInput>(null);
  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

  // Initialize with beautiful entrance animations
  useEffect(() => {
    setMessages([{
      id: '1',
      text: "🌾 Welcome to Krishi-Darpan AI Assistant! I'm here to help you with farming insights, weather updates, crop recommendations, and much more. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
    }]);

    // Start entrance animations
    Animated.sequence([
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true
      }),
      Animated.timing(contentAnim, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true
      })
    ]).start();
  }, [language]);

  const smartActions: SmartAction[] = [
  { id: '1', label: 'Weather Update', icon: 'cloud-outline', command: 'Show me today\'s weather', category: 'data' },
  { id: '2', label: 'Crop Prices', icon: 'trending-up-outline', command: 'What are current crop prices?', category: 'data' },
  { id: '3', label: 'Fertilizer Guide', icon: 'flask-outline', command: 'Suggest fertilizers for my crops', category: 'data' },
  { id: '4', label: 'Add New Field', icon: 'add-circle-outline', command: 'I want to add a new field', category: 'action' },
  { id: '5', label: 'Pest Detection', icon: 'camera-outline', command: 'Help me detect crop pests', category: 'action' },
  { id: '6', label: 'Crop Advisory', icon: 'information-circle-outline', command: 'Give me farming advice', category: 'navigation' },
  { id: '7', label: 'Other Query', icon: 'help-circle-outline', command: 'I have another query', category: 'other' },
  ];

  const simulateTyping = async (duration: number = 2000) => {
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, duration));
    setIsTyping(false);
  };

  const addMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleSmartAction = async (action: SmartAction) => {
    addMessage(action.command, 'user');
    await simulateTyping(1500);
    
    // Handle different action types
    switch (action.id) {
      case '1': // Weather
        try {
          const Location = require('expo-location');
          const { status } = await Location.requestForegroundPermissionsAsync();
          if (status === 'granted') {
            const location = await Location.getCurrentPositionAsync({});
            const { latitude, longitude } = location.coords;
            const apiKey = '646824f2b7b86caffec1d0b16ea77f79';
            const weatherResponse = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric` // external API
            );
            const forecastResponse = await fetch(
              `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric` // external API
            );
            if (weatherResponse.ok && forecastResponse.ok) {
              const weatherData = await weatherResponse.json();
              const forecastData = await forecastResponse.json();
              const formattedWeather = {
                temperature: `${Math.round(weatherData.main.temp)}°C`,
                humidity: `${weatherData.main.humidity}%`,
                precipitation: `${weatherData.clouds ? weatherData.clouds.all : 0}%`,
                windSpeed: `${weatherData.wind ? Math.round(weatherData.wind.speed * 3.6) : 0} km/h`,
                location: `${weatherData.name}, ${weatherData.sys.country}`,
                condition: weatherData.weather[0].main,
                description: weatherData.weather[0].description,
                forecast: [
                  {
                    day: 'Today',
                    temp: `${Math.round(weatherData.main.temp)}°C`,
                    condition: weatherData.weather[0].main,
                    rain: `${weatherData.clouds ? weatherData.clouds.all : 0}%`
                  }
                ]
              };
              // Add forecast for next days
              const tomorrow = new Date();
              tomorrow.setDate(tomorrow.getDate() + 1);
              const tomorrowDate = tomorrow.toISOString().split('T')[0];
              const dayAfter = new Date();
              dayAfter.setDate(dayAfter.getDate() + 2);
              const dayAfterDate = dayAfter.toISOString().split('T')[0];
              const tomorrowForecast = forecastData.list.find((item: any) => item.dt_txt.includes(tomorrowDate) && item.dt_txt.includes('12:00'));
              const dayAfterForecast = forecastData.list.find((item: any) => item.dt_txt.includes(dayAfterDate) && item.dt_txt.includes('12:00'));
              if (tomorrowForecast) {
                formattedWeather.forecast.push({
                  day: 'Tomorrow',
                  temp: `${Math.round(tomorrowForecast.main.temp)}°C`,
                  condition: tomorrowForecast.weather[0].main,
                  rain: `${tomorrowForecast.pop ? Math.round(tomorrowForecast.pop * 100) : 0}%`
                });
              }
              if (dayAfterForecast) {
                formattedWeather.forecast.push({
                  day: dayAfter.toLocaleDateString('en-US', { weekday: 'long' }),
                  temp: `${Math.round(dayAfterForecast.main.temp)}°C`,
                  condition: dayAfterForecast.weather[0].main,
                  rain: `${dayAfterForecast.pop ? Math.round(dayAfterForecast.pop * 100) : 0}%`
                });
              }
              addMessage(
                `🌤️ **Current Weather Data for ${formattedWeather.location}**\n\n` +
                `🌡️ Temperature: ${formattedWeather.temperature}\n` +
                `💧 Humidity: ${formattedWeather.humidity}\n` +
                `🌧️ Precipitation Chance: ${formattedWeather.precipitation}\n` +
                `💨 Wind Speed: ${formattedWeather.windSpeed}\n` +
                `☁️ Condition: ${formattedWeather.condition} - ${formattedWeather.description}\n\n` +
                `**Forecast:**\n` +
                formattedWeather.forecast.map(day => `• ${day.day}: ${day.temp}, ${day.condition}, Rain: ${day.rain}`).join('\n'),
                'bot'
              );
              break;
            }
          }
        } catch (error) {
          console.error('Error fetching weather data:', error);
        }
        // Fallback to mock data if API call fails
        addMessage("🌤️ Today's weather: Partly cloudy, 28°C. Perfect conditions for irrigation! Humidity: 65%, Wind: 12 km/h from SW. No rain expected for the next 3 days.", 'bot');
        break;
      case '2': // Prices
        addMessage("📈 Current market prices:\n• Wheat: ₹2,150/quintal\n• Rice: ₹1,950/quintal\n• Sugarcane: ₹350/quintal\n• Cotton: ₹5,200/quintal\n\nPrices are trending upward! Good time to sell.", 'bot');
        break;
      case '3': // Fertilizer
        addMessage("🧪 Based on your soil health card:\n• Nitrogen: Apply Urea 100kg/acre\n• Phosphorus: DAP 50kg/acre\n• Potassium: MOP 25kg/acre\n\nApply in 3 splits for best results. Would you like a detailed schedule?", 'bot');
        break;
      case '4': // Add Field
        addMessage("🆕 Great! I'll help you add a new field. Let me guide you through the process...", 'bot');
        setTimeout(() => navigation?.navigate('AddFieldDetails'), 1000);
        break;
      case '5': // Pest Detection
        addMessage("📸 I'll help you detect pests using AI! Please take a clear photo of the affected crop area...", 'bot');
        setTimeout(() => navigation?.navigate('PestManagement'), 1000);
        break;
      case '6': // Advisory
        addMessage("🌾 Here are today's farming recommendations:\n• Best time for sowing: Early morning\n• Soil moisture: Adequate\n• Fertilizer application: Recommended\n• Pest alert: Monitor for aphids\n\nWould you like detailed advice for any specific crop?", 'bot');
        break;
      default:
        addMessage("I'm here to help! Please choose from the available options or type your question.", 'bot');
    }
  };

  // Removed handleSendMessage and all inputText logic

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[newTheme.colors.background, newTheme.colors.surface]}
        style={styles.backgroundGradient}
      >
        {/* Beautiful Header */}
        <Animated.View style={[styles.header, { opacity: headerAnim, transform: [{ translateY: headerAnim.interpolate({ inputRange: [0, 1], outputRange: [-50, 0] }) }] }]}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation?.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <View style={styles.botHeaderAvatar}>
              <LinearGradient
                colors={[newTheme.colors.primary, newTheme.colors.secondary]}
                style={styles.headerAvatarGradient}
              >
                <Ionicons name="leaf" size={20} color="white" />
              </LinearGradient>
            </View>
            <View style={styles.headerText}>
              <ModernText variant="h4" style={styles.headerTitle}>Krishi AI Assistant</ModernText>
              <ModernText variant="caption" style={styles.headerSubtitle}>
                🟢 Online • Ready to help
              </ModernText>
            </View>
          </View>

          <TouchableOpacity style={styles.headerAction}>
            <Ionicons name="settings-outline" size={20} color={newTheme.colors.textSecondary} />
          </TouchableOpacity>
        </Animated.View>

        {/* Chat Content */}
        <Animated.View style={[styles.content, { opacity: contentAnim }]}>
          <ScrollView
            ref={scrollViewRef}
            style={styles.messagesContainer}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((message, index) => (
              <MessageBubble key={message.id} message={message} index={index} />
            ))}
            
            {isTyping && <TypingIndicator />}
          </ScrollView>

          {/* Smart Actions */}
          {!showCustomInput && (
            <View style={styles.smartActionsContainer}>
              <ModernText variant="caption" style={styles.smartActionsTitle}>
                ⚡ Quick Actions
              </ModernText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.smartActionsScroll}>
                {smartActions.map((action) => (
                  <SmartActionButton
                    key={action.id}
                    action={action}
                    onPress={() => handleSmartAction(action)}
                  />
                ))}
              </ScrollView>
            </View>
          )}

          {/* Input Section removed as requested */}
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  backgroundGradient: {
    flex: 1,
  },
  
  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border + '20',
    backgroundColor: newTheme.colors.surface + '95',
    backdropFilter: 'blur(10px)',
  },
  backButton: {
    padding: wp(2),
    borderRadius: wp(2),
    backgroundColor: newTheme.colors.background + '50',
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: wp(3),
  },
  botHeaderAvatar: {
    marginRight: wp(3),
  },
  headerAvatarGradient: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: newTheme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: newTheme.colors.textSecondary,
    marginTop: 2,
  },
  headerAction: {
    padding: wp(2),
  },

  // Content Styles
  content: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: wp(4),
    paddingBottom: hp(2),
  },

  // Message Styles
  messageContainer: {
    flexDirection: 'row',
    marginVertical: hp(1),
    maxWidth: '85%',
  },
  userMessageContainer: {
    alignSelf: 'flex-end',
    flexDirection: 'row-reverse',
  },
  botMessageContainer: {
    alignSelf: 'flex-start',
  },
  avatarContainer: {
    marginHorizontal: wp(2),
  },
  botAvatar: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: newTheme.colors.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  userAvatar: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: newTheme.colors.accent,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  messageBubble: {
    flex: 1,
    borderRadius: wp(4),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  userMessage: {},
  botMessage: {},
  botMessageGradient: {
    padding: wp(3),
    paddingBottom: wp(6),
  },
  userMessageGradient: {
    padding: wp(3),
    paddingBottom: wp(6),
  },
  botMessageText: {
    color: newTheme.colors.text,
    lineHeight: 20,
  },
  userMessageText: {
    color: 'white',
    lineHeight: 20,
  },
  messageFooter: {
    position: 'absolute',
    bottom: wp(1.5),
    right: wp(3),
    left: wp(3),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timestamp: {
    fontSize: 10,
  },
  botActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: wp(1),
    borderRadius: wp(2),
    backgroundColor: newTheme.colors.background + '30',
  },
  speakingButton: {
    backgroundColor: newTheme.colors.danger + '20',
  },
  messageStatus: {},

  // Typing Indicator Styles
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: hp(1),
  },
  typingBubble: {
    backgroundColor: newTheme.colors.surface,
    padding: wp(3),
    borderRadius: wp(4),
    marginLeft: wp(2),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  typingDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: newTheme.colors.textMuted,
    marginHorizontal: 2,
  },

  // Smart Actions Styles
  smartActionsContainer: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border + '10',
  },
  smartActionsTitle: {
    color: newTheme.colors.textSecondary,
    marginBottom: hp(1),
    fontWeight: '600',
  },
  smartActionsScroll: {
    flexDirection: 'row',
  },
  smartActionButton: {
    marginRight: wp(3),
    borderRadius: wp(3),
    borderWidth: 1,
    overflow: 'hidden',
  },
  actionButtonGradient: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(1.5),
    alignItems: 'center',
    minWidth: wp(20),
  },
  actionIconContainer: {
    width: wp(6),
    height: wp(6),
    borderRadius: wp(3),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(0.5),
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },

  // Input Styles
  inputContainer: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border + '10',
  },
  inputGradient: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderRadius: wp(6),
    paddingHorizontal: wp(3),
    paddingVertical: hp(1),
    borderWidth: 1,
    borderColor: newTheme.colors.border + '30',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  voiceButton: {
    padding: wp(2),
    marginRight: wp(2),
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: newTheme.colors.text,
    maxHeight: hp(12),
    paddingVertical: hp(1),
  },
  sendButton: {
    marginLeft: wp(2),
  },
  sendButtonGradient: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    alignItems: 'center',
    justifyContent: 'center',
  },
});