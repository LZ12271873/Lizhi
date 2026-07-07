export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

export interface LogEntry {
  level: LogLevel
  message: string
  timestamp: number
  module?: string
  meta?: Record<string, unknown>
}

export interface Transport {
  log(entry: LogEntry): void
}
