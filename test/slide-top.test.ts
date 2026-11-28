import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import SlideTop from '../template/slide-top.vue'

function slide($page: number) {
  return mount(SlideTop, { global: { mocks: { $page, $slidev: { configs: { title: 'Sample Deck' } } } } })
}

test('slide-top', () => {
  // The cover already says the title
  expect(slide(1).find('.label').exists()).toBe(false)

  expect(slide(2).find('.label').text()).toBe('Sample Deck')
})
