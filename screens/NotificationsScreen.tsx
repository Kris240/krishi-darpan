import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { Notification, notificationService } from '../src/services/notificationService';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const wp = (percentage: number) => (percentage * screenWidth) / 100;
const hp = (percentage: number) => (percentage * screenHeight) / 100;

// Helper functions
const getTypeIcon = (type: string) => {
  switch (type) {
    case 'welcome': return 'hand-right-outline';
    case 'alert': return 'warning-outline';
    case 'info': return 'information-circle-outline';
    case 'success': return 'checkmark-circle-outline';
    default: return 'notifications-outline';
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'welcome': return newTheme.colors.primary;
    case 'alert': return newTheme.colors.danger;
    case 'info': return newTheme.colors.info;
    case 'success': return newTheme.colors.success;
    default: return newTheme.colors.textSecondary;
  }
};

const formatTime = (timestamp: Date) => {
  const now = new Date();
  const diffMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
  
  if (diffMinutes < 1) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
  return timestamp.toLocaleDateString();
};

// NotificationItem Component
const NotificationItem = ({ 
  item, 
  index, 
  onMarkAsRead 
}: { 
  item: Notification; 
  index: number;
  onMarkAsRead: (id: string) => void;
}) => {
  const itemAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(itemAnim, {
      toValue: 1,
      duration: 400,
      delay: index * 100,
      useNativeDriver: true,
    }).start();
  }, [itemAnim, index]);

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.98, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    
    if (!item.read) {
      onMarkAsRead(item.id);
    }
  };

  return (
    <Animated.View
      style={[
        styles.notificationItem,
        !item.read && styles.unreadItem,
        {
          opacity: itemAnim,
          transform: [
            {
              translateY: itemAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            },
            { scale: scaleAnim },
          ],
        },
      ]}
    >
      <TouchableOpacity onPress={handlePress} style={styles.notificationContent}>
        <View style={styles.notificationHeader}>
          <View style={[styles.iconContainer, { backgroundColor: getTypeColor(item.type) + '20' }]}>
            <Ionicons name={getTypeIcon(item.type)} size={20} color={getTypeColor(item.type)} />
          </View>
          <View style={styles.notificationBody}>
            <Text style={styles.notificationTitle}>{item.title}</Text>
            <Text style={styles.notificationMessage}>{item.message}</Text>
            <Text style={styles.notificationTime}>{formatTime(item.timestamp)}</Text>
          </View>
          {!item.read && <View style={styles.unreadDot} />}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default function NotificationsScreen({ navigation }: { navigation: any }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Load notifications from service
    setNotifications(notificationService.getNotifications());
    setUnreadCount(notificationService.getUnreadCount());

    // Subscribe to new notifications
    const handleNotificationAdded = () => {
      setNotifications(notificationService.getNotifications());
      setUnreadCount(notificationService.getUnreadCount());
    };

    const handleUnreadCountChanged = (count: number) => {
      setUnreadCount(count);
    };

    notificationService.on('notificationAdded', handleNotificationAdded);
    notificationService.on('unreadCountChanged', handleUnreadCountChanged);

    // Start animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    return () => {
      notificationService.off('notificationAdded', handleNotificationAdded);
      notificationService.off('unreadCountChanged', handleUnreadCountChanged);
    };
  }, [fadeAnim]);

  const markAsRead = (id: string) => {
    notificationService.markAsRead(id);
    setNotifications(notificationService.getNotifications());
    setUnreadCount(notificationService.getUnreadCount());
  };

  const clearAll = () => {
    notificationService.clearAll();
    setNotifications([]);
    setUnreadCount(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back-outline" size={24} color={newTheme.colors.text} />
          </TouchableOpacity>
          <ModernText variant="h3" style={styles.headerTitle}>
            Notifications
          </ModernText>
          {notifications.length > 0 && (
            <TouchableOpacity onPress={clearAll} style={styles.clearButton}>
              <ModernText variant="caption" style={styles.clearText}>
                Clear All
              </ModernText>
            </TouchableOpacity>
          )}
        </View>

        {/* Notifications List */}
        {notifications.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off-outline" size={64} color={newTheme.colors.textMuted} />
            <ModernText variant="h4" style={styles.emptyTitle}>
              No notifications
            </ModernText>
            <ModernText variant="body" color="secondary" style={styles.emptySubtitle}>
              You're all caught up! New notifications will appear here.
            </ModernText>
          </View>
        ) : (
          <FlatList
            data={notifications}
            renderItem={({ item, index }) => (
              <NotificationItem 
                item={item} 
                index={index} 
                onMarkAsRead={markAsRead}
              />
            )}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        )}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    backgroundColor: newTheme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border + '30',
  },
  backButton: {
    padding: wp(2),
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    marginHorizontal: wp(4),
    color: newTheme.colors.text,
    fontWeight: '700',
  },
  clearButton: {
    padding: wp(2),
  },
  clearText: {
    color: newTheme.colors.primary,
    fontWeight: '600',
  },
  listContainer: {
    padding: wp(4),
    paddingBottom: hp(10),
  },
  notificationItem: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: 12,
    marginBottom: wp(3),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  unreadItem: {
    borderLeftWidth: 3,
    borderLeftColor: newTheme.colors.primary,
  },
  notificationContent: {
    padding: wp(4),
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  notificationBody: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: newTheme.colors.text,
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: newTheme.colors.textSecondary,
    lineHeight: 20,
    marginBottom: 8,
  },
  notificationTime: {
    fontSize: 12,
    color: newTheme.colors.textMuted,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: newTheme.colors.primary,
    marginLeft: wp(2),
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(8),
  },
  emptyTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginTop: hp(2),
    marginBottom: hp(1),
  },
  emptySubtitle: {
    textAlign: 'center',
    lineHeight: 22,
  },
});