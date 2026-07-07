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

// 品类 → 颜色映射
const categoryColorMap: Record<string, string> = {
  '线上': '#58b4ff',
  '线下': '#1dd8e8',
  '渠道': '#e0b860',
  '海外': '#5eea8e',
}

const total = computed(() => props.data.reduce((sum, d) => sum + d.amount, 0))

const chartOption = computed<EChartsOption>(() => ({
    animationDuration: 800,
    animationEasing: 'cubicOut',
    animationDelay: (idx: number) => idx * 50,

  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(18,42,82,0.95)',
    borderColor: '#58b4ff',
    textStyle: { color: '#f2f5fb', fontSize: 13  , fontFamily: 'Alibaba PuHuiTi 2.0' },
    formatter: (p: { marker: string; name: string; value: number; percent: number }) =>
      `${p.marker} ${p.name}：${formatNumber(p.value)} (${p.percent}%)`,
  },
  legend: {
    orient: 'vertical',
    right: '5%',
    top: 'center',
    textStyle: { color: '#bcc8d8', fontSize: 13, fontFamily: 'Alibaba PuHuiTi 2.0' },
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
        itemStyle: { color: categoryColorMap[d.category] },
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
        fill: '#f2f5fb',
        fontSize: 13,
        lineHeight: 20,
      },
    },
  ],
  color: ['#58b4ff', '#1dd8e8', '#e0b860', '#5eea8e', '#6ef0dc', '#e57373'],
}))
</script>
