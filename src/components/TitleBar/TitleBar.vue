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
  font-size: 38px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 8px;
  text-shadow: 0 0 24px rgba(59, 158, 255, 0.4);
  white-space: nowrap;
}

.title-bar__subtitle {
  font-size: 16px;
  color: var(--text-secondary);
  letter-spacing: 6px;
  margin-top: 0;
}

/* 卷轴风格装饰线 */
.title-bar__line {
  flex: 1;
  height: 2px;
  max-width: 280px;
  position: relative;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(212, 168, 83, 0.5),
    var(--color-primary),
    var(--color-secondary),
    var(--color-primary),
    rgba(212, 168, 83, 0.5),
    transparent
  );
}

/* 卷轴末端圆点 */
.title-bar__line::before {
  content: '';
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 5px;
  height: 5px;
  background: var(--color-gold);
  border-radius: 50%;
  box-shadow: 0 0 6px rgba(212, 168, 83, 0.6);
}

.title-bar__line:first-child::before {
  right: 0;
}

.title-bar__line:last-child::before {
  left: 0;
}

.title-bar__time {
  position: absolute;
  right: var(--gap-xl);
  bottom: var(--gap-xs);
  font-size: 17px;
  color: var(--text-secondary);
  font-family: 'DIN', monospace;
  letter-spacing: 2px;
}
</style>
