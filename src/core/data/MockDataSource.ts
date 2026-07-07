import type { DataSource } from './DataSource'
import type { QueryParams, SalesData, MapData, RealtimeData, ApiResponse } from '@/types/data'
import type { DashboardSnapshot } from '@/types/dashboard'
import { createLogger } from '@/core/logger'

const log = createLogger('MockDataSource')

function randomDelay(): Promise<void> {
  const ms = 200 + Math.random() * 300
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function ok<T>(data: T): ApiResponse<T> {
  return { code: 0, data, message: 'ok', timestamp: Date.now() }
}

// ---------- 内置模拟数据 ----------

const MONTHS = [
  '2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12',
  '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06',
]

const CATEGORIES = ['线上', '线下', '渠道', '海外']

const PROVINCES = [
  '广东', '江苏', '山东', '浙江', '河南', '四川', '湖北', '湖南',
  '福建', '上海', '北京', '安徽', '河北', '陕西', '辽宁', '江西',
  '重庆', '广西', '云南', '贵州', '山西', '内蒙古', '黑龙江', '吉林',
  '新疆', '甘肃', '海南', '宁夏', '青海', '西藏', '天津', '香港',
  '澳门', '台湾',
]

export class MockDataSource implements DataSource {
  readonly name = 'MockDataSource'

  async fetchSalesData(_params?: QueryParams): Promise<ApiResponse<SalesData[]>> {
    log.debug('fetchSalesData 调用', { params: _params })
    await randomDelay()
    const data: SalesData[] = MONTHS.map((date, i) => ({
      date,
      amount: 100000 + i * 15000 + Math.floor(Math.random() * 30000),
      category: CATEGORIES[i % CATEGORIES.length],
      growth: 5 + Math.random() * 15,
    }))

    log.info('fetchSalesData 完成', { count: data.length })
    return ok(data)
  }

  async fetchMapData(_params?: QueryParams): Promise<ApiResponse<MapData[]>> {
    log.debug('fetchMapData 调用', { params: _params })
    await randomDelay()
    const data: MapData[] = PROVINCES.map((name, i) => ({
      name,
      value: 30000 + Math.floor(Math.random() * 70000),
      rank: i + 1,
      trend: (['up', 'down', 'stable'] as const)[Math.floor(Math.random() * 3)],
    })).sort((a, b) => b.value - a.value)
      .map((item, i) => ({ ...item, rank: i + 1 }))

    log.info('fetchMapData 完成', { count: data.length })
    return ok(data)
  }

  async fetchRealtimeData(): Promise<ApiResponse<RealtimeData>> {
    await randomDelay()
    const data: RealtimeData = {
      timestamp: Date.now(),
      onlineUsers: 1000 + Math.floor(Math.random() * 4000),
      orderCount: 100 + Math.floor(Math.random() * 400),
      revenue: 50000 + Math.floor(Math.random() * 150000),
    }

    return ok(data)
  }

  async fetchDashboardSnapshot(): Promise<ApiResponse<DashboardSnapshot>> {
    log.debug('fetchDashboardSnapshot 调用')
    await randomDelay()
    const data: DashboardSnapshot = {
      totalSales: 1280000 + Math.floor(Math.random() * 200000),
      totalOrders: 8500 + Math.floor(Math.random() * 500),
      onlineUsers: 1000 + Math.floor(Math.random() * 4000),
      conversionRate: 3.5 + Math.random() * 1.5,
      salesTrend: 8 + Math.random() * 10,
      ordersTrend: 5 + Math.random() * 8,
      usersTrend: 3 + Math.random() * 6,
      conversionTrend: -1 + Math.random() * 3,
    }

    log.info('fetchDashboardSnapshot 完成', { ...data })
    return ok(data)
  }
}
