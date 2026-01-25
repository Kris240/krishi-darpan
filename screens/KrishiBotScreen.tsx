import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function KrishiBotScreen({ navigation }: { navigation: any }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! How can I assist you today?',
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');

  const quickActions = [
    "What's the best fertilizer for wheat?",
    "How's the weather today?",
    "Show me my field tasks"
  ];

  const sendMessage = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText.trim(),
        sender: 'user',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, newMessage]);
      setInputText('');
      
      // Simulate bot response
      setTimeout(() => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: 'Thank you for your question! I\'m processing your request...',
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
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
          style={[
            styles.messageText,
            { color: message.sender === 'user' ? newTheme.colors.surface : newTheme.colors.text }
          ]}
        >
          {message.text}
        </ModernText>
      </View>
    </View>
  );
  "Irrigation schedule",
  "Pest control methods"
];

const botResponses: { [key: string]: string } = {
  "weather": "🌤️ Today's weather looks perfect for farming! Temperature: 28°C, Humidity: 65%, Light winds from southeast. Ideal conditions for irrigation and spraying activities.",
  "fertilizer": "🌾 For wheat cultivation, I recommend:\n• NPK 20:20:20 during sowing\n• Urea after 21 days\n• DAP for phosphorus boost\n• Apply in early morning for best absorption",
  "disease": "🔍 Common crop diseases this season:\n• Wheat rust - Apply fungicide\n• Rice blast - Improve drainage\n• Cotton bollworm - Use pheromone traps\nShare a photo for precise identification!",
  "market": "📈 Current market trends:\n• Wheat: ₹2,125/quintal (↑1.2%)\n• Rice: ₹2,183/quintal (↑1.5%)\n• Cotton: ₹6,620/quintal (↑0.3%)\nGreat time to sell wheat and rice!",
  "irrigation": "💧 Smart irrigation schedule:\n• Early morning (5-7 AM) - Best absorption\n• Avoid midday watering\n• Check soil moisture at 6 inches depth\n• Water deeply but less frequently",
  "pest": "🐛 Integrated pest management:\n• Use beneficial insects\n• Neem oil for organic control\n• Crop rotation to break pest cycles\n• Monitor regularly with sticky traps"
};

