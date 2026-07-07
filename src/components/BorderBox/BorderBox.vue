<template>
  <div class="border-box" :style="{ width, height }">
    <div class="border-box__header">
      <span class="border-box__decorate"></span>
      <span class="border-box__title">{{ title }}</span>
      <span class="border-box__decorate border-box__decorate--right"></span>
    </div>
    <div class="border-box__body">
      <slot />
    </div>
    <!-- 四角装饰 -->
    <span class="border-box__corner border-box__corner--tl"></span>
    <span class="border-box__corner border-box__corner--tr"></span>
    <span class="border-box__corner border-box__corner--bl"></span>
    <span class="border-box__corner border-box__corner--br"></span>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    width?: string
    height?: string
  }>(),
  {
    width: '100%',
    height: '100%',
  },
)
</script>

<style scoped>
.border-box {
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 6px 8px;
  box-shadow: var(--shadow-card);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.border-box__header {
  display: flex;
  align-items: center;
  gap: var(--gap-sm);
  margin-bottom: 4px;
  padding-bottom: 2px;
  flex-shrink: 0;
  border-bottom: 1px solid var(--border-color);
}

.border-box__decorate {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, var(--color-primary), transparent);
}

.border-box__decorate--right {
  background: linear-gradient(270deg, var(--color-primary), transparent);
}

.border-box__title {
  font-size: var(--font-xs);
  font-weight: 600;
  color: var(--color-primary);
  white-space: nowrap;
  text-shadow: 0 0 10px rgba(79, 172, 254, 0.5);
}

.border-box__body {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
}

/* 四角发光 */
.border-box__corner {
  position: absolute;
  width: 12px;
  height: 12px;
  pointer-events: none;
  z-index: 0;
}

.border-box__corner--tl {
  top: 0;
  left: 0;
  border-top: 2px solid var(--border-glow);
  border-left: 2px solid var(--border-glow);
}

.border-box__corner--tr {
  top: 0;
  right: 0;
  border-top: 2px solid var(--border-glow);
  border-right: 2px solid var(--border-glow);
}

.border-box__corner--bl {
  bottom: 0;
  left: 0;
  border-bottom: 2px solid var(--border-glow);
  border-left: 2px solid var(--border-glow);
}

.border-box__corner--br {
  bottom: 0;
  right: 0;
  border-bottom: 2px solid var(--border-glow);
  border-right: 2px solid var(--border-glow);
}
</style>
