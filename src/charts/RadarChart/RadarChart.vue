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
    animationDuration: 800,
    animationEasing: 'cubicOut',
    animationDelay: (idx: number) => idx * 50,

  tooltip: {
    backgroundColor: 'rgba(18,42,82,0.95)',
    borderColor: '#58b4ff',
    textStyle: { color: '#f2f5fb', fontSize: 13  , fontFamily: 'Alibaba PuHuiTi 2.0' },
  },
  radar: {
    indicator: props.indicators,
    center: ['50%', '50%'],
    radius: '65%',
    axisName: { color: '#8fa0b8', fontSize: 13 },
    splitArea: {
      areaStyle: {
        color: ['rgba(59,158,255,0.06)', 'rgba(59,158,255,0.12)'],
      },
    },
    splitLine: { lineStyle: { color: 'rgba(85,102,128,0.3)' } },
    axisLine: { lineStyle: { color: 'rgba(85,102,128,0.3)' } },
  },
  series: [
    {
      type: 'radar',
      name: props.name,
      data: [{ value: props.values, name: props.name }],
      areaStyle: { opacity: 0.15 },
      lineStyle: { color: '#58b4ff', width: 2 },
      itemStyle: { color: '#58b4ff' },
      symbol: 'circle',
      symbolSize: 4,
    },
  ],
}))
</script>
