import type { DataSource } from './DataSource'
import { MockDataSource } from './MockDataSource'
import { createLogger } from '@/core/logger'

const log = createLogger('DataAdapter')

/**
 * 数据源工厂 — 一行切换 Mock / API
 *
 * 开发阶段：VITE_DATA_SOURCE=mock（默认）
 * 联调阶段：VITE_DATA_SOURCE=api
 */
export function createDataSource(): DataSource {
  const mode = (import.meta as Record<string, unknown>).env
    ? (import.meta as Record<string, { VITE_DATA_SOURCE?: string }>).env.VITE_DATA_SOURCE
    : undefined

  if (mode === 'api') {
    log.warn('ApiDataSource 尚未实现，回退到 MockDataSource')
    // 后期替换为：return new ApiDataSource()
  }

  log.info(`数据源模式：${mode ?? 'mock'}`)
  return new MockDataSource()
}

/** 全局数据源单例 */
export const dataSource = createDataSource()
