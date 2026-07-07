import { onMounted, onBeforeUnmount } from 'vue'
import { createLogger } from '@/core/logger'

const log = createLogger('useInterval')

/**
 * 定时器 Hook
 * 页面隐藏时暂停，可见时恢复。组件卸载时自动清除。
 */
export function useInterval(callback: () => void, delay: number): () => void {
  let timer: ReturnType<typeof setInterval> | null = null
  let running = true

  function start(): void {
    if (timer) return
    timer = setInterval(() => {
      if (running) callback()
    }, delay)
    log.debug(`定时器启动，间隔 ${delay}ms`)
  }

  function stop(): void {
    if (timer) {
      clearInterval(timer)
      timer = null
      log.debug('定时器停止')
    }
  }

  function handleVisibility(): void {
    if (document.hidden) {
      running = false
    } else {
      running = true
    }
  }

  onMounted(() => {
    start()
    document.addEventListener('visibilitychange', handleVisibility)
  })

  onBeforeUnmount(() => {
    stop()
    document.removeEventListener('visibilitychange', handleVisibility)
  })

  return stop
}
