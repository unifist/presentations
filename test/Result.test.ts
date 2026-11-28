import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Result from '../theme/components/Result.vue'

const style = (element: Element) => (element as HTMLElement).style

test('Result', () => {
  const result = mount(Result, {
    props: { number: '61%', at: 26.5, takeaway: 'More done.', takeawayAt: 27.5, takeawayTop: 590 },
    slots: { default: 'less time' }
  })

  expect(result.find('.result strong').classes()).toContain('green')
  expect(result.find('.result').text()).toContain('less time')
  expect(style(result.find('.result').element).animation).toBe('fadeIn 0.8s ease-out 26.5s both')
  expect(result.find('.result-takeaway').text()).toBe('More done.')
  expect(style(result.find('.result-takeaway').element).top).toBe('590px')
  expect(style(result.find('.result-takeaway').element).left).toBe('620px')
  expect(style(result.find('.result-takeaway').element).width).toBe('600px')

  // A minor result sits wherever it's put, with no takeaway
  const minor = mount(Result, { props: { number: '+91%', color: 'red', minor: true, x: 660, y: 600 } })

  expect(minor.find('.result').classes()).toContain('minor')
  expect(minor.find('strong').classes()).toContain('red')
  expect(style(minor.find('.result').element).left).toBe('660px')
  expect(style(minor.find('.result').element).top).toBe('600px')
  expect(minor.find('.result-takeaway').exists()).toBe(false)

  // The takeaway sits level with the number unless moved
  const level = mount(Result, { props: { number: '1', takeaway: 'Yes.' } })

  expect(style(level.find('.result-takeaway').element).top).toBe('604px')
})
