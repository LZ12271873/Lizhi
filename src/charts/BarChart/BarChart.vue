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
    animationDuration: 800,
    animationEasing: 'cubicOut',
    animationDelay: (idx: number) => idx * 50,

  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(18,42,82,0.95)',
    borderColor: '#58b4ff',
    textStyle: { color: '#f2f5fb', fontSize: 13  , fontFamily: 'Alibaba PuHuiTi 2.0' },
    formatter: (params: unknown) => {
      const p = (params as { name: string; value: number }[])[0]
      return `${p.name}<br/>销售额：${formatNumber(p.value)}`
    },
  },
  grid: { left: '3%', right: '8%', top: '8%', bottom: '8%', containLabel: true },
  xAxis: {
    type: 'category',
    data: props.data.map((d) => d.date.slice(5)),
    axisLine: { lineStyle: { color: '#556680' } },
    axisTick: { show: false },
    axisLabel: { fontFamily: 'Alibaba PuHuiTi 2.0', color: '#8fa0b8', fontSize: 13 },
  },
  yAxis: {
    type: 'value',
    name: '销售额',
    nameTextStyle: { color: '#8fa0b8', fontSize: 13 , fontFamily: 'Alibaba PuHuiTi 2.0' },
    axisLine: { show: false },
    axisTick: { show: false },
    splitLine: { lineStyle: { color: 'rgba(85,102,128,0.2)' } },
    axisLabel: {
      color: '#8fa0b8',
      fontSize: 13,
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
            { offset: 0, color: '#58b4ff' },
            { offset: 1, color: '#00c6d7' },
          ],
        },
      },
      emphasis: {
        itemStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#7dd3fc' },
              { offset: 1, color: '#58b4ff' },
            ],
          },
        },
      },
      label: {
        show: true,
        position: 'top',
        color: '#8fa0b8',
        fontSize: 12,
        formatter: (p: { value: number }) => formatNumber(p.value),
      },
    },
  ],
}))
</script>
