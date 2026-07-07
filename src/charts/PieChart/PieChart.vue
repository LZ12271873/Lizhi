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

const total = computed(() => props.data.reduce((sum, d) => sum + d.amount, 0))

const chartOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(16,24,61,0.95)',
    borderColor: '#4facfe',
    textStyle: { color: '#e8eaed', fontSize: 12 },
    formatter: (p: { marker: string; name: string; value: number; percent: number }) =>
      `${p.marker} ${p.name}：${formatNumber(p.value)} (${p.percent}%)`,
  },
  legend: {
    orient: 'vertical',
    right: '5%',
    top: 'center',
    textStyle: { color: '#a0a7b8', fontSize: 11 },
  },
  series: [
    {
      type: 'pie',
      radius: ['45%', '72%'],
      center: ['40%', '50%'],
      avoidLabelOverlap: false,
      padAngle: 2,
      itemStyle: {
        borderRadius: 4,
        borderColor: '#0a0e27',
        borderWidth: 3,
      },
      label: {
        show: false,
      },
      emphasis: {
        label: { show: true, fontSize: 14, fontWeight: 'bold' },
      },
      data: props.data.map((d) => ({
        name: d.category,
        value: d.amount,
      })),
    },
  ],
  graphic: [
    {
      type: 'text',
      left: '40%',
      top: 'center',
      style: {
        text: `总销售额\n${formatNumber(total.value)}`,
        textAlign: 'center',
        fill: '#e8eaed',
        fontSize: 13,
        lineHeight: 20,
      },
    },
  ],
  color: ['#4facfe', '#43e97b', '#f6d365', '#f5576c', '#a18cd1', '#00f2fe'],
}))
</script>
