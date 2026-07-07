<template>
  <div class="border-box" :style="{ width, height }">
    <!-- 卷轴式上边框 -->
    <div class="border-box__header">
      <span class="border-box__scroll border-box__scroll--left"></span>
      <span class="border-box__title">{{ title }}</span>
      <span class="border-box__scroll border-box__scroll--right"></span>
    </div>
    <div class="border-box__body">
      <slot />
    </div>
    <!-- 窗棂四角 -->
    <span class="border-box__lattice border-box__lattice--tl"></span>
    <span class="border-box__lattice border-box__lattice--tr"></span>
    <span class="border-box__lattice border-box__lattice--bl"></span>
    <span class="border-box__lattice border-box__lattice--br"></span>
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
  border-radius: var(--radius-sm);
  padding: 6px 8px;
  box-shadow: var(--shadow-card);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  /* 磨砂玻璃质感 */
  backdrop-filter: blur(4px);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.3s ease,
              border-color 0.3s ease;
}

.border-box:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow);
  border-color: var(--border-glow);
}

/* 标题栏 — 卷轴风格 */
.border-box__header {
  display: flex;
  align-items: center;
  gap: var(--gap-xs);
  margin-bottom: 4px;
  padding-bottom: 3px;
  flex-shrink: 0;
  border-bottom: 1px solid var(--border-color);
}

.border-box__scroll {
  width: 18px;
  height: 8px;
  flex-shrink: 0;
  background:
    linear-gradient(90deg, rgba(212,168,83,0.4), rgba(212,168,83,0.15)) no-repeat center / 100% 1px,
    linear-gradient(90deg, rgba(212,168,83,0.3), transparent) no-repeat center / 6px 6px;
}

.border-box__scroll--left {
  border-radius: 2px 0 0 2px;
}

.border-box__scroll--right {
  border-radius: 0 2px 2px 0;
  transform: scaleX(-1);
}

.border-box__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-ice);
  white-space: nowrap;
  letter-spacing: 2px;
}

.border-box__body {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
}

/* 窗棂四角 — 双层 L 形 + 内点 */
.border-box__lattice {
  position: absolute;
  width: 16px;
  height: 16px;
  pointer-events: none;
  z-index: 0;
}

.border-box__lattice::before,
.border-box__lattice::after {
  content: '';
  position: absolute;
}

/* 外层 L */
.border-box__lattice::before {
  width: 14px;
  height: 14px;
}

/* 内层点 */
.border-box__lattice::after {
  width: 3px;
  height: 3px;
  background: var(--color-gold);
  border-radius: 50%;
  opacity: 0.6;
}

/* 左上 */
.border-box__lattice--tl { top: 0; left: 0; }
.border-box__lattice--tl::before {
  top: 0; left: 0;
  border-top: 1px solid var(--border-glow);
  border-left: 1px solid var(--border-glow);
}
.border-box__lattice--tl::after {
  top: 14px; left: 14px;
}

/* 右上 */
.border-box__lattice--tr { top: 0; right: 0; }
.border-box__lattice--tr::before {
  top: 0; right: 0;
  border-top: 1px solid var(--border-glow);
  border-right: 1px solid var(--border-glow);
}
.border-box__lattice--tr::after {
  top: 14px; right: 14px;
}

/* 左下 */
.border-box__lattice--bl { bottom: 0; left: 0; }
.border-box__lattice--bl::before {
  bottom: 0; left: 0;
  border-bottom: 1px solid var(--border-glow);
  border-left: 1px solid var(--border-glow);
}
.border-box__lattice--bl::after {
  bottom: 14px; left: 14px;
}

/* 右下 */
.border-box__lattice--br { bottom: 0; right: 0; }
.border-box__lattice--br::before {
  bottom: 0; right: 0;
  border-bottom: 1px solid var(--border-glow);
  border-right: 1px solid var(--border-glow);
}
.border-box__lattice--br::after {
  bottom: 14px; right: 14px;
}
</style>
