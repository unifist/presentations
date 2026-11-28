import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import SlideTop from '../template/slide-top.vue'

function slide($page: number, label?: string) {
  const mocks = { $page, $frontmatter: { slide: { label } }, $slidev: { configs: { title: 'Sample Deck' } } }

  return mount(SlideTop, { global: { mocks } })
}

test('slide-top', () => {
  // The cover already says the title
  expect(slide(1).find('.label').exists()).toBe(false)

  expect(slide(2).find('.label').text()).toBe('Sample Deck')

  // A Slide with its own label shows that instead, even the cover
  expect(slide(2, 'Method').find('.label').text()).toBe('Method')
  expect(slide(1, 'A talk').find('.label').text()).toBe('A talk')
})
