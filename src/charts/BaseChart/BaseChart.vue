<template>
  <div class="base-chart" :style="{ width, height }">
    <!-- ECharts 独占容器 — Vue 不管理其内部 DOM -->
    <div ref="canvasRef" class="base-chart__canvas"></div>

    <!-- 覆盖层：加载中 / 错误 — 绝对定位，不干扰 ECharts -->
    <div v-show="loading" class="base-chart__overlay">
      <Loading :visible="true" text="图表加载中..." />
    </div>

    <div v-show="error && !loading" class="base-chart__overlay base-chart__overlay--error">
      <span class="base-chart__error-icon">⚠️</span>
      <p class="base-chart__error-text">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import { Loading } from '@/components/Loading'
import { createLogger } from '@/core/logger'

const log = createLogger('BaseChart')

const props = withDefaults(
  defineProps<{
    option: EChartsOption
    loading?: boolean
    error?: string | null
    width?: string
    height?: string
    theme?: 'dark' | 'light'
  }>(),
  {
    loading: false,
    error: null,
    width: '100%',
    height: '100%',
    theme: 'dark',
  },
)

const canvasRef = ref<HTMLDivElement | null>(null)
let instance: echarts.ECharts | null = null

function tryInit(): boolean {
  if (!canvasRef.value) return false

  const rect = canvasRef.value.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) {
    log.warn('ECharts 容器尺寸为 0，推迟初始化')
    return false
  }

  try {
    if (instance) {
      instance.dispose()
      instance = null
    }
    instance = echarts.init(canvasRef.value, props.theme)
    instance.setOption(props.option)
    log.debug('ECharts 初始化完成', { width: Math.round(rect.width), height: Math.round(rect.height) })
    return true
  } catch (err) {
    log.error('ECharts 初始化异常', { error: String(err) })
    return false
  }
}

function scheduleInit(): void {
  requestAnimationFrame(() => {
    if (!tryInit()) {
      // 布局可能未完成，再等一帧
      requestAnimationFrame(() => {
        tryInit()
      })
    }
  })
}

function handleResize(): void {
  instance?.resize()
}

onMounted(() => {
  nextTick(() => scheduleInit())
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  if (instance) {
    instance.dispose()
    instance = null
  }
})

watch(
  () => props.option,
  (newOpt) => {
    if (instance) {
      instance.setOption(newOpt, true)
    } else {
      // instance 为空说明之前 init 失败，重试
      scheduleInit()
    }
  },
  { deep: true },
)
</script>

<style scoped>
.base-chart {
  position: relative;
  overflow: hidden;
}

/* ECharts 独占层 — Vue 永远不会操作其内部 */
.base-chart__canvas {
  width: 100%;
  height: 100%;
}

/* 覆盖层 — 绝对定位浮在 canvas 上方 */
.base-chart__overlay {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.base-chart__overlay--error {
  flex-direction: column;
  background: var(--bg-card);
  border-radius: var(--radius-md);
  color: var(--color-danger);
  font-size: var(--font-sm);
  gap: var(--gap-sm);
}

.base-chart__error-icon {
  font-size: 28px;
}

.base-chart__error-text {
  color: var(--text-muted);
  font-size: var(--font-xs);
}
</style>
