import { Logger } from './Logger'

const rootLogger = Logger.getInstance()

/** 创建带模块标记的 Logger 实例 */
export function createLogger(module: string): Logger {
  return Logger.createLogger(module)
}

/** 根 Logger 实例 */
export { rootLogger as logger }
export { Logger } from './Logger'
export { LogLevel } from './types'
export type { LogEntry, Transport } from './types'
