import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import At from '../template/components/At.vue'

test('At', () => {
  const placed = mount(At, { props: { x: 16 / 9, y: 1 }, slots: { default: 'placed' } })
  const element = placed.element as HTMLElement

  expect(placed.classes()).toContain('unum-at')
  expect(placed.text()).toBe('placed')
  expect([element.style.left, element.style.top]).toEqual(['100%', '0%'])

  const centered = mount(At).element as HTMLElement

  expect([centered.style.left, centered.style.top]).toEqual(['50%', '50%'])
})
