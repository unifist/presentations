import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Change from '../template/components/Change.vue'

test('Change', () => {
  const change = mount(Change, { props: { heading: 'Cost', before: '$5.83', after: '$0.16', text: 'Per ton.' } })

  expect(change.find('.fact-heading').text()).toBe('Cost')
  expect(change.findAll('.change-figures > *').map(part => part.text())).toEqual(['$5.83', '→', '$0.16'])
  expect(change.find('.fact-text').text()).toBe('Per ton.')
})
