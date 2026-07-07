<template>
  <div class="right-panel">
    <BorderBox title="实时指标">
      <div class="stat-row">
        <StatCard
          label="在线用户"
          :value="dataStore.realtimeData?.onlineUsers ?? 0"
          unit="人"
          :trend="dataStore.snapshot?.usersTrend"
          icon="👤"
          :loading="dataStore.loading"
          accent-color="#6ef0dc"
        />
        <StatCard
          label="转化率"
          :value="dataStore.snapshot?.conversionRate ?? 0"
          unit="%"
          :trend="dataStore.snapshot?.conversionTrend"
          icon="📈"
          :loading="dataStore.loading"
          accent-color="#1dd8e8"
        />
      </div>
    </BorderBox>

    <BorderBox title="多维指标分析">
      <RadarChart
        :indicators="radarIndicators"
        :values="radarValues"
        name="当前周期"
        :loading="dataStore.loading"
        :error="dataStore.error"
      />
    </BorderBox>

    <BorderBox title="销售趋势">
      <LineChart :data="dataStore.salesData" :loading="dataStore.loading" :error="dataStore.error" />
    </BorderBox>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { BorderBox } from '@/components/BorderBox'
import { StatCard } from '@/components/StatCard'
import { RadarChart } from '@/charts/RadarChart'
import { LineChart } from '@/charts/LineChart'
import { useDataStore } from '@/stores/data'

const dataStore = useDataStore()

const radarIndicators = [
  { name: '销售额', max: 10 },
  { name: '订单量', max: 10 },
  { name: '用户数', max: 10 },
  { name: '转化率', max: 10 },
  { name: '客单价', max: 10 },
  { name: '复购率', max: 10 },
]

// 用 mapData 前6项模拟多维度指标
const radarValues = computed(() => {
  return dataStore.mapData.slice(0, 6).map((d) => (d.value / 10000) % 10)
})
</script>

<style scoped>
.right-panel {
  grid-area: right;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 6px;
  overflow-y: auto;
}

.stat-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 100%;
}

.stat-row > * {
  flex: 1;
}
</style>
