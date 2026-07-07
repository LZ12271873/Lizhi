<template>
  <BaseChart :option="chartOption" :loading="loading" :error="error" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import { BaseChart } from '@/charts/BaseChart'
import { formatNumber } from '@/utils/format'

interface FunnelStage {
  name: string
  value: number
}

const props = withDefaults(
  defineProps<{
    data: FunnelStage[]
    loading?: boolean
    error?: string | null
  }>(),
  {
    loading: false,
    error: null,
  },
)

const total = computed(() => props.data[0]?.value ?? 1)

const seriesData = computed(() =>
  props.data.map((d, i) => ({
    ...d,
    percent: ((d.value / total.value) * 100).toFixed(1),
    itemStyle: {
      borderColor: '#0a1628',
      borderWidth: 2,
      borderRadius: 6,
      shadowBlur: 8 + i * 4,
      shadowColor: [
        'rgba(88,180,255,0.3)',
        'rgba(29,216,232,0.3)',
        'rgba(110,240,220,0.3)',
        'rgba(94,234,142,0.3)',
      ][i] ?? 'rgba(88,180,255,0.3)',
    },
  })),
)

const chartOption = computed<EChartsOption>(() => ({
  animationDuration: 1000,
  animationEasing: 'elasticOut',
  animationDelay: (idx: number) => idx * 200,

  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(18,42,82,0.95)',
    borderColor: '#58b4ff',
    textStyle: { color: '#f2f5fb', fontSize: 14, fontFamily: 'Alibaba PuHuiTi 2.0' },
    formatter: (p: { name: string; value: number; data: { percent: string } }) =>
      `<b>${p.name}</b><br/>数量：${formatNumber(p.value)}<br/>占比：${p.data.percent}%`,
  },
  series: [
    {
      type: 'funnel',
      left: '8%',
      right: '8%',
      top: '8%',
      bottom: '8%',
      width: '84%',
      minSize: '20%',
      maxSize: '100%',
      gap: 4,
      sort: 'descending',
      label: {
        show: true,
        position: 'inside',
        fontSize: 16,
        fontWeight: 700,
        color: '#f2f5fb',
        fontFamily: 'Alibaba PuHuiTi 2.0',
        formatter: (p: { name: string; data: { percent: string } }) =>
          `${p.name}\n${p.data.percent}%`,
        lineHeight: 20,
      },
      labelLine: {
        show: true,
        length: 20,
        lineStyle: { color: 'rgba(188,200,216,0.4)' },
      },
      emphasis: {
        scaleSize: 1.08,
        label: { fontSize: 20, fontWeight: 800 },
        itemStyle: {
          shadowBlur: 20,
          shadowColor: 'rgba(224,184,96,0.5)',
          borderColor: '#e0b860',
          borderWidth: 2,
        },
      },
      data: seriesData.value,
    },
  ],
  color: ['#58b4ff', '#1dd8e8', '#6ef0dc', '#5eea8e'],
}))
</script>
