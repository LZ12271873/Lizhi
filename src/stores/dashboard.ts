import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { DashboardConfig } from '@/types/dashboard'

export const useDashboardStore = defineStore('dashboard', () => {
  const config = ref<DashboardConfig>({
    title: '🍈 荔枝数据可视化大屏',
    subtitle: 'Lizhi Data Dashboard',
    refreshInterval: 5000,
    currentTime: '',
    theme: 'dark',
  })

  const fullscreen = ref(false)

  const currentTime = computed(() => config.value.currentTime)

  let timer: ReturnType<typeof setInterval> | null = null

  /** 启动时间更新 */
  function startClock(): void {
    const tick = () => {
      const now = new Date()
      const y = now.getFullYear()
      const m = String(now.getMonth() + 1).padStart(2, '0')
      const d = String(now.getDate()).padStart(2, '0')
      const h = String(now.getHours()).padStart(2, '0')
      const min = String(now.getMinutes()).padStart(2, '0')
      const s = String(now.getSeconds()).padStart(2, '0')
      config.value.currentTime = `${y}-${m}-${d} ${h}:${min}:${s}`
    }
    tick()
    timer = setInterval(tick, 1000)
  }

  /** 停止时间更新 */
  function stopClock(): void {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  /** 切换全屏 */
  function toggleFullscreen(): void {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      fullscreen.value = true
    } else {
      document.exitFullscreen()
      fullscreen.value = false
    }
  }

  return {
    config,
    fullscreen,
    currentTime,
    startClock,
    stopClock,
    toggleFullscreen,
  }
})
