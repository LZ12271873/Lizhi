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

// 提取所有唯一月份（保持顺序）作为 X 轴
const months = computed(() => [...new Set(props.data.map((d) => d.date))])

// 提取所有品类
const categories = computed(() => [...new Set(props.data.map((d) => d.category))])

// 为每个品类构建与 X 轴对齐的完整数据数组（缺失月份填 null）
function buildSeriesData(cat: string): (number | null)[] {
  return months.value.map((m) => {
    const found = props.data.find((d) => d.date === m && d.category === cat)
    return found ? found.amount : null
  })
}

const chartOption = computed<EChartsOption>(() => ({
    animationDuration: 800,
    animationEasing: 'cubicOut',
    animationDelay: (idx: number) => idx * 50,

  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(18,42,82,0.95)',
    borderColor: '#58b4ff',
    textStyle: { color: '#f2f5fb', fontSize: 14, fontFamily: 'Alibaba PuHuiTi 2.0' },
  },
  legend: {
    data: categories.value,
    bottom: 0,
    textStyle: { color: '#bcc8d8', fontSize: 14, fontFamily: 'Alibaba PuHuiTi 2.0' },
  },
  grid: { left: '3%', right: '5%', top: '8%', bottom: '14%', containLabel: true },
  xAxis: {
    type: 'category',
    data: months.value.map((d) => d.slice(5)),
    axisLine: { lineStyle: { color: '#556680' } },
    axisLabel: { color: '#bcc8d8', fontSize: 14 },
  },
  yAxis: {
    type: 'value',
    name: '销售额',
    nameTextStyle: { color: '#bcc8d8', fontSize: 14, fontFamily: 'Alibaba PuHuiTi 2.0' },
    splitLine: { lineStyle: { color: 'rgba(88,180,255,0.15)' } },
    axisLabel: {
      color: '#bcc8d8',
      fontSize: 14,
      formatter: (v: number) => formatNumber(v),
    },
  },
  series: categories.value.map((cat) => ({
    name: cat,
    type: 'line',
    smooth: true,
    connectNulls: true,
    data: buildSeriesData(cat),
    lineStyle: { width: 2.5 },
    areaStyle: { opacity: 0.12 },
    symbol: 'circle',
    symbolSize: 7,
  })),
  color: ['#58b4ff', '#6ef0dc', '#e0b860', '#1dd8e8'],
}))
</script>
