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
        <div class="liquid-wrap">
          <LiquidChart
            :value="dataStore.snapshot?.conversionRate ?? 0"
            name="转化率"
            :loading="dataStore.loading"
            :error="dataStore.error"
          />
          <span class="liquid-label">转化率</span>
        </div>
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
import { LiquidChart } from '@/charts/LiquidChart'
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

.liquid-wrap {
  position: relative;
  flex: 1;
  min-height: 0;
}

.liquid-label {
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 14px;
  color: var(--text-secondary);
  white-space: nowrap;
}
</style>
