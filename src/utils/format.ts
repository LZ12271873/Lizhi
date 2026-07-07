/**
 * 大数字格式化
 * @example formatNumber(128000) → "12.8万"
 */
export function formatNumber(n: number): string {
  if (n >= 1e8) {
    return (n / 1e8).toFixed(1) + '亿'
  }
  if (n >= 1e4) {
    return (n / 1e4).toFixed(1) + '万'
  }
  if (n >= 1e3) {
    return n.toLocaleString('zh-CN')
  }
  return String(n)
}

/**
 * 金额格式化
 * @example formatCurrency(128000) → "¥128,000"
 */
export function formatCurrency(n: number): string {
  return '¥' + n.toLocaleString('zh-CN', { maximumFractionDigits: 0 })
}

/**
 * 百分比格式化（带正负号）
 * @example formatPercent(0.125) → "+12.5%"
 * @example formatPercent(-0.03) → "-3.0%"
 */
export function formatPercent(n: number): string {
  const sign = n > 0 ? '+' : ''
  return `${sign}${n.toFixed(1)}%`
}

/**
 * 时间戳格式化
 * @example formatTime(1700000000000) → "2023-11-15 06:13:20"
 */
export function formatTime(ts: number): string {
  const d = new Date(ts)
  const y = d.getFullYear()
  const m = padZero(d.getMonth() + 1)
  const day = padZero(d.getDate())
  const h = padZero(d.getHours())
  const min = padZero(d.getMinutes())
  const s = padZero(d.getSeconds())
  return `${y}-${m}-${day} ${h}:${min}:${s}`
}

/**
 * 补零
 * @example padZero(5) → "05"
 */
export function padZero(n: number): string {
  return n < 10 ? `0${n}` : String(n)
}
