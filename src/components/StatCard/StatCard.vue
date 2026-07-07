<template>
  <div class="stat-card">
    <!-- 顶部渐变条 -->
    <div class="stat-card__accent"></div>

    <div class="stat-card__content">
      <div class="stat-card__label">{{ label }}</div>

      <!-- 加载骨架屏 -->
      <div v-if="loading" class="stat-card__skeleton"></div>

      <!-- 数据 -->
      <div v-else class="stat-card__value">
        <span class="stat-card__num">{{ displayValue }}</span>
        <span v-if="unit" class="stat-card__unit">{{ unit }}</span>
      </div>

      <!-- 趋势 -->
      <div v-if="trend !== undefined && !loading" class="stat-card__trend" :class="trendClass">
        <span class="stat-card__arrow">{{ trend >= 0 ? '↑' : '↓' }}</span>
        <span>{{ Math.abs(trend).toFixed(1) }}%</span>
        <span class="stat-card__trend-label">同比</span>
      </div>
    </div>

    <!-- 图标 -->
    <div v-if="icon" class="stat-card__icon">{{ icon }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber } from '@/utils/format'

const props = withDefaults(
  defineProps<{
    label: string
    value: number | string
    unit?: string
    trend?: number
    icon?: string
    loading?: boolean
  }>(),
  {
    unit: undefined,
    trend: undefined,
    icon: undefined,
    loading: false,
  },
)

const displayValue = computed(() => {
  if (typeof props.value === 'string') return props.value
  return formatNumber(props.value)
})

const trendClass = computed(() => ({
  'stat-card__trend--up': (props.trend ?? 0) >= 0,
  'stat-card__trend--down': (props.trend ?? 0) < 0,
}))
</script>

<style scoped>
.stat-card {
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 6px 8px;
  display: flex;
  overflow: hidden;
  min-height: 56px;
}

.stat-card__accent {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
}

.stat-card__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}

.stat-card__label {
  font-size: 11px;
  color: var(--text-secondary);
}

.stat-card__skeleton {
  width: 60%;
  height: 28px;
  background: linear-gradient(90deg, rgba(79, 172, 254, 0.1), rgba(79, 172, 254, 0.3), rgba(79, 172, 254, 0.1));
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-sm);
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.stat-card__value {
  display: flex;
  align-items: baseline;
  gap: var(--gap-xs);
}

.stat-card__num {
  font-size: var(--font-lg);
  font-weight: 700;
  color: var(--text-primary);
  font-family: 'DIN', 'Helvetica Neue', monospace;
}

.stat-card__unit {
  font-size: 11px;
  color: var(--text-secondary);
}

.stat-card__trend {
  display: flex;
  align-items: center;
  gap: 1px;
  font-size: 10px;
}

.stat-card__trend--up {
  color: var(--color-success);
}

.stat-card__trend--down {
  color: var(--color-danger);
}

.stat-card__arrow {
  font-size: 11px;
}

.stat-card__trend-label {
  color: var(--text-muted);
  margin-left: 2px;
}

.stat-card__icon {
  font-size: 22px;
  display: flex;
  align-items: center;
  opacity: 0.15;
  margin-left: var(--gap-xs);
}
</style>
