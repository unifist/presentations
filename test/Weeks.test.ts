import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Weeks from '../template/components/Weeks.vue'

const style = (element: Element) => (element as HTMLElement).style
const places = (found: { element: Element }[]) =>
  found.map(({ element }) => [style(element).left, style(element).top, style(element).height])

test('Weeks', () => {
  const weeks = mount(Weeks, {
    props: { weeks: [['Week 1', 3, 1], ['Week 2', 0, 1.6]], gap: 140, note: 'Steps to search' }
  })

  // Ten regular Issues a week, ten high each, with the unsolved ones stacked on top
  expect(places(weeks.findAll('.week-regular'))).toEqual([['80px', '500px', '100px'], ['220px', '500px', '100px']])
  expect(places(weeks.findAll('.week-unsolved'))).toEqual([['80px', '470px', '30px']])
  expect(weeks.findAll('.week-regular').map(bar => bar.classes().includes('top'))).toEqual([false, true])

  // A search takes a step per Issue, plus the Solution
  expect(weeks.findAll('.week-steps').map(steps => [steps.text(), style(steps.element).top])).toEqual([
    ['14', '432px'], ['11', '462px']
  ])
  expect(style(weeks.find('.week-regular').element).animation).toBe('growUp 0.6s ease-out 1s both')
  expect(style(weeks.find('.week-unsolved').element).animation).toBe('growUp 0.5s ease-out 1.5s both')
  expect(style(weeks.find('.week-steps').element).animation).toBe('fadeIn 0.8s ease-out 1.8s both')
  expect(weeks.findAll('.week-name').map(name => name.text())).toEqual(['Week 1', 'Week 2'])
  expect(weeks.find('.week-note').text()).toBe('Steps to search')
  expect(weeks.find('.week-spark').exists()).toBe(false)

  // The Spark Bucket piles up beside the weeks, counting what's in it
  const spark = mount(Weeks, {
    props: { weeks: [], spark: { name: 'Spark Bucket', x: 920, grows: [[9, 2.8], [12, 3.4]] } }
  })

  expect(places(spark.findAll('.week-spark'))).toEqual([['920px', '510px', '90px'], ['920px', '480px', '30px']])
  expect(spark.findAll('.week-count').map(count => [count.text(), style(count.element).top, style(count.element).animation])).toEqual([
    ['9', '472px', 'fadeIn 0.4s ease-out 3.3s both, fadeOut 0.3s ease-in 3.4s forwards'],
    ['12', '442px', 'fadeIn 0.4s ease-out 3.9s both']
  ])
  expect(spark.find('.week-name').text()).toBe('Spark Bucket')
  expect(spark.find('.added').exists()).toBe(false)

  // A line marks where it was added
  const marked = mount(Weeks, {
    props: {
      weeks: [['Week 1', 3, 1], ['Week 2', 6, 1.6], ['Week 3', 9, 2.2], ['Week 4', 0, 3.4]],
      gap: 140,
      spark: { name: 'Spark Bucket', x: 920, grows: [], added: ['Added', 2.8] }
    }
  })

  expect([style(marked.find('.added-line').element).left, style(marked.find('.added').element).left]).toEqual(['477px', '489px'])
  expect(marked.find('.added').text()).toBe('Added')
  expect(style(marked.find('.added').element).animation).toBe('fadeIn 0.8s ease-out 2.8s both')
})
