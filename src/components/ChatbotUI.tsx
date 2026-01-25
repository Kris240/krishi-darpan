import { theme } from '@/constants/theme';
import SmartChatbot, { ChatMessage } from '@/src/utils/smartChatbot';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../utils/translations';

const { width, height } = Dimensions.get('window');

interface ChatbotUIProps {
  visible: boolean;
  onClose: () => void;
  userId: string;
}

const ChatbotUI: React.FC<ChatbotUIProps> = ({ visible, onClose, userId }) => {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatbot, setChatbot] = useState<SmartChatbot | null>(null);
  
  const scrollViewRef = useRef<ScrollView>(null);
  const slideAnim = useRef(new Animated.Value(height)).current;

  useEffect(() => {
    if (visible) {
      try {
        console.log('Initializing chatbot with userId:', userId);
        
        // Initialize chatbot
        const bot = new SmartChatbot(userId);
        setChatbot(bot);
        
        // Always add welcome message when chatbot becomes visible
        const welcomeMessage: ChatMessage = {
          id: Date.now().toString() + '-welcome',
          text: "Hello! How can I help you today?",
          sender: 'bot',
          timestamp: new Date(),
          type: 'text',
        };
        // Reset messages and add welcome message
        setMessages([welcomeMessage]);
        
        // Animate in
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 80,
          friction: 8,
        }).start();
      } catch (error) {
        console.error('Error initializing chatbot:', error);
        
        // Add error message
        const errorMessage: ChatMessage = {
          id: Date.now().toString() + '-error',
          text: "There was an error initializing the chatbot. Please try again later.",
          sender: 'bot',
          timestamp: new Date(),
          type: 'text',
        };
        setMessages([errorMessage]);
      }
    } else {
      // Animate out
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, userId]);

  const sendMessage = async () => {
    if (!inputText.trim() || !chatbot) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9),
      text: inputText.trim(),
      sender: 'user',
      timestamp: new Date(),
      type: 'text',
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);

    try {
      console.log('Processing message:', userMessage.text);
      
      // Simulate typing delay (reduced for better UX)
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Process the message and get response
      const botResponse = await chatbot.processMessage(userMessage.text);
      console.log('Received bot response:', botResponse);
      
      // Handle navigation actions if present in metadata
      if (botResponse.metadata?.actionType === 'navigation' && botResponse.metadata?.destination) {
        handleNavigation(botResponse.metadata.destination, botResponse.metadata);
      }
      
      // Update messages state with the bot response
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
      
      // Scroll to bottom after response
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    } catch (error) {
      console.error('Chatbot error:', error);
      setIsTyping(false);
      
      const errorMessage: ChatMessage = {
        id: Date.now().toString() + '-error-' + Math.random().toString(36).substring(2, 11),
        text: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };
  
  // Handle navigation requests from chatbot
  const navigation = useNavigation<any>();
  
  const handleNavigation = (destination: string, metadata: any) => {
    console.log(`Navigating to ${destination} with metadata:`, metadata);
    // Close the chatbot UI first
    onClose();
    
    // Navigate to the appropriate screen based on destination
    setTimeout(() => {
      try {
        console.log('Attempting navigation to:', destination);
        switch(destination) {
          case 'WeatherScreen':
            console.log('Navigating to Weather screen');
            navigation.navigate('Weather');
            break;
          case 'PestDetectionScreen':
            console.log('Navigating to PhotoDiagnosis screen');
            navigation.navigate('PhotoDiagnosis', {});
            break;
          default:
            console.log(`Unknown destination: ${destination}`);
        }
      } catch (error) {
        console.error('Navigation error:', error);
      }
    }, 500); // Increased delay to ensure UI closes first
  };

  const formatMessageText = (text: string, messageId: string) => {
    // Simple formatting for emoji and structure with unique keys
    return text.split('\n').map((line, index) => (
      <Text key={`${messageId}-line-${index}`} style={styles.messageText}>
        {line}
        {index < text.split('\n').length - 1 && '\n'}
      </Text>
    ));
  };

  const MessageBubble = ({ message }: { message: ChatMessage }) => {
    const isUser = message.sender === 'user';
    
    return (
      <View style={[
        styles.messageBubble,
        isUser ? styles.userMessage : styles.botMessage
      ]}>
        {!isUser && (
          <View style={styles.botAvatar}>
            <Ionicons name="leaf" size={16} color={theme.colors.primary} />
          </View>
        )}
        <View style={[
          styles.messageContent,
          isUser ? styles.userMessageContent : styles.botMessageContent
        ]}>
          {formatMessageText(message.text, message.id)}
          <Text style={[
            styles.messageTime,
            isUser ? styles.userMessageTime : styles.botMessageTime
          ]}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </View>
    );
  };

  const TypingIndicator = () => (
    <View style={[styles.messageBubble, styles.botMessage]}>
      <View style={styles.botAvatar}>
        <Ionicons name="leaf" size={16} color={theme.colors.primary} />
      </View>
      <View style={[styles.messageContent, styles.botMessageContent, styles.typingIndicator]}>
        <Text style={styles.typingText}>AI is thinking...</Text>
        <View style={styles.typingDots}>
          <View style={[styles.dot, styles.dot1]} />
          <View style={[styles.dot, styles.dot2]} />
          <View style={[styles.dot, styles.dot3]} />
        </View>
      </View>
    </View>
  );

  const SuggestedActions = () => {
    const handleQuickAction = async (text: string) => {
      if (!chatbot) {
        console.error('Chatbot not initialized');
        // Initialize chatbot if not already done
        try {
          console.log('Attempting to initialize chatbot with userId:', userId);
          const bot = new SmartChatbot(userId);
          setChatbot(bot);
        } catch (error) {
          console.error('Failed to initialize chatbot:', error);
          return;
        }
      }
      
      console.log('Quick action selected:', text);
      
      // Set the input text first
      setInputText(text);
      
      // Create a user message directly
      const userMessage: ChatMessage = {
        id: Date.now().toString() + '-' + Math.random().toString(36).substring(2, 11),
        text: text,
        sender: 'user',
        timestamp: new Date(),
        type: 'text',
      };

      // Add user message to the chat
      setMessages(prev => [...prev, userMessage]);
      setIsTyping(true);
      
      // Scroll to bottom
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
      
      try {
        // Simulate typing delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Process the message and get response
        const botResponse = await chatbot!.processMessage(text);
        console.log('Quick action response:', botResponse);
        
        // Update messages state with the bot response
        setMessages(prev => [...prev, botResponse]);
        setIsTyping(false);
        
        // Scroll to bottom after response
        setTimeout(() => {
          scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 100);
      } catch (error) {
        console.error('Quick action error:', error);
        setIsTyping(false);
        
        const errorMessage: ChatMessage = {
           id: Date.now().toString() + '-error-' + Math.random().toString(36).substr(2, 9),
           text: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
           sender: 'bot',
           timestamp: new Date(),
           type: 'text',
         };
        setMessages(prev => [...prev, errorMessage]);
      }
    };
    
    return (
      <View style={styles.suggestedActions}>
        <Text style={styles.suggestedTitle}>Quick Actions:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionsScroll}>
          <TouchableOpacity 
            style={styles.actionChip}
            onPress={() => handleQuickAction('What\'s the weather forecast?')}
          >
            <Ionicons name="sunny" size={16} color={theme.colors.primary} />
            <Text style={styles.actionChipText}>Weather</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionChip}
            onPress={() => handleQuickAction('Check my crop health')}
          >
            <Ionicons name="leaf" size={16} color={theme.colors.primary} />
            <Text style={styles.actionChipText}>Crop Health</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionChip}
            onPress={() => handleQuickAction('Show market prices')}
          >
            <Ionicons name="trending-up" size={16} color={theme.colors.primary} />
            <Text style={styles.actionChipText}>Prices</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionChip}
            onPress={() => handleQuickAction('Help with pest control')}
          >
            <Ionicons name="bug" size={16} color={theme.colors.primary} />
            <Text style={styles.actionChipText}>Pest Control</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionChip}
            onPress={() => handleQuickAction('Plan irrigation schedule')}
          >
            <Ionicons name="water" size={16} color={theme.colors.primary} />
            <Text style={styles.actionChipText}>Irrigation</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  };

  if (!visible) return null;

  return (
    <Animated.View 
      style={[
        styles.container,
        {
          transform: [{ translateY: slideAnim }]
        }
      ]}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          style={styles.keyboardAvoid}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.aiIndicator}>
                <Ionicons name="leaf" size={24} color={theme.colors.primary} />
              </View>
              <View>
                <Text style={styles.headerTitle}>AgriTech AI</Text>
                <Text style={styles.headerSubtitle}>Your Smart Farming Assistant</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={24} color={theme.colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Messages */}
          <ScrollView
            ref={scrollViewRef}
            style={styles.messagesContainer}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isTyping && <TypingIndicator />}
          </ScrollView>

          {/* Suggested Actions */}
          {messages.length <= 1 && <SuggestedActions />}

          {/* Input */}
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.textInput}
                value={inputText}
                onChangeText={setInputText}
                placeholder="Ask me anything about farming..."
                placeholderTextColor={theme.colors.textTertiary}
                multiline
                maxLength={500}
                onSubmitEditing={sendMessage}
                returnKeyType="send"
              />
              <TouchableOpacity 
                style={[
                  styles.sendButton,
                  { opacity: inputText.trim() ? 1 : 0.5 }
                ]}
                onPress={sendMessage}
                disabled={!inputText.trim() || isTyping}
              >
                <Ionicons name="send" size={20} color={theme.colors.white} />
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.background,
    zIndex: 1000,
  },
  safeArea: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  aiIndicator: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.accentBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...theme.typography.h5,
    color: theme.colors.textPrimary,
  },
  headerSubtitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  closeButton: {
    padding: theme.spacing.sm,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.surfaceVariant,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  messagesContent: {
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.md,
  },
  messageBubble: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: theme.spacing.sm,
  },
  userMessage: {
    justifyContent: 'flex-end',
  },
  botMessage: {
    justifyContent: 'flex-start',
  },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.accentBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageContent: {
    maxWidth: width * 0.7,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radii.md,
  },
  userMessageContent: {
    backgroundColor: theme.colors.primary,
    borderBottomRightRadius: theme.radii.xs,
  },
  botMessageContent: {
    backgroundColor: theme.colors.surface,
    borderBottomLeftRadius: theme.radii.xs,
  },
  messageText: {
    ...theme.typography.body2,
    color: theme.colors.textPrimary,
    lineHeight: 20,
  },
  messageTime: {
    ...theme.typography.caption,
    marginTop: theme.spacing.xs,
    fontSize: 10,
  },
  userMessageTime: {
    color: theme.colors.white,
    opacity: 0.8,
  },
  botMessageTime: {
    color: theme.colors.textTertiary,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  typingText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
  typingDots: {
    flexDirection: 'row',
    gap: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.textTertiary,
  },
  dot1: { opacity: 0.3 },
  dot2: { opacity: 0.6 },
  dot3: { opacity: 1.0 },
  suggestedActions: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  suggestedTitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  actionsScroll: {
    flexDirection: 'row',
  },
  actionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.radii.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.sm,
  },
  actionChipText: {
    ...theme.typography.caption,
    color: theme.colors.textPrimary,
    fontWeight: '500',
  },
  inputContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.radii.xl,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  textInput: {
    flex: 1,
    ...theme.typography.body2,
    color: theme.colors.textPrimary,
    maxHeight: 100,
    paddingVertical: theme.spacing.sm,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ChatbotUI;
