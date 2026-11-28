import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Numbered from '../template/components/Numbered.vue'

test('Numbered', () => {
  const numbered = mount(Numbered, { props: { items: [['01', 'Stone Tools'], ['02', 'Fire']] } })

  expect(numbered.findAll('.number').map(number => number.text())).toEqual(['01', '02'])
  expect(numbered.findAll('.numbered-name').map(name => name.text())).toEqual(['Stone Tools', 'Fire'])
})
