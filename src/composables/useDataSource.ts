import { ref, type Ref } from 'vue'
import { createLogger } from '@/core/logger'

const log = createLogger('useDataSource')

/**
 * 封装数据获取逻辑
 * 自动处理 loading / error 状态
 */
export function useDataSource<T>(
  fetcher: () => Promise<T>,
): {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  refresh: () => Promise<void>
} {
  const data = ref<T | null>(null) as Ref<T | null>
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function refresh(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      log.debug('useDataSource refresh')
      data.value = await fetcher()
    } catch (err) {
      const msg = err instanceof Error ? err.message : '获取数据失败'
      log.error(msg)
      error.value = msg
    } finally {
      loading.value = false
    }
  }

  return { data, loading, error, refresh }
}
