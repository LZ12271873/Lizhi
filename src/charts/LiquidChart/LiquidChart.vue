<template>
  <BaseChart :option="chartOption" :loading="loading" :error="error" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import 'echarts-liquidfill'
import { BaseChart } from '@/charts/BaseChart'

const props = withDefaults(
  defineProps<{
    value: number
    name?: string
    loading?: boolean
    error?: string | null
  }>(),
  {
    name: '',
    loading: false,
    error: null,
  },
)

const percent = computed(() => Math.min(Math.max(props.value, 0), 100))

const chartOption = computed<EChartsOption>(() => ({
  series: [
    {
      type: 'liquidFill',
      radius: '85%',
      center: ['50%', '50%'],
      data: [percent.value / 100, (percent.value / 100) * 0.8, (percent.value / 100) * 0.6],
      color: [
        {
          type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#6ef0dc' },
            { offset: 1, color: '#1dd8e8' },
          ],
        },
      ],
      backgroundStyle: {
        color: 'rgba(18,42,82,0.5)',
        borderColor: 'rgba(88,180,255,0.35)',
        borderWidth: 1,
      },
      label: {
        color: '#f2f5fb',
        fontSize: 36,
        fontWeight: 800,
        fontFamily: 'Alibaba PuHuiTi 2.0',
        formatter: () => `${percent.value.toFixed(1)}%`,
      },
      outline: {
        show: false,
      },
      shape: 'circle',
      waveAnimation: true,
      animationDuration: 2000,
      animationDurationUpdate: 800,
    },
  ],
}))
</script>
