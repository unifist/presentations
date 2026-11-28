import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Alt from '../template/components/Alt.vue'

test('Alt', () => {
  const alt = mount(Alt, { slots: { default: 'Diagram: two timelines.' } })

  expect(alt.classes()).toContain('unum-alt')
  expect(alt.text()).toBe('Diagram: two timelines.')
})
