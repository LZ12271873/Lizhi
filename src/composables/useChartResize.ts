import { onMounted, onBeforeUnmount, type Ref } from 'vue'
import { createLogger } from '@/core/logger'

const log = createLogger('useChartResize')

/**
 * 图表自适应 Hook
 * 使用 ResizeObserver 监听容器尺寸变化
 */
export function useChartResize(chartRef: Ref<HTMLElement | null>, onResize: () => void): void {
  let observer: ResizeObserver | null = null

  onMounted(() => {
    if (!chartRef.value) {
      log.warn('chartRef 为空，无法监听尺寸变化')
      return
    }

    observer = new ResizeObserver(() => {
      onResize()
    })

    observer.observe(chartRef.value)
    log.debug('ResizeObserver 已绑定')
  })

  onBeforeUnmount(() => {
    if (observer) {
      observer.disconnect()
      observer = null
      log.debug('ResizeObserver 已解绑')
    }
  })
}
