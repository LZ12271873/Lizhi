<template>
  <div class="dashboard" ref="dashboardEl">
    <!-- 动态流光层 -->
    <div class="light-streaks">
      <span class="light-streaks__beam light-streaks__beam--1"></span>
      <span class="light-streaks__beam light-streaks__beam--2"></span>
      <span class="light-streaks__beam light-streaks__beam--3"></span>
      <span class="light-streaks__orb light-streaks__orb--1"></span>
      <span class="light-streaks__orb light-streaks__orb--2"></span>
      <span class="light-streaks__orb light-streaks__orb--3"></span>
      <span class="light-streaks__orb light-streaks__orb--4"></span>
    </div>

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

/* 背景层 — 淡山峦 + 云纹网格 */
.dashboard::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background:
    /* 左远山 */
    linear-gradient(175deg, transparent 60%, rgba(88, 180, 255, 0.025) 60.5%, rgba(88, 180, 255, 0.008) 68%, transparent 68.5%) no-repeat left bottom / 45% 70%,
    /* 右近山 */
    linear-gradient(185deg, transparent 55%, rgba(88, 180, 255, 0.03) 55.5%, rgba(29, 216, 232, 0.012) 62%, transparent 62.5%) no-repeat right bottom / 55% 80%,
    /* 云纹网格 */
    linear-gradient(rgba(88, 180, 255, 0.015) 1px, transparent 1px),
    linear-gradient(90deg, rgba(88, 180, 255, 0.015) 1px, transparent 1px);
  background-size:
    100% 100%,
    100% 100%,
    80px 80px,
    80px 80px;
}

/* 底部水波纹 */
.dashboard::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 120px;
  pointer-events: none;
  z-index: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 18px,
    rgba(29, 216, 232, 0.012) 18px,
    rgba(29, 216, 232, 0.012) 19px
  );
  mask-image: linear-gradient(to top, rgba(0,0,0,0.15), transparent);
}

/* 背景呼吸动画 */
.dashboard::before {
  animation:
    mountain-breathe 20s ease-in-out infinite,
    cloud-drift 30s linear infinite;
}

@keyframes mountain-breathe {
  0%, 100% {
    background-position:
      0 0,
      0 0,
      0 0,
      0 0;
  }
  50% {
    background-position:
      0 -4px,
      0 -6px,
      0 0,
      0 0;
  }
}

@keyframes cloud-drift {
  0% {
    background-position:
      0 0,
      0 0,
      0 0,
      0 0;
  }
  100% {
    background-position:
      0 0,
      0 0,
      0 0,
      80px 0;
  }
}

/* 底部水波浮动 */
.dashboard::after {
  animation: water-ripple 12s ease-in-out infinite;
}

@keyframes water-ripple {
  0%, 100% { transform: translateY(0); opacity: 1; }
  50% { transform: translateY(-6px); opacity: 0.6; }
}

/* ===== 动态流光层 ===== */
.light-streaks {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

/* 流光光束 — 对角倾斜，缓慢扫过 */
.light-streaks__beam {
  position: absolute;
  top: -20%;
  width: 1px;
  height: 140%;
  background: linear-gradient(
    180deg,
    transparent,
    rgba(88, 180, 255, 0.15) 30%,
    rgba(29, 216, 232, 0.3) 50%,
    rgba(88, 180, 255, 0.15) 70%,
    transparent
  );
  filter: blur(3px);
}

.light-streaks__beam--1 {
  left: 25%;
  transform: rotate(15deg);
  animation: beam-sweep-1 18s ease-in-out infinite;
}

.light-streaks__beam--2 {
  left: 55%;
  transform: rotate(12deg);
  animation: beam-sweep-2 22s ease-in-out infinite;
  opacity: 0.7;
}

.light-streaks__beam--3 {
  left: 80%;
  transform: rotate(18deg);
  animation: beam-sweep-3 20s ease-in-out infinite;
  opacity: 0.5;
}

@keyframes beam-sweep-1 {
  0%, 100% { left: 15%; opacity: 0.3; }
  50% { left: 85%; opacity: 0.8; }
}

@keyframes beam-sweep-2 {
  0%, 100% { left: 75%; opacity: 0.2; }
  50% { left: 5%; opacity: 0.7; }
}

@keyframes beam-sweep-3 {
  0%, 100% { left: 90%; opacity: 0.4; }
  50% { left: 20%; opacity: 0.1; }
}

/* 流光粒子 — 缓慢漂浮 */
.light-streaks__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(8px);
}

.light-streaks__orb--1 {
  width: 80px;
  height: 80px;
  background: radial-gradient(circle, rgba(88, 180, 255, 0.12), transparent 70%);
  animation: orb-float-1 25s ease-in-out infinite;
}

.light-streaks__orb--2 {
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, rgba(29, 216, 232, 0.1), transparent 70%);
  animation: orb-float-2 30s ease-in-out infinite;
}

.light-streaks__orb--3 {
  width: 60px;
  height: 60px;
  background: radial-gradient(circle, rgba(224, 184, 96, 0.08), transparent 70%);
  animation: orb-float-3 20s ease-in-out infinite;
}

.light-streaks__orb--4 {
  width: 100px;
  height: 100px;
  background: radial-gradient(circle, rgba(110, 240, 220, 0.08), transparent 70%);
  animation: orb-float-4 28s ease-in-out infinite;
}

@keyframes orb-float-1 {
  0%, 100% { top: 15%; left: 10%; opacity: 0.4; }
  25% { top: 60%; left: 30%; opacity: 0.8; }
  50% { top: 40%; left: 70%; opacity: 0.3; }
  75% { top: 80%; left: 50%; opacity: 0.6; }
}

@keyframes orb-float-2 {
  0%, 100% { top: 70%; left: 80%; opacity: 0.3; }
  33% { top: 20%; left: 50%; opacity: 0.7; }
  66% { top: 50%; left: 15%; opacity: 0.2; }
}

@keyframes orb-float-3 {
  0%, 100% { top: 50%; left: 40%; opacity: 0.2; }
  50% { top: 10%; left: 70%; opacity: 0.6; }
}

@keyframes orb-float-4 {
  0%, 100% { top: 30%; left: 60%; opacity: 0.5; }
  50% { top: 75%; left: 20%; opacity: 0.15; }
}

/* 确保所有内容在背景装饰之上 */
.dashboard > :not(.light-streaks) {
  position: relative;
  z-index: 1;
}
</style>
