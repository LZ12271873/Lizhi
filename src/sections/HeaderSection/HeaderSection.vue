<template>
  <div class="header-section">
    <TitleBar :title="store.config.title" :subtitle="store.config.subtitle" :current-time="store.currentTime" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { TitleBar } from '@/components/TitleBar'
import { useDashboardStore } from '@/stores/dashboard'

const store = useDashboardStore()

onMounted(() => {
  store.startClock()
})

onBeforeUnmount(() => {
  store.stopClock()
})
</script>

<style scoped>
.header-section {
  grid-area: header;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
