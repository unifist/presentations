import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Legend from '../template/components/Legend.vue'

test('Legend', () => {
  const legend = mount(Legend, { props: { items: [['blue', 'Hardware'], ['muted', 'Other']], at: 0.4 } })

  expect(legend.findAll('.unum-key').map(key => key.text())).toEqual(['Hardware', 'Other'])
  expect(legend.findAll('i').map(swatch => swatch.attributes('style'))).toEqual([
    'background: var(--unum-blue);', 'background: var(--unum-muted);'
  ])
  expect((legend.element as HTMLElement).style.animation).toBe('fadeIn 0.8s ease-out 0.4s both')

  const wide = mount(Legend, { props: { items: [['dim', 'Trip', '28']] } })

  expect(wide.find('i').attributes('style')).toBe('background: var(--unum-dim); width: 28px;')
})
