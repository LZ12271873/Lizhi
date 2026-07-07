import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { SalesData, MapData, RealtimeData } from '@/types/data'
import type { DashboardSnapshot } from '@/types/dashboard'
import { dataSource } from '@/core/data'
import { createLogger } from '@/core/logger'

const log = createLogger('DataStore')

export const useDataStore = defineStore('data', () => {
  const salesData = ref<SalesData[]>([])
  const mapData = ref<MapData[]>([])
  const realtimeData = ref<RealtimeData | null>(null)
  const snapshot = ref<DashboardSnapshot | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  /** 并发请求所有数据 */
  async function fetchAll(): Promise<void> {
    loading.value = true
    error.value = null

    try {
      log.info('fetchAll 开始')

      const [salesRes, mapRes, snapshotRes, realtimeRes] = await Promise.all([
        dataSource.fetchSalesData(),
        dataSource.fetchMapData(),
        dataSource.fetchDashboardSnapshot(),
        dataSource.fetchRealtimeData(),
      ])

      salesData.value = salesRes.data
      mapData.value = mapRes.data
      snapshot.value = snapshotRes.data
      realtimeData.value = realtimeRes.data

      log.info('fetchAll 完成', {
        sales: salesData.value.length,
        map: mapData.value.length,
      })
    } catch (err) {
      const msg = err instanceof Error ? err.message : '数据获取失败'
      log.error(msg)
      error.value = msg
    } finally {
      loading.value = false
    }
  }

  /** 仅刷新实时数据 */
  async function refreshRealtime(): Promise<void> {
    try {
      log.debug('refreshRealtime 开始')
      const res = await dataSource.fetchRealtimeData()
      realtimeData.value = res.data
    } catch (err) {
      const msg = err instanceof Error ? err.message : '实时数据获取失败'
      log.error(msg)
      // 实时数据刷新失败不阻塞 UI
    }
  }

  return {
    salesData,
    mapData,
    realtimeData,
    snapshot,
    loading,
    error,
    fetchAll,
    refreshRealtime,
  }
})
