import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StatCard from '../StatCard.vue'

describe('StatCard', () => {
  it('正确渲染 label 和 value', () => {
    const wrapper = mount(StatCard, {
      props: { label: '总销售额', value: 128000 },
    })
    expect(wrapper.text()).toContain('总销售额')
    expect(wrapper.text()).toContain('12.8万')
  })

  it('趋势为正时显示绿色箭头', () => {
    const wrapper = mount(StatCard, {
      props: { label: '总销售额', value: 100, trend: 12.5 },
    })
    expect(wrapper.find('.stat-card__trend--up').exists()).toBe(true)
    expect(wrapper.text()).toContain('↑')
  })

  it('趋势为负时显示红色箭头', () => {
    const wrapper = mount(StatCard, {
      props: { label: '转化率', value: 100, trend: -3.2 },
    })
    expect(wrapper.find('.stat-card__trend--down').exists()).toBe(true)
    expect(wrapper.text()).toContain('↓')
  })

  it('loading 时显示骨架屏', () => {
    const wrapper = mount(StatCard, {
      props: { label: '测试', value: 0, loading: true },
    })
    expect(wrapper.find('.stat-card__skeleton').exists()).toBe(true)
  })
})
