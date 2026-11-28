import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Sources from '../template/components/Sources.vue'

test('Sources', () => {
  const sources = mount(Sources, { props: { items: [['Fire', '— Wrangham, *Catching Fire*.'], ['Writing', '— Houston.']] } })

  expect(sources.findAll('strong').map(name => name.text())).toEqual(['Fire', 'Writing'])
  expect(sources.find('em').text()).toBe('Catching Fire')
})
