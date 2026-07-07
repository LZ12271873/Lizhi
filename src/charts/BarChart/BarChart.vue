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

const chartOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(16,24,61,0.95)',
    borderColor: '#4facfe',
    textStyle: { color: '#e8eaed', fontSize: 12 },
    formatter: (params: unknown) => {
      const p = (params as { name: string; value: number }[])[0]
      return `${p.name}<br/>销售额：${formatNumber(p.value)}`
    },
  },
  grid: { left: '3%', right: '8%', top: '8%', bottom: '8%', containLabel: true },
  xAxis: {
    type: 'category',
    data: props.data.map((d) => d.date.slice(5)),
    axisLine: { lineStyle: { color: '#5c6378' } },
    axisTick: { show: false },
    axisLabel: { color: '#a0a7b8', fontSize: 11 },
  },
  yAxis: {
    type: 'value',
    name: '销售额',
    nameTextStyle: { color: '#a0a7b8', fontSize: 11 },
    axisLine: { show: false },
    axisTick: { show: false },
    splitLine: { lineStyle: { color: 'rgba(92,99,120,0.2)' } },
    axisLabel: {
      color: '#a0a7b8',
      fontSize: 11,
      formatter: (v: number) => formatNumber(v),
    },
  },
  series: [
    {
      type: 'bar',
      data: props.data.map((d) => d.amount),
      barWidth: '50%',
      itemStyle: {
        borderRadius: [4, 4, 0, 0],
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#4facfe' },
            { offset: 1, color: '#a18cd1' },
          ],
        },
      },
      emphasis: {
        itemStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#00f2fe' },
              { offset: 1, color: '#4facfe' },
            ],
          },
        },
      },
      label: {
        show: true,
        position: 'top',
        color: '#a0a7b8',
        fontSize: 10,
        formatter: (p: { value: number }) => formatNumber(p.value),
      },
    },
  ],
}))
</script>
