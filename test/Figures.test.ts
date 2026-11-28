import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Figures from '../template/components/Figures.vue'

test('Figures', () => {
  const figures = mount(Figures, { props: { items: [['Safety', 'None', 'Nothing yet.'], ['Work', '~12–16', 'Worse.', 'red']] } })

  expect(figures.findAll('.figure-heading').map(heading => heading.text())).toEqual(['Safety', 'Work'])
  expect(figures.findAll('.figure').map(figure => figure.text())).toEqual(['None', '~12–16'])
  expect(figures.findAll('.figure-text').map(text => text.text())).toEqual(['Nothing yet.', 'Worse.'])
  expect(figures.findAll('.figure-column')[1].classes()).toContain('red')
  expect(figures.classes()).not.toContain('words')

  // Long words are set smaller, and a column can go without a heading
  const words = mount(Figures, { props: { items: [['', 'Coordinate', 'Agree.']] } })

  expect(words.classes()).toContain('words')
  expect(words.find('.figure-heading').exists()).toBe(false)
})
