import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Facts from '../template/components/Facts.vue'

test('Facts', () => {
  const facts = mount(Facts, { props: { items: [['Food', 'More of it.'], ['The tax', 'Owned.', 'red']] } })

  expect(facts.findAll('.fact-heading').map(heading => heading.text())).toEqual(['Food', 'The tax'])
  expect(facts.findAll('.fact-text').map(text => text.text())).toEqual(['More of it.', 'Owned.'])
  expect(facts.findAll('.fact')[1].classes()).toContain('red')
})
