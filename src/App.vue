<template>
  <div class="dashboard" ref="dashboardEl">
    <ErrorBoundary>
      <HeaderSection />
    </ErrorBoundary>

    <ErrorBoundary>
      <LeftPanel />
    </ErrorBoundary>

    <ErrorBoundary>
      <CenterPanel />
    </ErrorBoundary>

    <ErrorBoundary>
      <RightPanel />
    </ErrorBoundary>

    <ErrorBoundary>
      <BottomPanel />
    </ErrorBoundary>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { HeaderSection } from '@/sections/HeaderSection'
import { LeftPanel } from '@/sections/LeftPanel'
import { CenterPanel } from '@/sections/CenterPanel'
import { RightPanel } from '@/sections/RightPanel'
import { BottomPanel } from '@/sections/BottomPanel'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { useDataStore } from '@/stores/data'
import { useDashboardStore } from '@/stores/dashboard'
import { ScaleAdapter } from '@/core/screen'
import { createLogger } from '@/core/logger'

const log = createLogger('App')
const dataStore = useDataStore()
const dashStore = useDashboardStore()

const dashboardEl = ref<HTMLElement | null>(null)
const scaleAdapter = new ScaleAdapter()

onMounted(async () => {
  log.info('荔枝数据大屏启动')

  // 屏幕自适应
  if (dashboardEl.value) {
    scaleAdapter.mount(dashboardEl.value)
  }

  // 启动时钟
  dashStore.startClock()

  // 首次加载数据
  await dataStore.fetchAll()

  // 定时刷新实时数据
  const refreshTimer = setInterval(() => {
    dataStore.refreshRealtime()
  }, dashStore.config.refreshInterval)

  onBeforeUnmount(() => {
    clearInterval(refreshTimer)
    dashStore.stopClock()
    scaleAdapter.destroy()
    log.info('荔枝数据大屏关闭')
  })
})
</script>

<style scoped>
.dashboard {
  width: 1920px;
  height: 1080px;
  display: grid;
  grid-template-areas:
    'header header header'
    'left   center right'
    'bottom bottom bottom';
  grid-template-columns: 1fr 2fr 1fr;
  grid-template-rows: 56px 1fr 38px;
  gap: 0;
  background: var(--bg-primary);
  overflow: hidden;
  position: relative;
}

/* 背景网格装饰 */
.dashboard::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(79, 172, 254, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(79, 172, 254, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  z-index: 0;
}

/* 确保所有内容在网格装饰之上 */
.dashboard > * {
  position: relative;
  z-index: 1;
}
</style>
