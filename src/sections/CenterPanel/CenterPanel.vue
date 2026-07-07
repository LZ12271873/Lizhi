<template>
  <div class="center-panel">
    <BorderBox title="区域销售分布">
      <ScatterChart :data="dataStore.mapData" :loading="dataStore.loading" :error="dataStore.error" />
    </BorderBox>
  </div>
</template>

<script setup lang="ts">
import { BorderBox } from '@/components/BorderBox'
import { ScatterChart } from '@/charts/ScatterChart'
import { useDataStore } from '@/stores/data'

const dataStore = useDataStore()
</script>

<style scoped>
.center-panel {
  grid-area: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 6px;
}
</style>
