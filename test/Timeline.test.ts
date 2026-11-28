import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Timeline from '../decks/logical-flow/components/Timeline.vue'

const style = (element: Element) => (element as HTMLElement).style

test('Timeline', () => {
  const timeline = mount(Timeline, {
    props: {
      y: 290,
      rows: [
        {
          title: 'Without', at: 0.8, total: '9 steps', totalAt: 3.6,
          parts: [['Attempt', 168, 'muted', 1, 0.6], ['', 22, 'orange', 1.7, 0.6]]
        },
        { title: 'With', at: 4.6, parts: [['Act', 56, 'orange', 5, 0.6, 5]], total: '2 steps', totalAt: 6 }
      ]
    },
    slots: { default: '<p>note</p>' }
  })

  expect(style(timeline.element).top).toBe('290px')
  expect(timeline.findAll('.timeline-title').map(title => title.text())).toEqual(['Without', 'With'])
  expect(timeline.findAll('.timeline-total').map(total => total.text())).toEqual(['9 steps', '2 steps'])

  const parts = timeline.findAll('.timeline-part')

  expect(parts.map(part => part.text())).toEqual(['Attempt', '', 'Act'])
  expect(style(parts[0].element).width).toBe('168px')
  expect(style(parts[0].element).background).toBe('var(--unum-muted)')
  expect(style(parts[0].element).animation).toBe('wipe 0.6s ease-out 1s both')

  // A narrow part can pull its text in
  expect(style(parts[2].element).paddingLeft).toBe('5px')
  expect(timeline.find('p').text()).toBe('note')
})
