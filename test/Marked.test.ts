import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Marked from '../template/components/Marked.vue'

test('Marked', () => {
  const marked = mount(Marked, { props: { text: 'In *Nature* (1997)' } })

  expect(marked.find('em').text()).toBe('Nature')
  expect(marked.element.textContent).toBe('In Nature (1997)')
})
