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
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(16,24,61,0.95)',
    borderColor: '#4facfe',
    textStyle: { color: '#e8eaed', fontSize: 12 },
  },
  legend: {
    data: categories.value,
    bottom: 0,
    textStyle: { color: '#a0a7b8', fontSize: 11 },
  },
  grid: { left: '3%', right: '8%', top: '8%', bottom: '12%', containLabel: true },
  xAxis: {
    type: 'category',
    data: [...new Set(props.data.map((d) => d.date.slice(5)))],
    axisLine: { lineStyle: { color: '#5c6378' } },
    axisLabel: { color: '#a0a7b8', fontSize: 11 },
  },
  yAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: 'rgba(92,99,120,0.2)' } },
    axisLabel: {
      color: '#a0a7b8',
      fontSize: 11,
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
  color: ['#4facfe', '#43e97b', '#f6d365', '#f5576c'],
}))
</script>
