<template>
  <BaseChart :option="chartOption" :loading="loading" :error="error" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import type { MapData } from '@/types/data'
import { BaseChart } from '@/charts/BaseChart'
import { formatNumber } from '@/utils/format'

const props = withDefaults(
  defineProps<{
    data: MapData[]
    loading?: boolean
    error?: string | null
  }>(),
  {
    loading: false,
    error: null,
  },
)

const chartOption = computed<EChartsOption>(() => ({
  tooltip: {
    backgroundColor: 'rgba(16,24,61,0.95)',
    borderColor: '#4facfe',
    textStyle: { color: '#e8eaed', fontSize: 12 },
    formatter: (p: { name: string; value: [number, number, number] }) => {
      const [x, y, size] = p.value
      return `<b>${p.name}</b><br/>销售额：${formatNumber(x)}<br/>增长率：${y.toFixed(1)}%<br/>排名：第${size}名`
    },
  },
  grid: { left: '8%', right: '5%', top: '5%', bottom: '8%', containLabel: true },
  xAxis: {
    name: '销售额',
    nameTextStyle: { color: '#a0a7b8', fontSize: 11 },
    axisLine: { lineStyle: { color: '#5c6378' } },
    splitLine: { lineStyle: { color: 'rgba(92,99,120,0.2)' } },
    axisLabel: {
      color: '#a0a7b8',
      fontSize: 11,
      formatter: (v: number) => formatNumber(v),
    },
  },
  yAxis: {
    name: '增长率 (%)',
    nameTextStyle: { color: '#a0a7b8', fontSize: 11 },
    splitLine: { lineStyle: { color: 'rgba(92,99,120,0.2)' } },
    axisLabel: { color: '#a0a7b8', fontSize: 11 },
  },
  series: [
    {
      type: 'scatter',
      data: props.data.slice(0, 15).map((d) => ({
        name: d.name,
        value: [d.value, (Math.random() * 20) - 5, d.rank],
      })),
      symbolSize: (v: number[]) => Math.max(10, 60 - v[2] * 2),
      itemStyle: {
        color: {
          type: 'radial',
          x: 0.5, y: 0.5, r: 0.5,
          colorStops: [
            { offset: 0, color: 'rgba(79,172,254,0.8)' },
            { offset: 1, color: 'rgba(161,140,209,0.3)' },
          ],
        },
        shadowBlur: 8,
        shadowColor: 'rgba(79,172,254,0.5)',
      },
      label: {
        show: true,
        position: 'top',
        formatter: (p: { name: string }) => p.name,
        color: '#a0a7b8',
        fontSize: 10,
      },
    },
  ],
}))
</script>
