import type { EChartsOption } from 'echarts'

/** 图表基础 Props */
export interface BaseChartProps {
  width?: string
  height?: string
  loading?: boolean
  error?: string | null
  theme?: 'dark' | 'light'
}

/** 图表配置生成器 */
export type ChartOptionBuilder<T> = (data: T) => EChartsOption
