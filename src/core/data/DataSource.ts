import type { QueryParams, SalesData, MapData, RealtimeData, ApiResponse } from '@/types/data'
import type { DashboardSnapshot } from '@/types/dashboard'

/** 数据源接口 — Mock / API 的共同契约 */
export interface DataSource {
  readonly name: string

  /** 获取销售数据 */
  fetchSalesData(params?: QueryParams): Promise<ApiResponse<SalesData[]>>

  /** 获取地图数据 */
  fetchMapData(params?: QueryParams): Promise<ApiResponse<MapData[]>>

  /** 获取实时数据 */
  fetchRealtimeData(): Promise<ApiResponse<RealtimeData>>

  /** 获取仪表盘指标快照 */
  fetchDashboardSnapshot(): Promise<ApiResponse<DashboardSnapshot>>
}
