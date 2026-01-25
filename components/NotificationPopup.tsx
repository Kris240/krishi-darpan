import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    TouchableOpacity,
    View,
} from 'react-native';
import { PanGestureHandler } from 'react-native-gesture-handler';
import newTheme from '../constants/newTheme';
import { Notification } from '../src/services/notificationService';
import { ModernText } from './modern/ModernComponents';

const { width: screenWidth } = Dimensions.get('window');

interface NotificationPopupProps {
  notification: Notification | null;
  visible: boolean;
  onDismiss: () => void;
  onPress?: () => void;
}

export const NotificationPopup: React.FC<NotificationPopupProps> = ({
  notification,
  visible,
  onDismiss,
  onPress,
}) => {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    if (visible && notification) {
      // Show animation
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto dismiss after 5 seconds
      const timer = setTimeout(() => {
        hideNotification();
      }, 5000);

      return () => clearTimeout(timer);
    } else {
      hideNotification();
    }
  }, [visible, notification]);

  const hideNotification = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -100,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.9,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onDismiss();
    });
  };

  const handlePanGesture = (event: any) => {
    try {
      if (event.nativeEvent && event.nativeEvent.state === 5) { // 5 is END state
        if (event.nativeEvent.velocityY < -500 || event.nativeEvent.translationY < -50) {
          hideNotification();
        }
      }
    } catch (error) {
      console.log('Error in pan gesture:', error);
    }
  };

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

  if (!notification) return null;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: 50,
        left: 16,
        right: 16,
        zIndex: 1000,
        opacity,
        transform: [{ translateY }, { scale }],
      }}
    >
      {/* Wrap in a View for gesture handling safety */}
      <View style={{ flex: 1 }}>
        <PanGestureHandler onHandlerStateChange={handlePanGesture}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              try {
                onPress?.();
                hideNotification();
              } catch (error) {
                console.log('Error handling notification press:', error);
                hideNotification();
              }
            }}
            style={{
            backgroundColor: newTheme.colors.surface,
            borderRadius: 12,
            padding: 16,
            flexDirection: 'row',
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
            borderLeftWidth: 4,
            borderLeftColor: getTypeColor(notification.type),
          }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: getTypeColor(notification.type) + '20',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 12,
            }}
          >
            <Ionicons
              name={getTypeIcon(notification.type)}
              size={20}
              color={getTypeColor(notification.type)}
            />
          </View>
          
          <View style={{ flex: 1 }}>
            <ModernText
              variant="body"
              style={{
                fontWeight: '700',
                color: newTheme.colors.text,
                marginBottom: 2,
              }}
            >
              {notification.title}
            </ModernText>
            <ModernText
              variant="caption"
              style={{
                color: newTheme.colors.textSecondary,
                lineHeight: 16,
              }}
              numberOfLines={2}
            >
              {notification.message}
            </ModernText>
          </View>

          <TouchableOpacity
            onPress={hideNotification}
            style={{
              padding: 4,
              marginLeft: 8,
            }}
          >
            <Ionicons name="close" size={18} color={newTheme.colors.textMuted} />
          </TouchableOpacity>
        </TouchableOpacity>
      </PanGestureHandler>
      </View>
    </Animated.View>
  );
};