export default function KrishiBotScreen({ navigation }: { navigation: any }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "नमस्ते! 🙏 I'm Krishi Bot, your AI farming assistant. How can I help you today? Ask me about crops, weather, diseases, or market prices!",
      isBot: true,
      timestamp: new Date(),
      suggestions: quickSuggestions.slice(0, 3)
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const typingAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isTyping) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(typingAnimation, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(typingAnimation, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      typingAnimation.setValue(0);
    }
  }, [isTyping]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('weather') || lowerMessage.includes('मौसम')) {
      return botResponses.weather;
    }
    if (lowerMessage.includes('fertilizer') || lowerMessage.includes('खाद')) {
      return botResponses.fertilizer;
    }
    if (lowerMessage.includes('disease') || lowerMessage.includes('बीमारी')) {
      return botResponses.disease;
    }
    if (lowerMessage.includes('market') || lowerMessage.includes('बाजार')) {
      return botResponses.market;
    }
    if (lowerMessage.includes('irrigation') || lowerMessage.includes('सिंचाई')) {
      return botResponses.irrigation;
    }
    if (lowerMessage.includes('pest') || lowerMessage.includes('कीट')) {
      return botResponses.pest;
    }
    
    return "🤔 That's an interesting question! While I'm learning more about this topic, I recommend consulting with local agricultural experts or checking our other app sections for detailed information.";
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isBot: true,
        timestamp: new Date(),
        suggestions: Math.random() > 0.5 ? quickSuggestions.slice(0, 2) : undefined
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const MessageBubble = ({ message }: { message: ChatMessage }) => (
    <View style={[
      styles.messageBubble,
      message.isBot ? styles.botBubble : styles.userBubble
    ]}>
      {message.isBot && (
        <View style={styles.botAvatar}>
          <Ionicons name="leaf" size={16} color={newTheme.colors.surface} />
        </View>
      )}
      
      <View style={[
        styles.messageContent,
        message.isBot ? styles.botMessageContent : styles.userMessageContent
      ]}>
        <ModernText 
          variant="body"
          style={{
            ...styles.messageText,
            color: message.isBot ? newTheme.colors.text : newTheme.colors.surface
          }}
        >
          {message.text}
        </ModernText>
        
        <ModernText 
          variant="caption" 
          style={{
            ...styles.timestamp,
            color: message.isBot ? newTheme.colors.textMuted : newTheme.colors.surface + '80'
          }}
        >
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </ModernText>
      </View>
    </View>
  );

  const SuggestionChips = ({ suggestions }: { suggestions: string[] }) => (
    <View style={styles.suggestionsContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.suggestionsRow}>
          {suggestions.map((suggestion, index) => (
            <TouchableOpacity
              key={index}
              style={styles.suggestionChip}
              onPress={() => sendMessage(suggestion)}
            >
              <ModernText variant="caption" style={styles.suggestionText}>
                {suggestion}
              </ModernText>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );

  const TypingIndicator = () => (
    <View style={styles.typingContainer}>
      <View style={styles.botAvatar}>
        <Ionicons name="leaf" size={16} color={newTheme.colors.surface} />
      </View>
      <View style={styles.typingBubble}>
        <View style={styles.typingDots}>
          {[0, 1, 2].map((i) => (
            <Animated.View
              key={i}
              style={[
                styles.typingDot,
                {
                  opacity: typingAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.4, 1],
                  }),
                  transform: [{
                    translateY: typingAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -3],
                    }),
                  }],
                }
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <View style={styles.botHeaderAvatar}>
            <Ionicons name="leaf" size={20} color={newTheme.colors.surface} />
          </View>
          <View>
            <ModernText variant="h4" style={styles.headerTitle}>
              Krishi Bot
            </ModernText>
            <ModernText variant="caption" color="secondary">
              Your AI Farming Assistant
            </ModernText>
          </View>
        </View>
        
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="ellipsis-vertical" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd()}
        >
          {messages.map((message) => (
            <View key={message.id}>
              <MessageBubble message={message} />
              {message.suggestions && (
                <SuggestionChips suggestions={message.suggestions} />
              )}
            </View>
          ))}
          
          {isTyping && <TypingIndicator />}
        </ScrollView>

        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="Ask me anything about farming..."
              placeholderTextColor={newTheme.colors.textMuted}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={300}
            />
            
            <TouchableOpacity
              style={[
                styles.sendButton,
                inputText.trim() ? styles.sendButtonActive : {}
              ]}
              onPress={() => sendMessage(inputText)}
              disabled={!inputText.trim()}
            >
              <Ionicons 
                name="send" 
                size={20} 
                color={inputText.trim() ? newTheme.colors.surface : newTheme.colors.textMuted} 
              />
            </TouchableOpacity>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.quickActions}>
              {quickSuggestions.slice(3).map((suggestion, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.quickActionButton}
                  onPress={() => sendMessage(suggestion)}
                >
                  <ModernText variant="caption" style={styles.quickActionText}>
                    {suggestion}
                  </ModernText>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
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
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[3],
    flex: 1,
    marginLeft: newTheme.spacing[3],
  },
  botHeaderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: newTheme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
  },
  menuButton: {
    padding: newTheme.spacing[2],
  },
  chatContainer: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: newTheme.spacing[4],
    gap: newTheme.spacing[4],
  },
  messageBubble: {
    flexDirection: 'row',
    marginBottom: newTheme.spacing[2],
  },
  botBubble: {
    justifyContent: 'flex-start',
  },
  userBubble: {
    justifyContent: 'flex-end',
  },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: newTheme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: newTheme.spacing[2],
  },
  messageContent: {
    maxWidth: '75%',
    padding: newTheme.spacing[4],
    borderRadius: newTheme.borderRadius.lg,
  },
  botMessageContent: {
    backgroundColor: newTheme.colors.surface,
    borderBottomLeftRadius: newTheme.spacing[2],
  },
  userMessageContent: {
    backgroundColor: newTheme.colors.primary,
    borderBottomRightRadius: newTheme.spacing[2],
    marginLeft: 'auto',
  },
  messageText: {
    marginBottom: newTheme.spacing[2],
    lineHeight: 20,
  },
  timestamp: {
    textAlign: 'right',
  },
  suggestionsContainer: {
    marginBottom: newTheme.spacing[3],
    marginLeft: 44,
  },
  suggestionsRow: {
    flexDirection: 'row',
    gap: newTheme.spacing[2],
  },
  suggestionChip: {
    backgroundColor: newTheme.colors.primary + '20',
    paddingHorizontal: newTheme.spacing[3],
    paddingVertical: newTheme.spacing[2],
    borderRadius: newTheme.borderRadius.full,
    borderWidth: 1,
    borderColor: newTheme.colors.primary + '40',
  },
  suggestionText: {
    color: newTheme.colors.primary,
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typingBubble: {
    backgroundColor: newTheme.colors.surface,
    padding: newTheme.spacing[4],
    borderRadius: newTheme.borderRadius.lg,
    borderBottomLeftRadius: newTheme.spacing[2],
  },
  typingDots: {
    flexDirection: 'row',
    gap: newTheme.spacing[1],
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: newTheme.colors.textMuted,
  },
  inputContainer: {
    padding: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: newTheme.colors.background,
    borderRadius: newTheme.borderRadius.lg,
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[3],
    marginBottom: newTheme.spacing[3],
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: newTheme.colors.text,
    maxHeight: 80,
    marginRight: newTheme.spacing[3],
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: newTheme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonActive: {
    backgroundColor: newTheme.colors.primary,
  },
  quickActions: {
    flexDirection: 'row',
    gap: newTheme.spacing[2],
  },
  quickActionButton: {
    backgroundColor: newTheme.colors.background,
    paddingHorizontal: newTheme.spacing[3],
    paddingVertical: newTheme.spacing[2],
    borderRadius: newTheme.borderRadius.md,
    borderWidth: 1,
    borderColor: newTheme.colors.border,
  },
  quickActionText: {
    color: newTheme.colors.text,
  },
});