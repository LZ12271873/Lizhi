<template>
  <div class="base-chart" :style="{ width, height }" ref="chartEl">
    <Loading :visible="loading ?? false" text="图表加载中..." />
    <div v-if="error && !loading" class="base-chart__error">
      <span>⚠️</span>
      <p>{{ error }}</p>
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

const chartEl = ref<HTMLDivElement | null>(null)
let instance: echarts.ECharts | null = null
let initFailed = false

function tryInitChart(): boolean {
  if (!chartEl.value) return false

  // 检查容器尺寸，ECharts 需要非零容器
  const rect = chartEl.value.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) {
    log.warn('容器尺寸为 0，延迟初始化')
    return false
  }

  try {
    if (instance) instance.dispose()
    instance = echarts.init(chartEl.value, props.theme)
    instance.setOption(props.option)
    initFailed = false
    log.debug('图表初始化完成', { width: rect.width, height: rect.height })
    return true
  } catch (err) {
    log.error('图表初始化失败', { error: String(err) })
    initFailed = true
    return false
  }
}

function scheduleInit(): void {
  // 使用 requestAnimationFrame 确保 DOM 布局完成
  requestAnimationFrame(() => {
    if (!tryInitChart()) {
      // 再延迟一次尝试（浏览器可能还在计算布局）
      requestAnimationFrame(() => {
        tryInitChart()
      })
    }
  })
}

function handleResize(): void {
  if (instance) {
    instance.resize()
  }
}

onMounted(() => {
  nextTick(() => {
    scheduleInit()
  })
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
    } else if (initFailed) {
      // 如果之前初始化失败（容器尺寸为0），现在重试
      scheduleInit()
    }
  },
  { deep: true },
)
</script>

<style scoped>
.base-chart {
  position: relative;
}

.base-chart__error {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--color-danger);
  font-size: var(--font-sm);
  background: var(--bg-card);
  border-radius: var(--radius-md);
  gap: var(--gap-sm);
}
</style>
