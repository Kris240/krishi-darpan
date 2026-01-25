import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { theme } from '@/constants/theme';

interface ChatScreenProps {
  navigation: any;
}

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({ navigation }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m Krishi Bot, your farming assistant. How can I help you today?',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');

  const samplePrompts = [
    'When should I apply fertilizer?',
    'What pesticide for aphids?',
    'Best irrigation schedule?',
    'Crop market prices',
    'Weather impact on crops',
  ];

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText),
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('fertilizer') || input.includes('nutrient')) {
      return 'For fertilizer recommendations, I suggest checking your soil health card first. Based on your field data, consider applying NPK fertilizer during the basal stage. Would you like specific dosage recommendations for your crop?';
    }
    
    if (input.includes('pest') || input.includes('insect') || input.includes('aphid')) {
      return 'For pest management, I recommend monitoring your fields regularly. For aphids, consider using systemic insecticides like Imidacloprid during early morning hours. Would you like information about spray windows?';
    }
    
    if (input.includes('irrigation') || input.includes('water')) {
      return 'Irrigation timing depends on your crop stage and weather conditions. Based on current weather data, I suggest morning irrigation between 6-8 AM. Check soil moisture levels before each irrigation cycle.';
    }
    
    if (input.includes('price') || input.includes('market')) {
      return 'Current wheat prices in Punjab: MSP ₹2,125/quintal, Local mandi ₹2,200/quintal (+3.5%). Rice prices are also showing positive trends. Would you like detailed market analysis?';
    }
    
    if (input.includes('weather')) {
      return 'Current weather in Patiala: 28°C, partly cloudy. Good conditions for most farm activities. Evening spray window (6-8 PM) is optimal today. Check the weather tab for detailed forecasts.';
    }
    
    return 'I understand you\'re asking about farming practices. Could you please be more specific about your crop, field conditions, or the particular issue you\'re facing? I\'m here to provide personalized agricultural guidance.';
  };

  const handlePromptPress = (prompt: string) => {
    setInputText(prompt);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Krishi Bot Assist</Text>
        <TouchableOpacity style={styles.infoButton}>
          <Ionicons name="information-circle-outline" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        {/* Sample Prompts */}
        {messages.length === 1 && (
          <View style={styles.promptsContainer}>
            <Text style={styles.promptsTitle}>Try asking:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {samplePrompts.map((prompt, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.promptChip}
                  onPress={() => handlePromptPress(prompt)}
                >
                  <Text style={styles.promptText}>{prompt}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Messages */}
        <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
          {messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageContainer,
                message.isUser ? styles.userMessageContainer : styles.botMessageContainer,
              ]}
            >
              <View
                style={[
                  styles.messageBubble,
                  message.isUser ? styles.userMessage : styles.botMessage,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    message.isUser ? styles.userMessageText : styles.botMessageText,
                  ]}
                >
                  {message.text}
                </Text>
                <Text
                  style={[
                    styles.messageTime,
                    message.isUser ? styles.userMessageTime : styles.botMessageTime,
                  ]}
                >
                  {formatTime(message.timestamp)}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Ask about farming, weather, prices..."
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
              onPress={handleSendMessage}
              disabled={!inputText.trim()}
            >
              <Ionicons
                name="send"
                size={20}
                color={inputText.trim() ? theme.colors.primary : theme.colors.mediumGray}
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.appBg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  title: {
    ...theme.typography.section,
    color: theme.colors.darkText,
  },
  infoButton: {
    padding: theme.spacing.sm,
  },
  content: {
    flex: 1,
  },
  promptsContainer: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  promptsTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.mediumGray,
    marginBottom: theme.spacing.md,
  },
  promptChip: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.accentBg,
    borderRadius: theme.radii.md,
    marginRight: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  promptText: {
    ...theme.typography.body,
    color: theme.colors.primary,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  messageContainer: {
    marginBottom: theme.spacing.lg,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  botMessageContainer: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radii.lg,
  },
  userMessage: {
    backgroundColor: theme.colors.primary,
    borderBottomRightRadius: theme.radii.sm,
  },
  botMessage: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    borderBottomLeftRadius: theme.radii.sm,
  },
  messageText: {
    ...theme.typography.body,
    lineHeight: 22,
    marginBottom: theme.spacing.xs,
  },
  userMessageText: {
    color: theme.colors.white,
  },
  botMessageText: {
    color: theme.colors.darkText,
  },
  messageTime: {
    ...theme.typography.caption,
    fontSize: 11,
  },
  userMessageTime: {
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'right',
  },
  botMessageTime: {
    color: theme.colors.mediumGray,
  },
  inputContainer: {
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.divider,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: theme.colors.lightGray,
    borderRadius: theme.radii.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  textInput: {
    flex: 1,
    ...theme.typography.body,
    color: theme.colors.darkText,
    maxHeight: 100,
    minHeight: 24,
  },
  sendButton: {
    padding: theme.spacing.sm,
    marginLeft: theme.spacing.md,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
});
