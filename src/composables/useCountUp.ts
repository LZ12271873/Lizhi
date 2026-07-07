import { ref, watch, onBeforeUnmount } from 'vue'

/**
 * 数字滚动递增动画
 * 当目标值变化时，从旧值平滑过渡到新值
 *
 * @param targetFn 返回目标值的 getter 函数
 * @param duration 动画时长（毫秒）
 * @param decimals 小数位数（0 = 整数滚动）
 */
export function useCountUp(
  targetFn: () => number,
  duration = 600,
  decimals = 0,
) {
  const displayValue = ref(targetFn())
  let animId: number | null = null

  function easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3)
  }

  function animate(from: number, to: number): void {
    if (animId) cancelAnimationFrame(animId)

    const start = performance.now()

    function step(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutCubic(progress)
      const current = from + (to - from) * eased

      displayValue.value = decimals > 0
        ? parseFloat(current.toFixed(decimals))
        : Math.round(current)

      if (progress < 1) {
        animId = requestAnimationFrame(step)
      } else {
        displayValue.value = to
      }
    }

    animId = requestAnimationFrame(step)
  }

  watch(
    targetFn,
    (newVal, oldVal) => {
      if (oldVal === undefined) {
        displayValue.value = newVal
        return
      }
      animate(oldVal, newVal)
    },
    { immediate: false },
  )

  onBeforeUnmount(() => {
    if (animId) cancelAnimationFrame(animId)
  })

  return { displayValue }
}
