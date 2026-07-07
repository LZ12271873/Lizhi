<template>
  <div
    class="stat-card"
    :style="accentColor ? { borderColor: accentColor + '55' } : undefined"
  >
    <!-- 顶部渐变条 -->
    <div
      class="stat-card__accent"
      :style="accentColor ? { background: accentColor } : undefined"
    ></div>

    <div class="stat-card__content">
      <div class="stat-card__label">{{ label }}</div>

      <!-- 加载骨架屏 -->
      <div v-if="loading" class="stat-card__skeleton"></div>

      <!-- 数据 -->
      <div v-else class="stat-card__value">
        <span
          class="stat-card__num"
          :style="accentColor ? { color: accentColor } : undefined"
        >{{ displayValue }}</span>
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
import { useCountUp } from '@/composables/useCountUp'

const props = withDefaults(
  defineProps<{
    label: string
    value: number | string
    unit?: string
    trend?: number
    icon?: string
    loading?: boolean
    accentColor?: string
  }>(),
  {
    unit: undefined,
    trend: undefined,
    icon: undefined,
    loading: false,
    accentColor: undefined,
  },
)

// 提取数值用于动画
const numericValue = computed(() => {
  if (typeof props.value === 'number') return props.value
  const parsed = parseFloat(props.value)
  return isNaN(parsed) ? 0 : parsed
})

// 小数位：小于 100 的数值保留 1 位小数
const isDecimal = computed(() => {
  if (typeof props.value === 'number') return props.value < 100 && props.value % 1 !== 0
  return false
})

const { displayValue: animatedValue } = useCountUp(
  () => numericValue.value,
  600,
  isDecimal.value ? 1 : 0,
)

const displayValue = computed(() => {
  if (props.loading) return '--'
  if (typeof props.value === 'string' && isNaN(parseFloat(props.value))) {
    return props.value
  }
  if (isDecimal.value) {
    return animatedValue.value.toFixed(1)
  }
  return formatNumber(animatedValue.value)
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
  min-height: 84px;
}

.stat-card__accent {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, var(--color-gold), var(--color-primary));
}

.stat-card__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}

.stat-card__label {
  font-size: 15px;
  color: var(--text-secondary);
  letter-spacing: 1px;
}

.stat-card__skeleton {
  width: 60%;
  height: 42px;
  background: linear-gradient(90deg, rgba(88, 180, 255, 0.08), rgba(88, 180, 255, 0.2), rgba(88, 180, 255, 0.08));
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
  font-size: 38px;
  font-weight: 800;
  color: var(--text-primary);
  font-family: 'DIN', 'Helvetica Neue', monospace;
  position: relative;
  text-shadow: 0 0 12px currentColor;
}

/* 鎏金闪光 — 每 4 秒扫过一次 */
.stat-card__num::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(
    105deg,
    transparent 40%,
    rgba(255, 255, 255, 0.2) 50%,
    transparent 60%
  );
  animation: gold-sweep 4s ease-in-out infinite;
  pointer-events: none;
}

@keyframes gold-sweep {
  0%, 90%, 100% { left: -100%; opacity: 0; }
  92% { left: -100%; opacity: 1; }
  98% { left: 120%; opacity: 1; }
}

.stat-card__unit {
  font-size: 14px;
  color: var(--text-secondary);
  margin-left: 2px;
}

.stat-card__trend {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 14px;
}

.stat-card__trend--up {
  color: var(--color-success);
}

.stat-card__trend--up .stat-card__arrow {
  display: inline-block;
  animation: float-up 2s ease-in-out infinite;
}

.stat-card__trend--down {
  color: var(--color-danger);
}

.stat-card__trend--down .stat-card__arrow {
  display: inline-block;
  animation: float-down 2s ease-in-out infinite;
}

.stat-card__arrow {
  font-size: 14px;
  filter: drop-shadow(0 0 3px currentColor);
  animation: glow-pulse 2s ease-in-out infinite;
}

.stat-card__trend-label {
  color: var(--text-muted);
  margin-left: 2px;
}

/* 趋势箭头浮动 */
@keyframes float-up {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

@keyframes float-down {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(3px); }
}

/* 光晕呼吸 */
@keyframes glow-pulse {
  0%, 100% { filter: drop-shadow(0 0 2px currentColor); }
  50% { filter: drop-shadow(0 0 6px currentColor); }
}

.stat-card__icon {
  font-size: 22px;
  display: flex;
  align-items: center;
  opacity: 0.15;
  margin-left: var(--gap-xs);
}
</style>
