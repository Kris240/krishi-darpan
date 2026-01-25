import { Ionicons } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const MEMBER_COUNT = 6;

import AsyncStorage from '@react-native-async-storage/async-storage';
import io from 'socket.io-client';


import { API_HOST, DIRECT_STORE_PORT } from '@env';
const SOCKET_SERVER_URL = `http://${API_HOST}:${DIRECT_STORE_PORT}`;
const USER_ID_KEY = 'farmersMutualUserId';
const COMMUNITY_ID = 'farmers_mutual';

export default function FarmersMutualCommunityScreen({ navigation }: any) {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [userId, setUserId] = useState<string>('');
  const scrollViewRef = useRef<ScrollView>(null);
  const socketRef = useRef<any>(null);

  React.useEffect(() => {
    const getOrCreateUserId = async () => {
      let id = await AsyncStorage.getItem(USER_ID_KEY);
      if (!id) {
        id = 'user-' + Math.random().toString(36).substr(2, 9);
        await AsyncStorage.setItem(USER_ID_KEY, id);
      }
      setUserId(id);
    };
    getOrCreateUserId();
  }, []);

  React.useEffect(() => {
    if (!userId) return;
    socketRef.current = io(SOCKET_SERVER_URL);
    socketRef.current.emit('joinCommunity', COMMUNITY_ID);
    socketRef.current.on('posts', (posts: any[]) => {
      setMessages(posts);
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    });
    socketRef.current.on('newPost', (post: any) => {
      setMessages(prev => [...prev, post]);
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    });
    socketRef.current.emit('getPosts', COMMUNITY_ID);
    return () => {
      socketRef.current.disconnect();
    };
  }, [userId]);

  const sendTextMessage = () => {
    if (newMessage.trim() && userId) {
      socketRef.current.emit('createPost', {
        communityId: COMMUNITY_ID,
        text: newMessage.trim(),
        senderId: userId,
        userName: 'You',
      });
      setNewMessage('');
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  const renderMessage = (item: any) => {
    const isMine = item.senderId === userId;
    return (
      <View style={[styles.messageContainer, isMine ? styles.currentUserMessage : styles.otherUserMessage]}>
        {!isMine && (
          <View style={styles.messageHeader}>
            <View style={styles.userAvatar}>
              <Text style={styles.avatarText}>{item.userName ? item.userName.charAt(0) : '?'}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{item.userName || 'User'}</Text>
              {item.location && <Text style={styles.userLocation}>{item.location}</Text>}
            </View>
          </View>
        )}
        <View style={[styles.messageBubble, isMine ? styles.currentUserBubble : styles.otherUserBubble]}>
          <Text style={[styles.messageText, isMine ? styles.currentUserText : styles.otherUserText]}>
            {item.text}
          </Text>
          <Text style={styles.messageTimestamp}>{item.timestamp || ''}</Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack?.()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Farmers Mutual Community</Text>
          <Text style={styles.headerSubtitle}>{MEMBER_COUNT} members • open community</Text>
        </View>
        <TouchableOpacity style={styles.headerAction}>
          <Ionicons name="information-circle-outline" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((message) => (
          <React.Fragment key={message.id || Math.random().toString()}>
            {renderMessage(message)}
          </React.Fragment>
        ))}
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.textInput}
            value={newMessage}
            onChangeText={setNewMessage}
            placeholder="Type a message..."
            placeholderTextColor="#999"
            multiline
            maxLength={500}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendTextMessage}>
            <Ionicons name="send" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
  },
  backButton: {
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  headerAction: {
    marginLeft: 12,
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  messageContainer: {
    marginBottom: 20,
  },
  currentUserMessage: {
    alignItems: 'flex-end',
  },
  otherUserMessage: {
    alignItems: 'flex-start',
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4ECDC4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  userLocation: {
    fontSize: 12,
    color: '#666',
  },
  messageBubble: {
    maxWidth: '75%',
    borderRadius: 16,
    padding: 12,
  },
  currentUserBubble: {
    backgroundColor: '#4ECDC4',
  },
  otherUserBubble: {
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  currentUserText: {
    color: '#FFF',
  },
  otherUserText: {
    color: '#333',
  },
  messageTimestamp: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  inputContainer: {
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E7',
    paddingHorizontal: 16,
    paddingVertical: 8,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E5E7',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    maxHeight: 100,
    marginRight: 8,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#4ECDC4',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
