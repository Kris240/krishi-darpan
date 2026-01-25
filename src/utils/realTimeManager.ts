import { aiAnalytics } from './aiAnalytics';
import { logger } from './logger';
import { notificationManager } from './notificationManager';
import { offlineManager } from './offlineManager';
import { voiceCommandManager } from './voiceCommandManager';

interface RealTimeData {
  timestamp: number;
  fieldId: string;
  metrics: {
    soilMoisture: number;
    temperature: number;
    humidity: number;
    ndvi: number;
    lightIntensity: number;
    ph: number;
  };
  alerts?: {
    type: 'irrigation' | 'pest' | 'weather' | 'equipment';
    severity: 'low' | 'medium' | 'high' | 'critical';
    message: string;
  }[];
}

interface SystemHealth {
  connectivity: 'online' | 'offline' | 'limited';
  lastSync: number;
  pendingSync: number;
  sensorStatus: {
    [fieldId: string]: {
      moisture: 'active' | 'inactive' | 'error';
      temperature: 'active' | 'inactive' | 'error';
      camera: 'active' | 'inactive' | 'error';
    };
  };
  aiProcessingStatus: 'active' | 'degraded' | 'offline';
}

class RealTimeManager {
  private static instance: RealTimeManager;
  private updateInterval: any = null;
  private healthCheckInterval: any = null;
  private systemHealth: SystemHealth = {
    connectivity: 'online',
    lastSync: Date.now(),
    pendingSync: 0,
    sensorStatus: {},
    aiProcessingStatus: 'active',
  };
  private isInitialized = false;
  private subscribers: Array<(data: RealTimeData) => void> = [];
  private healthSubscribers: Array<(health: SystemHealth) => void> = [];

  static getInstance(): RealTimeManager {
    if (!RealTimeManager.instance) {
      RealTimeManager.instance = new RealTimeManager();
    }
    return RealTimeManager.instance;
  }

  async initialize(): Promise<boolean> {
    try {
      if (this.isInitialized) return true;

      logger.info('Initializing real-time manager');

      // Initialize all subsystems
      await Promise.all([
        notificationManager.initialize(),
        offlineManager.initialize(),
      ]);

      // Start data collection and health monitoring
      this.startRealTimeUpdates();
      this.startHealthMonitoring();
      this.setupEmergencyProtocols();

      this.isInitialized = true;
      logger.info('Real-time manager initialized successfully');
      return true;
    } catch (error) {
      logger.error('Failed to initialize real-time manager', error as Error);
      return false;
    }
  }

  private startRealTimeUpdates(): void {
    // Simulate real-time sensor data updates every 30 seconds
    this.updateInterval = setInterval(async () => {
      try {
        const mockData = await this.generateMockSensorData();
        await this.processRealTimeData(mockData);
        
        // Notify subscribers
        this.subscribers.forEach(subscriber => {
          try {
            subscriber(mockData);
          } catch (error) {
            logger.error('Error in real-time data subscriber', error as Error);
          }
        });
      } catch (error) {
        logger.error('Error in real-time data update', error as Error);
      }
    }, 30000); // Every 30 seconds

    logger.info('Real-time data updates started');
  }

  private startHealthMonitoring(): void {
    // Check system health every 2 minutes
    this.healthCheckInterval = setInterval(async () => {
      try {
        await this.checkSystemHealth();
        
        // Notify health subscribers
        this.healthSubscribers.forEach(subscriber => {
          try {
            subscriber(this.systemHealth);
          } catch (error) {
            logger.error('Error in health subscriber', error as Error);
          }
        });
      } catch (error) {
        logger.error('Error in health monitoring', error as Error);
      }
    }, 120000); // Every 2 minutes

    logger.info('System health monitoring started');
  }

  private async generateMockSensorData(): Promise<RealTimeData> {
    const fieldIds = ['field-1', 'field-2'];
    const selectedField = fieldIds[Math.floor(Math.random() * fieldIds.length)];
    
    // Simulate realistic sensor variations
    const baseValues = {
      soilMoisture: 65,
      temperature: 24,
      humidity: 60,
      ndvi: 0.75,
      lightIntensity: 800,
      ph: 6.8,
    };

    const data: RealTimeData = {
      timestamp: Date.now(),
      fieldId: selectedField,
      metrics: {
        soilMoisture: Math.max(0, Math.min(100, baseValues.soilMoisture + (Math.random() - 0.5) * 10)),
        temperature: baseValues.temperature + (Math.random() - 0.5) * 6,
        humidity: Math.max(0, Math.min(100, baseValues.humidity + (Math.random() - 0.5) * 20)),
        ndvi: Math.max(0, Math.min(1, baseValues.ndvi + (Math.random() - 0.5) * 0.2)),
        lightIntensity: Math.max(0, baseValues.lightIntensity + (Math.random() - 0.5) * 400),
        ph: Math.max(5, Math.min(8, baseValues.ph + (Math.random() - 0.5) * 1)),
      },
    };

    // Generate alerts based on thresholds
    const alerts = [];
    if (data.metrics.soilMoisture < 40) {
      alerts.push({
        type: 'irrigation' as const,
        severity: data.metrics.soilMoisture < 25 ? 'critical' as const : 'high' as const,
        message: `Low soil moisture detected in ${selectedField}: ${data.metrics.soilMoisture.toFixed(1)}%`,
      });
    }

    if (data.metrics.temperature > 30) {
      alerts.push({
        type: 'weather' as const,
        severity: data.metrics.temperature > 35 ? 'high' as const : 'medium' as const,
        message: `High temperature alert: ${data.metrics.temperature.toFixed(1)}°C`,
      });
    }

    if (data.metrics.ndvi < 0.5) {
      alerts.push({
        type: 'pest' as const,
        severity: 'medium' as const,
        message: `Low vegetation health detected: NDVI ${data.metrics.ndvi.toFixed(2)}`,
      });
    }

    if (alerts.length > 0) {
      data.alerts = alerts;
    }

    return data;
  }

