import { describe, it, expect } from 'vitest'
import { formatNumber, formatCurrency, formatPercent, formatTime, padZero } from '../format'

describe('formatNumber', () => {
  it('小于 1000 直接返回字符串', () => {
    expect(formatNumber(500)).toBe('500')
  })

  it('1万以上显示万', () => {
    expect(formatNumber(128000)).toBe('12.8万')
  })

  it('1亿以上显示亿', () => {
    expect(formatNumber(150000000)).toBe('1.5亿')
  })

  it('千位使用逗号分隔', () => {
    expect(formatNumber(5000)).toBe('5,000')
  })
})

describe('formatCurrency', () => {
  it('正常金额格式化', () => {
    expect(formatCurrency(128000)).toBe('¥128,000')
  })

  it('零元', () => {
    expect(formatCurrency(0)).toBe('¥0')
  })

  it('大额金额', () => {
    expect(formatCurrency(1000000)).toBe('¥1,000,000')
  })
})

describe('formatPercent', () => {
  it('正数带加号', () => {
    expect(formatPercent(12.5)).toBe('+12.5%')
  })

  it('负数带减号', () => {
    expect(formatPercent(-3)).toBe('-3.0%')
  })

  it('零不带符号', () => {
    expect(formatPercent(0)).toBe('0.0%')
  })
})

describe('formatTime', () => {
  it('正确格式化时间戳', () => {
    const ts = new Date('2025-07-07 14:30:00').getTime()
    expect(formatTime(ts)).toBe('2025-07-07 14:30:00')
  })
})

describe('padZero', () => {
  it('小于10补零', () => {
    expect(padZero(5)).toBe('05')
  })

  it('大于等于10不补', () => {
    expect(padZero(12)).toBe('12')
  })

  it('边界值9', () => {
    expect(padZero(9)).toBe('09')
  })
})
