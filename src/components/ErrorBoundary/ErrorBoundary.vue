<template>
  <div v-if="hasError" class="error-boundary">
    <div class="error-boundary__icon">⚠️</div>
    <p class="error-boundary__title">组件渲染异常</p>
    <p class="error-boundary__message">{{ error?.message ?? '未知错误' }}</p>
    <button class="error-boundary__retry" @click="retry">重试</button>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'
import { createLogger } from '@/core/logger'

const log = createLogger('ErrorBoundary')

const hasError = ref(false)
const error = ref<Error | null>(null)

onErrorCaptured((err) => {
  hasError.value = true
  error.value = err instanceof Error ? err : new Error(String(err))
  log.error('ErrorBoundary 捕获异常', { message: error.value.message })
  return false // 阻止向上冒泡
})

function retry(): void {
  hasError.value = false
  error.value = null
  log.info('ErrorBoundary 重试')
}
</script>

<style scoped>
.error-boundary {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--gap-xl);
  background: var(--bg-card);
  border: 1px solid var(--color-danger);
  border-radius: var(--radius-md);
  min-height: 120px;
}

.error-boundary__icon {
  font-size: 32px;
  margin-bottom: var(--gap-sm);
}

.error-boundary__title {
  font-size: var(--font-base);
  color: var(--color-danger);
  font-weight: 600;
}

.error-boundary__message {
  font-size: var(--font-xs);
  color: var(--text-muted);
  margin-top: var(--gap-xs);
}

.error-boundary__retry {
  margin-top: var(--gap-md);
  padding: var(--gap-xs) var(--gap-lg);
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-sm);
  color: var(--color-primary);
  font-size: var(--font-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.error-boundary__retry:hover {
  background: rgba(79, 172, 254, 0.15);
}
</style>
