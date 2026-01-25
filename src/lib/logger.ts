/**
 * Centralized logging utility for Agri app
 * Provides structured logging with different levels and event tracking
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: number;
  context?: Record<string, any>;
  error?: Error;
}

class Logger {
  private logLevel: LogLevel = __DEV__ ? LogLevel.DEBUG : LogLevel.INFO;
  private logs: LogEntry[] = [];
  private maxLogs = 1000;

  setLogLevel(level: LogLevel) {
    this.logLevel = level;
  }

  private shouldLog(level: LogLevel): boolean {
    return level >= this.logLevel;
  }

  private addLog(entry: LogEntry) {
    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    // Console output for development
    if (__DEV__) {
      const timestamp = new Date(entry.timestamp).toISOString();
      const levelName = LogLevel[entry.level];
      const prefix = `[${timestamp}] [${levelName}]`;
      
      switch (entry.level) {
        case LogLevel.DEBUG:
          console.debug(prefix, entry.message, entry.context);
          break;
        case LogLevel.INFO:
          console.info(prefix, entry.message, entry.context);
          break;
        case LogLevel.WARN:
          console.warn(prefix, entry.message, entry.context);
          break;
        case LogLevel.ERROR:
          console.error(prefix, entry.message, entry.context, entry.error);
          break;
      }
    }
  }

  debug(message: string, context?: Record<string, any>) {
    if (!this.shouldLog(LogLevel.DEBUG)) return;
    
    this.addLog({
      level: LogLevel.DEBUG,
      message,
      timestamp: Date.now(),
      context,
    });
  }

  info(message: string, context?: Record<string, any>) {
    if (!this.shouldLog(LogLevel.INFO)) return;
    
    this.addLog({
      level: LogLevel.INFO,
      message,
      timestamp: Date.now(),
      context,
    });
  }

  warn(message: string, context?: Record<string, any>) {
    if (!this.shouldLog(LogLevel.WARN)) return;
    
    this.addLog({
      level: LogLevel.WARN,
      message,
      timestamp: Date.now(),
      context,
    });
  }

  error(message: string, error?: Error, context?: Record<string, any>) {
    if (!this.shouldLog(LogLevel.ERROR)) return;
    
    this.addLog({
      level: LogLevel.ERROR,
      message,
      timestamp: Date.now(),
      context,
      error,
    });
  }

  // Event tracking for analytics
  event(eventName: string, properties?: Record<string, any>) {
    this.info(`Event: ${eventName}`, properties);
    
    // TODO: Send to analytics service in production
    // analytics.track(eventName, properties);
  }

  // Get recent logs for debugging
  getRecentLogs(count = 50): LogEntry[] {
    return this.logs.slice(-count);
  }

  // Clear logs
  clearLogs() {
    this.logs = [];
  }

  // Export logs as JSON (for debugging/support)
  exportLogs(): string {
    return JSON.stringify(this.logs, null, 2);
  }
}

// Singleton instance
export const log = new Logger();

// Convenience exports
export default log;