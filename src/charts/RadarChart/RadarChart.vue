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
    center: ['50%', '52%'],
    radius: '62%',
    axisName: {
      color: '#bcc8d8',
      fontSize: 13,
      borderRadius: 3,
      padding: [3, 6],
    },
    splitArea: {
      areaStyle: {
        color: ['rgba(88,180,255,0.08)', 'rgba(88,180,255,0.18)'],
      },
    },
    splitLine: { lineStyle: { color: 'rgba(88,180,255,0.35)', width: 1 } },
    axisLine: { lineStyle: { color: 'rgba(88,180,255,0.4)', width: 1.5 } },
  },
  series: [
    {
      type: 'radar',
      name: props.name,
      data: [{ value: props.values, name: props.name }],
      areaStyle: { color: 'rgba(88,180,255,0.25)' },
      lineStyle: { color: '#58b4ff', width: 2.5 },
      itemStyle: {
        color: '#e0b860',
        borderColor: '#e0b860',
        borderWidth: 1,
      },
      symbol: 'circle',
      symbolSize: 7,
      emphasis: {
        lineStyle: { width: 3 },
        areaStyle: { color: 'rgba(88,180,255,0.35)' },
        itemStyle: { color: '#e0b860', shadowBlur: 10, shadowColor: 'rgba(224,184,96,0.6)' },
      },
    },
  ],
}))
</script>
