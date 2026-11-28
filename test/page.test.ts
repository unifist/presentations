import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Page from '../template/layouts/page.vue'

test('page', () => {
  const slide = { title: 'Title', blocks: ['A line'] }
  const draw = ($page: number) => mount(Page, { props: { slide }, global: { mocks: { $page } } })

  expect(draw(1).classes()).toEqual(['slidev-layout', 'cover', 'long'])

  const second = draw(2)

  expect(second.classes()).toEqual(['slidev-layout', 'default'])
  expect(second.find('h1').text()).toBe('Title')
  expect(second.find('p').text()).toBe('A line')
})