  private async processRealTimeData(data: RealTimeData): Promise<void> {
    try {
      // Store data offline for sync
      await offlineManager.storeFieldData(data.fieldId, {
        timestamp: data.timestamp,
        metrics: data.metrics,
      });

      // Process alerts
      if (data.alerts && data.alerts.length > 0) {
        await this.handleAlerts(data.alerts, data.fieldId);
      }

      // Update system metrics
      this.updateSystemMetrics(data);

      logger.info('Real-time data processed', { 
        fieldId: data.fieldId, 
        alertCount: data.alerts?.length || 0 
      });
    } catch (error) {
      logger.error('Error processing real-time data', error as Error);
    }
  }

  private async handleAlerts(alerts: RealTimeData['alerts'], fieldId: string): Promise<void> {
    if (!alerts) return;

    for (const alert of alerts) {
      try {
        // Send appropriate notifications
        switch (alert.type) {
          case 'irrigation':
            await notificationManager.sendIrrigationReminder(fieldId, 'Now');
            await voiceCommandManager.handleSmartNotification('irrigation', {
              fieldName: fieldId,
              optimalTime: 'Now',
            });
            break;

          case 'weather':
            await notificationManager.sendWeatherAlert('temperature', alert.message);
            await voiceCommandManager.handleSmartNotification('weather', {
              message: alert.message,
            });
            break;

          case 'pest':
            await notificationManager.sendPestAlert('Low vegetation health', alert.severity, fieldId);
            await voiceCommandManager.handleSmartNotification('pest', {
              pestName: 'Vegetation stress',
              riskLevel: alert.severity,
              fieldName: fieldId,
            });
            break;
        }

        // Log alert for analytics
        logger.info('Alert processed', {
          type: alert.type,
          severity: alert.severity,
          fieldId,
          message: alert.message,
        });
      } catch (error) {
        logger.error('Error handling alert', error as Error);
      }
    }
  }

  private updateSystemMetrics(data: RealTimeData): void {
    // Update sensor status
    if (!this.systemHealth.sensorStatus[data.fieldId]) {
      this.systemHealth.sensorStatus[data.fieldId] = {
        moisture: 'active',
        temperature: 'active',
        camera: 'active',
      };
    }

    // Simulate occasional sensor issues
    if (Math.random() < 0.05) { // 5% chance
      const sensors = Object.keys(this.systemHealth.sensorStatus[data.fieldId]);
      const randomSensor = sensors[Math.floor(Math.random() * sensors.length)] as keyof typeof this.systemHealth.sensorStatus[string];
      this.systemHealth.sensorStatus[data.fieldId][randomSensor] = 'error';
    }

    this.systemHealth.lastSync = Date.now();
  }

  private async checkSystemHealth(): Promise<void> {
    try {
      // Check connectivity
      const isOnline = await this.checkConnectivity();
      this.systemHealth.connectivity = isOnline ? 'online' : 'offline';

      // Check pending sync operations
      this.systemHealth.pendingSync = await offlineManager.getPendingSyncCount();

      // Check AI processing status
      this.systemHealth.aiProcessingStatus = await this.checkAIStatus();

      // Auto-recover from errors
      await this.attemptAutoRecovery();

      logger.info('System health checked', this.systemHealth);
    } catch (error) {
      logger.error('Error checking system health', error as Error);
      this.systemHealth.connectivity = 'offline';
      this.systemHealth.aiProcessingStatus = 'offline';
    }
  }

  private async checkConnectivity(): Promise<boolean> {
    try {
      // Simulate network check
      return Math.random() > 0.1; // 90% uptime
    } catch {
      return false;
    }
  }

  private async checkAIStatus(): Promise<'active' | 'degraded' | 'offline'> {
    try {
      // Quick AI health check
      const testData = [{
        id: '1',
        ndvi: 0.75,
        soilMoisture: 65,
        temperature: 24,
        humidity: 60,
        timestamp: Date.now(),
      }];
      
      await aiAnalytics.generateCropPrediction(testData, []);
      return 'active';
    } catch {
      return 'offline';
    }
  }

