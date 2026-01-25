// Simple EventEmitter implementation for React Native
class SimpleEventEmitter {
  private listeners: { [event: string]: Function[] } = {};

  on(event: string, listener: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(listener);
  }

  off(event: string, listener: Function) {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event].filter(l => l !== listener);
  }

  emit(event: string, ...args: any[]) {
    if (!this.listeners[event]) return;
    this.listeners[event].forEach(listener => listener(...args));
  }
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'welcome' | 'alert' | 'info' | 'success';
  timestamp: Date;
  read: boolean;
}

class NotificationService extends SimpleEventEmitter {
  private notifications: Notification[] = [];
  private unreadCount: number = 0;

  addNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };

    this.notifications.unshift(newNotification);
    this.unreadCount++;
    
    this.emit('notificationAdded', newNotification);
    this.emit('unreadCountChanged', this.unreadCount);
    
    return newNotification;
  }

  markAsRead(id: string) {
    const notification = this.notifications.find(n => n.id === id);
    if (notification && !notification.read) {
      notification.read = true;
      this.unreadCount = Math.max(0, this.unreadCount - 1);
      this.emit('unreadCountChanged', this.unreadCount);
    }
  }

  markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
    this.unreadCount = 0;
    this.emit('unreadCountChanged', this.unreadCount);
  }

  clearAll() {
    this.notifications = [];
    this.unreadCount = 0;
    this.emit('unreadCountChanged', this.unreadCount);
  }

  getNotifications(): Notification[] {
    return [...this.notifications];
  }

  getUnreadCount(): number {
    return this.unreadCount;
  }

  // Auto-notification after login/signup
  scheduleWelcomeNotification(delay: number = 25000) {
    setTimeout(() => {
      this.addNotification({
        title: 'Welcome to Krishi-Darpan! 🌾',
        message: 'Your smart agriculture assistant is ready to help you optimize your farming operations. Explore features like crop recommendations, weather updates, and AI-powered insights.',
        type: 'welcome',
      });
    }, delay);
  }

  // Add sample notifications for demo
  addSampleNotifications() {
    this.addNotification({
      title: 'Weather Alert 🌧️',
      message: 'Rain expected in your area tomorrow. Consider adjusting irrigation schedule.',
      type: 'alert',
    });
    
    this.addNotification({
      title: 'Crop Health Update 📊',
      message: 'Your wheat field is showing excellent NDVI readings. Keep up the good work!',
      type: 'success',
    });
  }
}

export const notificationService = new NotificationService();