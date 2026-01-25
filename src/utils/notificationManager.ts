import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { logger } from './logger';

interface NotificationData {
  title: string;
  body: string;
  data?: any;
  categoryId?: string;
}

interface ScheduledNotification {
  id: string;
  title: string;
  body: string;
  trigger: Notifications.NotificationTriggerInput;
  data?: any;
}

class NotificationManager {
  private static instance: NotificationManager;
  private isInitialized = false;
  private expoPushToken: string | null = null;

  static getInstance(): NotificationManager {
    if (!NotificationManager.instance) {
      NotificationManager.instance = new NotificationManager();
    }
    return NotificationManager.instance;
  }

  async initialize(): Promise<boolean> {
    try {
      if (this.isInitialized) return true;

      // Configure notification handler
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: true,
          shouldShowBanner: true,
          shouldShowList: true,
        }),
      });

      // Register for push notifications
      await this.registerForPushNotifications();

      // Set up notification categories
      await this.setupNotificationCategories();

      this.isInitialized = true;
      logger.info('Notification manager initialized successfully');
      return true;
    } catch (error) {
      logger.error('Failed to initialize notification manager', error as Error);
      return false;
    }
  }

  private async registerForPushNotifications(): Promise<void> {
    if (!Device.isDevice) {
      logger.warn('Must use physical device for Push Notifications');
      return;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      logger.warn('Failed to get push token for push notification!');
      return;
    }

    try {
      const token = await Notifications.getExpoPushTokenAsync({
        projectId: 'your-expo-project-id', // Replace with your actual project ID
      });
      this.expoPushToken = token.data;
      logger.info('Expo push token obtained', { token: this.expoPushToken });
    } catch (error) {
      logger.error('Failed to get push token', error as Error);
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('agriculture-alerts', {
        name: 'Agriculture Alerts',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#1C7C54',
      });

      await Notifications.setNotificationChannelAsync('irrigation-reminders', {
        name: 'Irrigation Reminders',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#4CAF50',
      });

      await Notifications.setNotificationChannelAsync('weather-alerts', {
        name: 'Weather Alerts',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF9800',
      });
    }
  }

  private async setupNotificationCategories(): Promise<void> {
    await Notifications.setNotificationCategoryAsync('irrigation', [
      {
        identifier: 'IRRIGATE_NOW',
        buttonTitle: 'Irrigate Now',
        options: { opensAppToForeground: true },
      },
      {
        identifier: 'REMIND_LATER',
        buttonTitle: 'Remind Later',
        options: { opensAppToForeground: false },
      },
    ]);

    await Notifications.setNotificationCategoryAsync('pest-alert', [
      {
        identifier: 'VIEW_DETAILS',
        buttonTitle: 'View Details',
        options: { opensAppToForeground: true },
      },
      {
        identifier: 'DISMISS',
        buttonTitle: 'Dismiss',
        options: { opensAppToForeground: false },
      },
    ]);

    await Notifications.setNotificationCategoryAsync('weather-alert', [
      {
        identifier: 'VIEW_FORECAST',
        buttonTitle: 'View Forecast',
        options: { opensAppToForeground: true },
      },
      {
        identifier: 'PROTECT_CROPS',
        buttonTitle: 'Protect Crops',
        options: { opensAppToForeground: true },
      },
    ]);
  }

  async sendLocalNotification(notification: NotificationData): Promise<string | null> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: notification.title,
          body: notification.body,
          data: notification.data || {},
          categoryIdentifier: notification.categoryId,
          sound: 'default',
        },
        trigger: null, // Send immediately
      });

      logger.info('Local notification sent', { identifier, title: notification.title });
      return identifier;
    } catch (error) {
      logger.error('Failed to send local notification', error as Error);
      return null;
    }
  }

  async scheduleNotification(notification: ScheduledNotification): Promise<string | null> {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: notification.title,
          body: notification.body,
          data: notification.data || {},
          sound: 'default',
        },
        trigger: notification.trigger,
      });

      logger.info('Notification scheduled', { identifier, title: notification.title });
      return identifier;
    } catch (error) {
      logger.error('Failed to schedule notification', error as Error);
      return null;
    }
  }

  async cancelNotification(identifier: string): Promise<boolean> {
    try {
      await Notifications.cancelScheduledNotificationAsync(identifier);
      logger.info('Notification cancelled', { identifier });
      return true;
    } catch (error) {
      logger.error('Failed to cancel notification', error as Error);
      return false;
    }
  }

  async cancelAllNotifications(): Promise<boolean> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      logger.info('All notifications cancelled');
      return true;
    } catch (error) {
      logger.error('Failed to cancel all notifications', error as Error);
      return false;
    }
  }

  async getAllScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    try {
      return await Notifications.getAllScheduledNotificationsAsync();
    } catch (error) {
      logger.error('Failed to get scheduled notifications', error as Error);
      return [];
    }
  }

  getExpoPushToken(): string | null {
    return this.expoPushToken;
  }

  // Smart notification methods for agriculture
  async sendIrrigationReminder(fieldName: string, optimalTime: string): Promise<string | null> {
    return this.sendLocalNotification({
      title: '💧 Irrigation Reminder',
      body: `Time to irrigate ${fieldName}. Optimal time: ${optimalTime}`,
      categoryId: 'irrigation',
      data: { type: 'irrigation', fieldName, optimalTime },
    });
  }

  async sendPestAlert(pestName: string, riskLevel: string, fieldName: string): Promise<string | null> {
    const emoji = riskLevel === 'High' || riskLevel === 'Critical' ? '🚨' : '⚠️';
    return this.sendLocalNotification({
      title: `${emoji} Pest Alert - ${riskLevel} Risk`,
      body: `${pestName} detected in ${fieldName}. Take preventive action.`,
      categoryId: 'pest-alert',
      data: { type: 'pest', pestName, riskLevel, fieldName },
    });
  }

  async sendWeatherAlert(condition: string, message: string): Promise<string | null> {
    const emoji = condition.includes('storm') ? '⛈️' : condition.includes('rain') ? '🌧️' : '🌤️';
    return this.sendLocalNotification({
      title: `${emoji} Weather Alert`,
      body: message,
      categoryId: 'weather-alert',
      data: { type: 'weather', condition, message },
    });
  }

  async sendTaskReminder(taskTitle: string, dueDate: string): Promise<string | null> {
    return this.sendLocalNotification({
      title: '📋 Task Reminder',
      body: `Don't forget: ${taskTitle} is due ${dueDate}`,
      data: { type: 'task', taskTitle, dueDate },
    });
  }

  async sendMarketAlert(cropType: string, priceChange: number, currentPrice: number): Promise<string | null> {
    const emoji = priceChange > 0 ? '📈' : '📉';
    const direction = priceChange > 0 ? 'increased' : 'decreased';
    return this.sendLocalNotification({
      title: `${emoji} Market Alert - ${cropType}`,
      body: `Price ${direction} by ${Math.abs(priceChange).toFixed(1)}% to $${currentPrice.toFixed(2)}/bushel`,
      data: { type: 'market', cropType, priceChange, currentPrice },
    });
  }

  async scheduleDailyIrrigationCheck(hour: number = 6, minute: number = 0): Promise<string | null> {
    return this.scheduleNotification({
      id: 'daily-irrigation-check',
      title: '🌱 Daily Field Check',
      body: 'Time for your daily irrigation and field monitoring',
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        hour,
        minute,
        repeats: true,
      },
      data: { type: 'daily-check' },
    });
  }

  async scheduleWeeklyReport(dayOfWeek: number = 1, hour: number = 8): Promise<string | null> {
    return this.scheduleNotification({
      id: 'weekly-report',
      title: '📊 Weekly Farm Report',
      body: 'Your weekly farm analytics and insights are ready',
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        weekday: dayOfWeek,
        hour,
        repeats: true,
      },
      data: { type: 'weekly-report' },
    });
  }

  async scheduleSeasonalReminder(title: string, body: string, date: Date): Promise<string | null> {
    return this.scheduleNotification({
      id: `seasonal-${Date.now()}`,
      title,
      body,
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date,
      },
      data: { type: 'seasonal' },
    });
  }

  // Setup response handlers
  setupNotificationResponseHandlers(
    onIrrigateNow: () => void,
    onViewDetails: () => void,
    onViewForecast: () => void,
    onProtectCrops: () => void
  ): void {
    Notifications.addNotificationResponseReceivedListener((response: any) => {
      const { actionIdentifier, notification } = response;
      const { type } = notification.request.content.data;

      logger.info('Notification response received', { actionIdentifier, type });

      switch (actionIdentifier) {
        case 'IRRIGATE_NOW':
          onIrrigateNow();
          break;
        case 'VIEW_DETAILS':
          onViewDetails();
          break;
        case 'VIEW_FORECAST':
          onViewForecast();
          break;
        case 'PROTECT_CROPS':
          onProtectCrops();
          break;
        case 'REMIND_LATER':
          // Reschedule notification for 1 hour later
          this.scheduleNotification({
            id: `reminder-${Date.now()}`,
            title: notification.request.content.title || '',
            body: notification.request.content.body || '',
            trigger: {
              type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
              seconds: 3600, // 1 hour
            },
          });
          break;
        default:
          logger.info('Default notification action');
      }
    });
  }
}

export const notificationManager = NotificationManager.getInstance();