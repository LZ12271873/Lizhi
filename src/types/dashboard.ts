/** 大屏全局配置 */
export interface DashboardConfig {
  title: string
  subtitle: string
  refreshInterval: number
  currentTime: string
  theme: 'dark' | 'light'
}

/** 大屏数据快照 */
export interface DashboardSnapshot {
  totalSales: number
  totalOrders: number
  onlineUsers: number
  conversionRate: number
  salesTrend: number
  ordersTrend: number
  usersTrend: number
  conversionTrend: number
}
