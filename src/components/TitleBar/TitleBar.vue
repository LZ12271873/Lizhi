<template>
  <div class="title-bar">
    <div class="title-bar__line"></div>
    <div class="title-bar__center">
      <h1 class="title-bar__title">{{ title }}</h1>
      <p v-if="subtitle" class="title-bar__subtitle">{{ subtitle }}</p>
    </div>
    <div class="title-bar__line"></div>
    <div v-if="currentTime" class="title-bar__time">{{ currentTime }}</div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    currentTime?: string
  }>(),
  {
    subtitle: undefined,
    currentTime: undefined,
  },
)
</script>

<style scoped>
.title-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px var(--gap-xl);
  position: relative;
  width: 100%;
}

.title-bar__center {
  text-align: center;
  padding: 0 var(--gap-lg);
}

.title-bar__title {
  font-size: var(--font-xl);
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 6px;
  text-shadow: 0 0 30px rgba(79, 172, 254, 0.5);
  white-space: nowrap;
}

.title-bar__subtitle {
  font-size: var(--font-xs);
  color: var(--text-secondary);
  letter-spacing: 4px;
  margin-top: 0;
}

.title-bar__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-primary),
    var(--color-secondary),
    var(--color-primary),
    transparent
  );
  max-width: 300px;
}

.title-bar__time {
  position: absolute;
  right: var(--gap-xl);
  bottom: var(--gap-xs);
  font-size: var(--font-sm);
  color: var(--text-secondary);
  font-family: 'DIN', monospace;
  letter-spacing: 2px;
}
</style>
