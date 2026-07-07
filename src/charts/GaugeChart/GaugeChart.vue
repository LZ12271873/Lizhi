<template>
  <BaseChart :option="chartOption" :loading="loading" :error="error" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import { BaseChart } from '@/charts/BaseChart'

const props = withDefaults(
  defineProps<{
    value: number
    max?: number
    name?: string
    loading?: boolean
    error?: string | null
  }>(),
  {
    max: 100,
    name: '',
    loading: false,
    error: null,
  },
)

const rate = computed(() => Math.round((props.value / props.max) * 100))

const chartOption = computed<EChartsOption>(() => ({
  series: [
    {
      type: 'gauge',
      radius: '90%',
      center: ['50%', '55%'],
      startAngle: 210,
      endAngle: -30,
      min: 0,
      max: props.max,
      splitNumber: 5,
      progress: {
        show: true,
        width: 14,
        roundCap: true,
        itemStyle: {
          color: {
            type: 'linear', x: 0, y: 0, x2: 1, y2: 0,
            colorStops: [
              { offset: 0, color: '#58b4ff' },
              { offset: 0.5, color: '#1dd8e8' },
              { offset: 1, color: '#6ef0dc' },
            ],
          },
        },
      },
      axisLine: {
        lineStyle: {
          width: 14,
          color: [
            [0.6, 'rgba(88,180,255,0.2)'],
            [0.8, 'rgba(88,180,255,0.35)'],
            [1, 'rgba(88,180,255,0.5)'],
          ],
        },
      },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: {
        show: true,
        distance: 20,
        color: '#bcc8d8',
        fontSize: 13,
        fontFamily: 'Alibaba PuHuiTi 2.0',
        formatter: (v: number) => (v >= 10000 ? (v / 10000).toFixed(0) + '万' : String(v)),
      },
      anchor: {
        show: true,
        size: 14,
        itemStyle: { color: '#e0b860', borderColor: '#e0b860' },
      },
      pointer: {
        show: true,
        length: '75%',
        width: 6,
        itemStyle: { color: '#e0b860' },
      },
      detail: {
        valueAnimation: true,
        fontSize: 26,
        fontWeight: 800,
        color: '#f2f5fb',
        fontFamily: 'DIN, monospace',
        offsetCenter: [0, '70%'],
        formatter: (v: number) => (v >= 10000 ? (v / 10000).toFixed(1) + '万' : String(Math.round(v))),
      },
      title: {
        show: true,
        offsetCenter: [0, '105%'],
        color: '#bcc8d8',
        fontSize: 14,
        fontFamily: 'Alibaba PuHuiTi 2.0',
      },
      data: [{ value: props.value, name: props.name }],
    },
  ],
}))
</script>
