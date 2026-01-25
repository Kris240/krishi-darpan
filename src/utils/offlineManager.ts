import AsyncStorage from '@react-native-async-storage/async-storage';
import { logger } from './logger';

interface OfflineData {
  id: string;
  type: 'weather' | 'field' | 'task' | 'advisory';
  data: any;
  timestamp: number;
  synced: boolean;
}

interface SyncQueueItem {
  id: string;
  action: 'create' | 'update' | 'delete';
  type: string;
  data: any;
  timestamp: number;
  retryCount: number;
}

class OfflineManager {
  private static instance: OfflineManager;
  private syncQueue: SyncQueueItem[] = [];
  private isOnline: boolean = true;
  private syncInProgress: boolean = false;
  private isInitialized: boolean = false;

  static getInstance(): OfflineManager {
    if (!OfflineManager.instance) {
      OfflineManager.instance = new OfflineManager();
    }
    return OfflineManager.instance;
  }

  constructor() {
    this.loadSyncQueue();
  }

  async initialize(): Promise<boolean> {
    try {
      if (this.isInitialized) return true;
      
      await this.loadSyncQueue();
      this.isInitialized = true;
      logger.info('Offline manager initialized');
      return true;
    } catch (error) {
      logger.error('Failed to initialize offline manager', error as Error);
      return false;
    }
  }

  setOnlineStatus(isOnline: boolean) {
    const wasOffline = !this.isOnline;
    this.isOnline = isOnline;
    
    if (isOnline && wasOffline) {
      logger.info('Coming back online, starting sync...');
      this.syncOfflineData();
    }
  }

  async storeOfflineData(type: 'weather' | 'field' | 'task' | 'advisory', data: any): Promise<void> {
    try {
      const offlineData: OfflineData = {
        id: Date.now().toString(),
        type,
        data,
        timestamp: Date.now(),
        synced: this.isOnline,
      };

      const existingData = await this.getOfflineData(type);
      const updatedData = [...existingData, offlineData];
      
      await AsyncStorage.setItem(`offline_${type}`, JSON.stringify(updatedData));
      
      if (!this.isOnline) {
        logger.info('Data stored offline', { type, id: offlineData.id });
      }
    } catch (error) {
      logger.error('Failed to store offline data', error as Error);
    }
  }

  async getOfflineData(type: 'weather' | 'field' | 'task' | 'advisory'): Promise<OfflineData[]> {
    try {
      const data = await AsyncStorage.getItem(`offline_${type}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      logger.error('Failed to get offline data', error as Error);
      return [];
    }
  }

  async addToSyncQueue(item: Omit<SyncQueueItem, 'id' | 'timestamp' | 'retryCount'>): Promise<void> {
    const queueItem: SyncQueueItem = {
      ...item,
      id: Date.now().toString(),
      timestamp: Date.now(),
      retryCount: 0,
    };

    this.syncQueue.push(queueItem);
    await this.saveSyncQueue();

    if (this.isOnline && !this.syncInProgress) {
      this.syncOfflineData();
    }
  }

  async syncOfflineData(): Promise<void> {
    if (this.syncInProgress || !this.isOnline || this.syncQueue.length === 0) {
      return;
    }

    this.syncInProgress = true;
    logger.info('Starting offline data sync', { queueLength: this.syncQueue.length });

    const successfulSyncs: string[] = [];
    
    for (const item of this.syncQueue) {
      try {
        // Simulate API call
        await this.syncItem(item);
        successfulSyncs.push(item.id);
        logger.info('Successfully synced item', { id: item.id, type: item.type });
      } catch (error) {
        item.retryCount++;
        if (item.retryCount >= 3) {
          logger.error('Failed to sync item after 3 retries', error as Error);
          successfulSyncs.push(item.id); // Remove from queue after max retries
        } else {
          logger.warn('Sync failed, will retry', { id: item.id, retryCount: item.retryCount });
        }
      }
    }

    // Remove successfully synced items
    this.syncQueue = this.syncQueue.filter(item => !successfulSyncs.includes(item.id));
    await this.saveSyncQueue();

    this.syncInProgress = false;
    logger.info('Sync completed', { remainingItems: this.syncQueue.length });
  }

  private async syncItem(item: SyncQueueItem): Promise<void> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In a real app, this would make actual API calls
    switch (item.action) {
      case 'create':
        logger.info('Syncing create action', { type: item.type });
        break;
      case 'update':
        logger.info('Syncing update action', { type: item.type });
        break;
      case 'delete':
        logger.info('Syncing delete action', { type: item.type });
        break;
    }
  }

  private async loadSyncQueue(): Promise<void> {
    try {
      const data = await AsyncStorage.getItem('sync_queue');
      this.syncQueue = data ? JSON.parse(data) : [];
    } catch (error) {
      logger.error('Failed to load sync queue', error as Error);
      this.syncQueue = [];
    }
  }

  private async saveSyncQueue(): Promise<void> {
    try {
      await AsyncStorage.setItem('sync_queue', JSON.stringify(this.syncQueue));
    } catch (error) {
      logger.error('Failed to save sync queue', error as Error);
    }
  }

  async clearOfflineData(): Promise<void> {
    try {
      const keys = ['offline_weather', 'offline_field', 'offline_task', 'offline_advisory', 'sync_queue'];
      await AsyncStorage.multiRemove(keys);
      this.syncQueue = [];
      logger.info('Offline data cleared');
    } catch (error) {
      logger.error('Failed to clear offline data', error as Error);
    }
  }

  getQueueStatus(): { pending: number; failed: number } {
    const failed = this.syncQueue.filter(item => item.retryCount >= 3).length;
    return {
      pending: this.syncQueue.length - failed,
      failed,
    };
  }

  async storeFieldData(fieldId: string, data: any): Promise<void> {
    return this.storeOfflineData('field', { fieldId, ...data });
  }

  async getPendingSyncCount(): Promise<number> {
    return this.syncQueue.length;
  }

  async syncPendingData(): Promise<void> {
    return this.syncOfflineData();
  }
}

export const offlineManager = OfflineManager.getInstance();