  private async attemptAutoRecovery(): Promise<void> {
    // Auto-sync when connectivity is restored
    if (this.systemHealth.connectivity === 'online' && this.systemHealth.pendingSync > 0) {
      try {
        await offlineManager.syncPendingData();
        logger.info('Auto-sync completed');
      } catch (error) {
        logger.error('Auto-sync failed', error as Error);
      }
    }

    // Reset sensor errors (simulate repair)
    Object.keys(this.systemHealth.sensorStatus).forEach(fieldId => {
      Object.keys(this.systemHealth.sensorStatus[fieldId]).forEach(sensor => {
        if (this.systemHealth.sensorStatus[fieldId][sensor as keyof typeof this.systemHealth.sensorStatus[string]] === 'error') {
          if (Math.random() > 0.7) { // 30% auto-recovery chance
            (this.systemHealth.sensorStatus[fieldId] as any)[sensor] = 'active';
            logger.info('Sensor auto-recovered', { fieldId, sensor });
          }
        }
      });
    });
  }

  private setupEmergencyProtocols(): void {
    // Critical temperature threshold
    this.subscribeToRealTimeData((data) => {
      if (data.metrics.temperature > 40) {
        this.handleEmergency('critical_temperature', {
          temperature: data.metrics.temperature,
          fieldId: data.fieldId,
        });
      }
    });

    // Critical moisture threshold
    this.subscribeToRealTimeData((data) => {
      if (data.metrics.soilMoisture < 15) {
        this.handleEmergency('critical_drought', {
          moisture: data.metrics.soilMoisture,
          fieldId: data.fieldId,
        });
      }
    });

    logger.info('Emergency protocols activated');
  }

  private async handleEmergency(type: string, data: any): Promise<void> {
    try {
      logger.error('EMERGENCY DETECTED', { type, data });

      // Immediate notifications
      await notificationManager.sendLocalNotification({
        title: '🚨 CRITICAL ALERT',
        body: `Emergency in ${data.fieldId}: ${type.replace('_', ' ')}`,
        data: { emergency: true, type, ...data },
      });

      // Voice alert
      await voiceCommandManager.handleEmergencyScenario(
        type.includes('temperature') ? 'drought' : 
        type.includes('drought') ? 'drought' : 'equipment_failure'
      );

      // Store emergency log
      await offlineManager.storeFieldData(`emergency-${Date.now()}`, {
        timestamp: Date.now(),
        type,
        data,
        severity: 'critical',
      });

    } catch (error) {
      logger.error('Error handling emergency', error as Error);
    }
  }

  // Public API methods
  subscribeToRealTimeData(callback: (data: RealTimeData) => void): () => void {
    this.subscribers.push(callback);
    return () => {
      const index = this.subscribers.indexOf(callback);
      if (index > -1) {
        this.subscribers.splice(index, 1);
      }
    };
  }

  subscribeToSystemHealth(callback: (health: SystemHealth) => void): () => void {
    this.healthSubscribers.push(callback);
    return () => {
      const index = this.healthSubscribers.indexOf(callback);
      if (index > -1) {
        this.healthSubscribers.splice(index, 1);
      }
    };
  }

  getSystemHealth(): SystemHealth {
    return { ...this.systemHealth };
  }

  async forceSync(): Promise<boolean> {
    try {
      await offlineManager.syncPendingData();
      this.systemHealth.pendingSync = 0;
      this.systemHealth.lastSync = Date.now();
      return true;
    } catch (error) {
      logger.error('Force sync failed', error as Error);
      return false;
    }
  }

  async runDiagnostics(): Promise<{
    connectivity: boolean;
    sensors: { [key: string]: boolean };
    ai: boolean;
    storage: boolean;
    notifications: boolean;
  }> {
    const diagnostics = {
      connectivity: await this.checkConnectivity(),
      sensors: {} as { [key: string]: boolean },
      ai: (await this.checkAIStatus()) === 'active',
      storage: true, // Always available offline
      notifications: true, // Assume available
    };

    // Check each field's sensors
    Object.keys(this.systemHealth.sensorStatus).forEach(fieldId => {
      const fieldSensors = this.systemHealth.sensorStatus[fieldId];
      diagnostics.sensors[fieldId] = 
        fieldSensors.moisture === 'active' &&
        fieldSensors.temperature === 'active' &&
        fieldSensors.camera === 'active';
    });

    logger.info('Diagnostics completed', diagnostics);
    return diagnostics;
  }

  async simulateFieldConditions(fieldId: string, conditions: Partial<RealTimeData['metrics']>): Promise<void> {
    const mockData: RealTimeData = {
      timestamp: Date.now(),
      fieldId,
      metrics: {
        soilMoisture: 65,
        temperature: 24,
        humidity: 60,
        ndvi: 0.75,
        lightIntensity: 800,
        ph: 6.8,
        ...conditions,
      },
    };

    await this.processRealTimeData(mockData);
    logger.info('Field conditions simulated', { fieldId, conditions });
  }

  shutdown(): void {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }

    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval);
      this.healthCheckInterval = null;
    }

    this.subscribers.length = 0;
    this.healthSubscribers.length = 0;
    this.isInitialized = false;

    logger.info('Real-time manager shutdown');
  }
}

export const realTimeManager = RealTimeManager.getInstance();
export type { RealTimeData, SystemHealth };
