<template>
  <BaseChart :option="chartOption" :loading="loading" :error="error" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import { BaseChart } from '@/charts/BaseChart'

const props = withDefaults(
  defineProps<{
    indicators: { name: string; max: number }[]
    values: number[]
    name?: string
    loading?: boolean
    error?: string | null
  }>(),
  {
    name: '指标',
    loading: false,
    error: null,
  },
)

const chartOption = computed<EChartsOption>(() => ({
  tooltip: {
    backgroundColor: 'rgba(16,24,61,0.95)',
    borderColor: '#4facfe',
    textStyle: { color: '#e8eaed', fontSize: 12 },
  },
  radar: {
    indicator: props.indicators,
    center: ['50%', '50%'],
    radius: '65%',
    axisName: { color: '#a0a7b8', fontSize: 11 },
    splitArea: {
      areaStyle: {
        color: ['rgba(79,172,254,0.05)', 'rgba(79,172,254,0.1)'],
      },
    },
    splitLine: { lineStyle: { color: 'rgba(92,99,120,0.3)' } },
    axisLine: { lineStyle: { color: 'rgba(92,99,120,0.3)' } },
  },
  series: [
    {
      type: 'radar',
      name: props.name,
      data: [{ value: props.values, name: props.name }],
      areaStyle: { opacity: 0.15 },
      lineStyle: { color: '#4facfe', width: 2 },
      itemStyle: { color: '#4facfe' },
      symbol: 'circle',
      symbolSize: 4,
    },
  ],
}))
</script>
