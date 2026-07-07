/** 数据查询参数 */
export interface QueryParams {
  startTime?: string
  endTime?: string
  region?: string
  limit?: number
}

/** 销售额数据 */
export interface SalesData {
  date: string
  amount: number
  category: string
  growth: number
}

/** 地图数据 */
export interface MapData {
  name: string
  value: number
  rank: number
  trend: 'up' | 'down' | 'stable'
}

/** 实时数据 */
export interface RealtimeData {
  timestamp: number
  onlineUsers: number
  orderCount: number
  revenue: number
}

/** API 统一响应格式 */
export interface ApiResponse<T> {
  code: number
  data: T
  message: string
  timestamp: number
}

/** 交易流水数据（底部滚动） */
export interface TransactionRecord {
  id: string
  time: string
  user: string
  amount: number
  location: string
}
