<template>
  <div class="left-panel">
    <BorderBox title="核心指标">
      <div class="stat-row">
        <StatCard
          label="总销售额"
          :value="dataStore.snapshot?.totalSales ?? 0"
          unit="元"
          :trend="dataStore.snapshot?.salesTrend"
          icon="💰"
          :loading="dataStore.loading"
          accent-color="#e0b860"
        />
        <GaugeChart
          :value="dataStore.snapshot?.totalOrders ?? 0"
          :max="10000"
          name="订单完成"
          :loading="dataStore.loading"
          :error="dataStore.error"
        />
      </div>
    </BorderBox>

    <BorderBox title="转化漏斗">
      <FunnelChart :data="funnelData" :loading="dataStore.loading" :error="dataStore.error" />
    </BorderBox>

    <BorderBox title="品类占比">
      <PieChart :data="dataStore.salesData" :loading="dataStore.loading" :error="dataStore.error" />
    </BorderBox>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { BorderBox } from '@/components/BorderBox'
import { StatCard } from '@/components/StatCard'
import { GaugeChart } from '@/charts/GaugeChart'
import { FunnelChart } from '@/charts/FunnelChart'
import { PieChart } from '@/charts/PieChart'
import { useDataStore } from '@/stores/data'

const dataStore = useDataStore()

const funnelData = computed(() => [
  { name: '浏览', value: 12800 },
  { name: '加购', value: 8200 },
  { name: '下单', value: dataStore.snapshot?.totalOrders ?? 8500 },
  { name: '支付', value: Math.round((dataStore.snapshot?.totalOrders ?? 8500) * 0.85) },
])
</script>

<style scoped>
.left-panel {
  grid-area: left;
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
