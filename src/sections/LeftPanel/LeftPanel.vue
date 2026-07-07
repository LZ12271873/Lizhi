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
        <StatCard
          label="总订单数"
          :value="dataStore.snapshot?.totalOrders ?? 0"
          unit="单"
          :trend="dataStore.snapshot?.ordersTrend"
          icon="📦"
          :loading="dataStore.loading"
          accent-color="#58b4ff"
        />
      </div>
    </BorderBox>

    <BorderBox title="月度销售额">
      <BarChart :data="dataStore.salesData" :loading="dataStore.loading" :error="dataStore.error" />
    </BorderBox>

    <BorderBox title="品类占比">
      <PieChart :data="dataStore.salesData" :loading="dataStore.loading" :error="dataStore.error" />
    </BorderBox>
  </div>
</template>

<script setup lang="ts">
import { BorderBox } from '@/components/BorderBox'
import { StatCard } from '@/components/StatCard'
import { BarChart } from '@/charts/BarChart'
import { PieChart } from '@/charts/PieChart'
import { useDataStore } from '@/stores/data'

const dataStore = useDataStore()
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
