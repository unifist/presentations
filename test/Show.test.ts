import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Show from '../template/components/Show.vue'

test('Show', () => {
  const shown = mount(Show, { props: { at: 0.6, until: 6 }, slots: { default: 'timed' } })

  expect(shown.text()).toBe('timed')
  expect((shown.element as HTMLElement).style.animation).toBe(
    'fadeIn 0.8s ease-out 0.6s both, fadeOut 0.6s ease-in 6s forwards'
  )
  expect((mount(Show).element as HTMLElement).style.animation).toBe('')
})
