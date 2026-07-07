<template>
  <div class="bottom-panel">
    <!-- HUD 状态指示 -->
    <div class="bottom-panel__status">
      <span class="bottom-panel__dot"></span>
      <span class="bottom-panel__label">实时流水</span>
    </div>
    <div class="bottom-panel__marquee">
      <div class="bottom-panel__track" :style="{ animationDuration: `${duration}s` }">
        <span
          v-for="tx in transactions"
          :key="tx.id"
          class="bottom-panel__item"
        >
          <span class="bottom-panel__time">{{ tx.time }}</span>
          <span class="bottom-panel__user">{{ tx.user }}</span>
          <span class="bottom-panel__action">下单</span>
          <span class="bottom-panel__amount">¥{{ tx.amount.toLocaleString('zh-CN') }}</span>
          <span class="bottom-panel__location">{{ tx.location }}</span>
        </span>
        <!-- 重复一份实现无缝滚动 -->
        <span
          v-for="tx in transactions"
          :key="`dup-${tx.id}`"
          class="bottom-panel__item"
        >
          <span class="bottom-panel__time">{{ tx.time }}</span>
          <span class="bottom-panel__user">{{ tx.user }}</span>
          <span class="bottom-panel__action">下单</span>
          <span class="bottom-panel__amount">¥{{ tx.amount.toLocaleString('zh-CN') }}</span>
          <span class="bottom-panel__location">{{ tx.location }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import type { TransactionRecord } from '@/types/data'
import { generateTransaction } from '../../../mock'

const transactions = ref<TransactionRecord[]>([])
const duration = ref(30)

// 初始化生成 15 条
for (let i = 0; i < 15; i++) {
  transactions.value.push(generateTransaction())
}

let timer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  // 每 3 秒新增一条
  timer = setInterval(() => {
    transactions.value.push(generateTransaction())
    // 保留最近 20 条
    if (transactions.value.length > 20) {
      transactions.value = transactions.value.slice(-20)
    }
    // 动态调整速度
    duration.value = Math.max(15, 30 - transactions.value.length * 0.5)
  }, 3000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.bottom-panel {
  grid-area: bottom;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 0 var(--gap-lg);
  border-top: 1px solid var(--border-color);
  margin: 0 var(--gap-md);
  background: linear-gradient(180deg, rgba(59,158,255,0.04), transparent);
}

/* HUD 状态指示 */
.bottom-panel__status {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding-right: var(--gap-md);
  border-right: 1px solid var(--border-color);
  margin-right: var(--gap-md);
}

.bottom-panel__dot {
  width: 6px;
  height: 6px;
  background: var(--color-jade);
  border-radius: 50%;
  box-shadow: 0 0 6px var(--color-jade);
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.bottom-panel__label {
  font-size: 11px;
  color: var(--text-secondary);
  letter-spacing: 2px;
}

.bottom-panel__marquee {
  width: 100%;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, black 5%, black 95%, transparent);
}

.bottom-panel__track {
  display: flex;
  gap: var(--gap-xl);
  white-space: nowrap;
  animation: scroll linear infinite;
}

@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.bottom-panel__item {
  display: inline-flex;
  gap: var(--gap-sm);
  font-size: var(--font-xs);
  color: var(--text-secondary);
  flex-shrink: 0;
}

.bottom-panel__time {
  color: var(--color-primary);
  font-family: monospace;
}

.bottom-panel__user {
  color: var(--text-muted);
}

.bottom-panel__amount {
  color: var(--color-warning);
  font-family: monospace;
  font-weight: 600;
}

.bottom-panel__location {
  color: var(--text-muted);
}
</style>
