import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BarChart from '../BarChart.vue'
import type { SalesData } from '@/types/data'

const mockData: SalesData[] = [
  { date: '2025-07', amount: 108000, category: '线上', growth: 12.5 },
  { date: '2025-08', amount: 115000, category: '线上', growth: 13.3 },
]

describe('BarChart', () => {
  it('正确渲染组件', () => {
    const wrapper = mount(BarChart, {
      props: { data: mockData },
    })
    expect(wrapper.exists()).toBe(true)
  })

  it('loading 时传递 loading prop', () => {
    const wrapper = mount(BarChart, {
      props: { data: mockData, loading: true },
    })
    expect(wrapper.props('loading')).toBe(true)
  })

  it('error 时传递 error prop', () => {
    const wrapper = mount(BarChart, {
      props: { data: mockData, error: '数据加载失败' },
    })
    expect(wrapper.props('error')).toBe('数据加载失败')
  })
})
