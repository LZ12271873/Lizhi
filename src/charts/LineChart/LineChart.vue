<template>
  <BaseChart :option="chartOption" :loading="loading" :error="error" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import type { SalesData } from '@/types/data'
import { BaseChart } from '@/charts/BaseChart'
import { formatNumber } from '@/utils/format'

const props = withDefaults(
  defineProps<{
    data: SalesData[]
    loading?: boolean
    error?: string | null
  }>(),
  {
    loading: false,
    error: null,
  },
)

const categories = computed(() => [...new Set(props.data.map((d) => d.category))])

const chartOption = computed<EChartsOption>(() => ({
    animationDuration: 800,
    animationEasing: 'cubicOut',
    animationDelay: (idx: number) => idx * 50,

  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(18,42,82,0.95)',
    borderColor: '#58b4ff',
    textStyle: { color: '#f2f5fb', fontSize: 13  , fontFamily: 'Alibaba PuHuiTi 2.0' },
  },
  legend: {
    data: categories.value,
    bottom: 0,
    textStyle: { color: '#8fa0b8', fontSize: 13  , fontFamily: 'Alibaba PuHuiTi 2.0' },
  },
  grid: { left: '3%', right: '8%', top: '8%', bottom: '12%', containLabel: true },
  xAxis: {
    type: 'category',
    data: [...new Set(props.data.map((d) => d.date.slice(5)))],
    axisLine: { lineStyle: { color: '#556680' } },
    axisLabel: { fontFamily: 'Alibaba PuHuiTi 2.0', color: '#8fa0b8', fontSize: 13 },
  },
  yAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: 'rgba(85,102,128,0.2)' } },
    axisLabel: {
      color: '#8fa0b8',
      fontSize: 13,
      formatter: (v: number) => formatNumber(v),
    },
  },
  series: categories.value.map((cat) => ({
    name: cat,
    type: 'line',
    smooth: true,
    data: props.data.filter((d) => d.category === cat).map((d) => d.amount),
    lineStyle: { width: 2 },
    areaStyle: { opacity: 0.08 },
    symbol: 'circle',
    symbolSize: 6,
  })),
  color: ['#58b4ff', '#5eead4', '#d4a853', '#00c6d7'],
}))
</script>
