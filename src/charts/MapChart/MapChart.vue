<template>
  <BaseChart
    v-if="registered"
    :option="chartOption"
    :loading="loading"
    :error="error"
  />
  <div v-else class="map-placeholder">
    <div class="map-placeholder__spinner"></div>
    <span class="map-placeholder__text">地图加载中...</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import type { MapData } from '@/types/data'
import { BaseChart } from '@/charts/BaseChart'
import { useChinaMap } from '@/charts/useChinaMap'
import { formatNumber } from '@/utils/format'

const { registered, loading: mapLoading, error: mapError } = useChinaMap()

const props = withDefaults(
  defineProps<{
    data: MapData[]
    highlightProvinces?: string[]
    loading?: boolean
    error?: string | null
  }>(),
  {
    highlightProvinces: () => [],
    loading: false,
    error: null,
  },
)

// 高亮省份的鲜艳颜色
const HIGHLIGHT_COLORS = [
  { color: '#e0b860', shadow: 'rgba(224,184,96,0.7)' },   // #1 鎏金
  { color: '#58b4ff', shadow: 'rgba(88,180,255,0.6)' },    // #2 青蓝
  { color: '#1dd8e8', shadow: 'rgba(29,216,232,0.6)' },    // #3 湖蓝
  { color: '#6ef0dc', shadow: 'rgba(110,240,220,0.6)' },   // #4 玉青
  { color: '#5eea8e', shadow: 'rgba(94,234,142,0.6)' },    // #5 翡翠
]

// 构建地图数据，高亮省份用鲜艳色
const mapSeriesData = computed(() =>
  props.data.map((d) => {
    const rank = props.highlightProvinces.indexOf(d.name)
    if (rank >= 0 && rank < HIGHLIGHT_COLORS.length) {
      const h = HIGHLIGHT_COLORS[rank]
      return {
        name: d.name,
        value: d.value,
        itemStyle: {
          areaColor: h.color,
          borderColor: h.color,
          borderWidth: 2,
          shadowBlur: 12,
          shadowColor: h.shadow,
        },
        label: {
          show: true,
          color: '#fff',
          fontSize: 12,
          fontFamily: 'Alibaba PuHuiTi 2.0',
          textShadowColor: 'rgba(0,0,0,0.6)',
          textShadowBlur: 4,
        },
      }
    }
    return { name: d.name, value: d.value }
  }),
)

const maxVal = computed(() => Math.max(...props.data.map((d) => d.value), 1))

const chartOption = computed<EChartsOption>(() => ({
  animationDuration: 800,
  animationEasing: 'cubicOut',

  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(18,42,82,0.95)',
    borderColor: '#58b4ff',
    textStyle: { color: '#f2f5fb', fontSize: 14, fontFamily: 'Alibaba PuHuiTi 2.0' },
    formatter: (p: { name: string; value: number }) =>
      `<b>${p.name}</b><br/>销售额：${formatNumber(p.value ?? 0)}`,
  },
  visualMap: {
    min: 0,
    max: maxVal.value,
    left: 'left',
    bottom: '5%',
    text: ['高', '低'],
    textStyle: { color: '#bcc8d8', fontSize: 13, fontFamily: 'Alibaba PuHuiTi 2.0' },
    inRange: {
      color: ['#0c1e40', '#1a4480', '#3b7ec0', '#58b4ff', '#9de4ff'],
    },
    calculable: false,
  },
  series: [
    {
      type: 'map',
      map: 'china',
      roam: false,
      zoom: 1.15,
      center: [104.5, 36],
      aspectScale: 0.85,
      itemStyle: {
        areaColor: '#0c1e40',
        borderColor: 'rgba(88,180,255,0.4)',
        borderWidth: 1,
      },
      emphasis: {
        label: {
          show: true,
          color: '#f2f5fb',
          fontSize: 16,
          fontFamily: 'Alibaba PuHuiTi 2.0',
        },
        itemStyle: {
          areaColor: '#e0b860',
          borderColor: '#e0b860',
          borderWidth: 2,
          shadowBlur: 20,
          shadowColor: 'rgba(224,184,96,0.5)',
        },
      },
      data: mapSeriesData.value,
    },
  ],
}))
</script>

<style scoped>
.map-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  gap: 12px;
  background: var(--bg-card);
  border-radius: var(--radius-md);
}

.map-placeholder__spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--border-color);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spinner 0.8s linear infinite;
}

@keyframes spinner {
  to { transform: rotate(360deg); }
}

.map-placeholder__text {
  font-size: 15px;
  color: var(--text-secondary);
}
</style>
