import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Panel from '../decks/logical-flow/components/Panel.vue'

const animation = (panel: ReturnType<typeof mount>, selector: string) =>
  (panel.find(selector).element as HTMLElement).style.animation

test('Panel', () => {
  const panel = mount(Panel, {
    props: { x: 80, y: 256, heading: 'Search', at: 4, work: '10 to search', total: '11 steps', done: 6.35 },
    slots: { default: '<b>pile</b>' }
  })

  expect([(panel.element as HTMLElement).style.left, (panel.element as HTMLElement).style.top]).toEqual(['80px', '256px'])
  expect(panel.find('.panel-heading').text()).toBe('Search')
  expect(panel.find('b').text()).toBe('pile')
  expect(panel.find('.panel-work span').text()).toBe('10 to search')
  expect(panel.find('.panel-work .panel-total').text()).toBe('11 steps')
  expect(animation(panel, '.panel-work')).toBe('fadeIn 0.8s ease-out 6.35s both')

  // The big kind gives the total its own line and time
  const big = mount(Panel, {
    props: { x: 660, y: 250, heading: 'Bucket', at: 9.4, work: '3 to Bucket', total: '4 steps', done: 13.24, totalAt: 13.84 }
  })

  expect(big.classes()).toContain('big')
  expect(big.find('.panel-work .panel-total').exists()).toBe(false)
  expect(big.find('.panel-total').text()).toBe('4 steps')
  expect(animation(big, '.panel-total')).toBe('fadeIn 0.8s ease-out 13.84s both')
})
