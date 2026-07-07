import { LogLevel, type LogEntry, type Transport } from './types'

const LEVEL_LABELS: Record<LogLevel, string> = {
  [LogLevel.DEBUG]: 'DEBUG',
  [LogLevel.INFO]: 'INFO ',
  [LogLevel.WARN]: 'WARN ',
  [LogLevel.ERROR]: 'ERROR',
}

const LEVEL_COLORS: Record<LogLevel, string> = {
  [LogLevel.DEBUG]: '#888',
  [LogLevel.INFO]: '#4facfe',
  [LogLevel.WARN]: '#f6d365',
  [LogLevel.ERROR]: '#f5576c',
}

class ConsoleTransport implements Transport {
  log(entry: LogEntry): void {
    const label = LEVEL_LABELS[entry.level]
    const color = LEVEL_COLORS[entry.level]
    const moduleTag = entry.module ? `[${entry.module}]` : ''
    const time = new Date(entry.timestamp).toLocaleTimeString('zh-CN')

    const prefix = `%c${label}%c ${time} ${moduleTag}`
    const style = `color:${color};font-weight:bold`
    const reset = 'color:inherit;font-weight:normal'

    if (entry.meta && Object.keys(entry.meta).length > 0) {
      console.log(prefix, style, reset, entry.message, entry.meta)
    } else {
      console.log(prefix, style, reset, entry.message)
    }

    if (entry.level === LogLevel.ERROR) {
      console.trace('Stack trace:')
    }
  }
}

export class Logger {
  private static instance: Logger
  private transports: Transport[] = []
  private module: string
  private minLevel: LogLevel

  private constructor(module = '', minLevel?: LogLevel) {
    this.module = module
    // 开发环境输出所有级别，生产环境仅 ERROR
    this.minLevel = minLevel ?? (import.meta.env.DEV ? LogLevel.DEBUG : LogLevel.ERROR)
    this.transports.push(new ConsoleTransport())
  }

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger()
    }
    return Logger.instance
  }

  static createLogger(module: string): Logger {
    return new Logger(module) // 每个模块独立的 minLevel
  }

  private log(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
    if (level < this.minLevel) return

    const entry: LogEntry = {
      level,
      message,
      timestamp: Date.now(),
      module: this.module || undefined,
      meta,
    }

    for (const transport of this.transports) {
      transport.log(entry)
    }
  }

  debug(message: string, meta?: Record<string, unknown>): void {
    this.log(LogLevel.DEBUG, message, meta)
  }

  info(message: string, meta?: Record<string, unknown>): void {
    this.log(LogLevel.INFO, message, meta)
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    this.log(LogLevel.WARN, message, meta)
  }

  error(message: string, meta?: Record<string, unknown>): void {
    this.log(LogLevel.ERROR, message, meta)
  }

  addTransport(transport: Transport): void {
    this.transports.push(transport)
  }
}
