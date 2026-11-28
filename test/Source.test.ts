import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Source from '../template/components/Source.vue'

test('Source', () => {
  const source = mount(Source, { props: { text: 'Semaw, *Nature*.' } })

  expect(source.classes()).toContain('source')
  expect(source.find('em').text()).toBe('Nature')
})
