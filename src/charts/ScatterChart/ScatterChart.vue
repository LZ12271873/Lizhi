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

// 根据显示数据计算 X 轴范围，避免挤在右侧
const displayData = computed(() => props.data.slice(0, 15))

const xRange = computed(() => {
  const values = displayData.value.map((d) => d.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const padding = (max - min) * 0.2
  // 向下取整到千位
  const niceMin = Math.floor((min - padding) / 5000) * 5000
  const niceMax = Math.ceil((max + padding) / 5000) * 5000
  return { min: niceMin, max: niceMax }
})

const chartOption = computed<EChartsOption>(() => ({
    animationDuration: 800,
    animationEasing: 'cubicOut',
    animationDelay: (idx: number) => idx * 50,

  tooltip: {
    backgroundColor: 'rgba(18,42,82,0.95)',
    borderColor: '#58b4ff',
    textStyle: { color: '#f2f5fb', fontSize: 13  , fontFamily: 'Alibaba PuHuiTi 2.0' },
    formatter: (p: { name: string; value: [number, number, number] }) => {
      const [x, y, size] = p.value
      return `<b>${p.name}</b><br/>销售额：${formatNumber(x)}<br/>增长率：${y.toFixed(1)}%<br/>排名：第${size}名`
    },
  },
  grid: { left: '8%', right: '5%', top: '5%', bottom: '8%', containLabel: true },
  xAxis: {
    name: '销售额',
    nameTextStyle: { color: '#8fa0b8', fontSize: 13 , fontFamily: 'Alibaba PuHuiTi 2.0' },
    min: xRange.value.min,
    max: xRange.value.max,
    axisLine: { lineStyle: { color: '#556680' } },
    splitLine: { lineStyle: { color: 'rgba(85,102,128,0.2)' } },
    axisLabel: {
      color: '#8fa0b8',
      fontSize: 13,
      formatter: (v: number) => formatNumber(v),
    },
  },
  yAxis: {
    name: '增长率 (%)',
    nameTextStyle: { color: '#8fa0b8', fontSize: 13 , fontFamily: 'Alibaba PuHuiTi 2.0' },
    splitLine: { lineStyle: { color: 'rgba(85,102,128,0.2)' } },
    axisLabel: { fontFamily: 'Alibaba PuHuiTi 2.0', color: '#8fa0b8', fontSize: 13 },
  },
  series: [
    {
      type: 'scatter',
      data: displayData.value.map((d) => ({
        name: d.name,
        value: [d.value, (Math.random() * 20) - 5, d.rank],
      })),
      symbolSize: (v: number[]) => Math.max(10, 60 - v[2] * 2),
      itemStyle: {
        color: {
          type: 'radial',
          x: 0.5, y: 0.5, r: 0.5,
          colorStops: [
            { offset: 0, color: 'rgba(224,184,96,0.9)' },
            { offset: 1, color: 'rgba(212,168,83,0.2)' },
          ],
        },
        shadowBlur: 10,
        shadowColor: 'rgba(224,184,96,0.5)',
      },
      label: {
        show: true,
        position: 'top',
        formatter: (p: { name: string }) => p.name,
        color: '#8fa0b8',
        fontSize: 12,
      },
    },
  ],
}))
</script>
