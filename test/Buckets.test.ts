import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Buckets from '../decks/logical-flow/components/Buckets.vue'

const style = (element: Element) => (element as HTMLElement).style

test('Buckets', () => {
  const buckets = mount(Buckets, {
    props: {
      base: 470,
      buckets: [
        { name: 'Spark Bucket', x: 80, color: 'red', at: 0.5, items: [[0.5], [0.5]] },
        {
          name: 'Goal Bucket', x: 360, color: 'yellow', at: 0.5, nameAt: 6.2, items: [[0.5, 4.9], [0.5, 4.3]],
          action: { name: 'Goal Action', at: 3.5, dim: 9.1 }
        },
        { name: 'Filling', x: 500, color: 'yellow', at: 6.2, items: [[9.5]], initial: 0 }
      ]
    }
  })

  // Items stack up from the base, ten high each
  expect(buckets.findAll('.bucket-item').slice(0, 2).map(item => [style(item.element).left, style(item.element).top])).toEqual([
    ['80px', '460px'], ['80px', '450px']
  ])
  expect(style(buckets.findAll('.bucket-item')[2].element).animation).toBe(
    'fadeIn 0.3s ease-out 0.5s both, fadeOut 0.3s ease-in 4.9s forwards'
  )

  // The count rides on top of the stack
  expect(buckets.findAll('.bucket-count').map(count => [count.text(), style(count.element).top])).toEqual([
    ['2', '412px'], ['2', '412px'], ['1', '422px'], ['0', '432px'], ['0', '432px'], ['1', '422px']
  ])
  expect(style(buckets.findAll('.bucket-count')[1].element).animation).toBe(
    'fadeIn 0.3s ease-out 0.5s both, fadeOut 0.2s ease-in 4.3s forwards'
  )

  const names = buckets.findAll('.bucket-name')

  expect(names.map(name => [name.text(), style(name.element).top, style(name.element).animation])).toEqual([
    ['Spark Bucket', '480px', ''], ['Goal Bucket', '480px', 'fadeIn 0.8s ease-out 6.2s both'], ['Filling', '480px', '']
  ])

  // An Action sits under its Bucket and flashes each time it takes something out
  expect(buckets.find('.bucket-action-name').text()).toBe('Goal Action')
  expect(style(buckets.find('.bucket-action').element).left).toBe('384px')
  expect(style(buckets.find('.bucket-action').element).animation).toBe(
    'fadeIn 0.6s ease-out 3.5s both, rodDim 0.8s ease-out 9.1s forwards'
  )
  expect(style(buckets.find('.bucket-flash').element).animation).toBe(
    'rodFlash 0.4s ease-out 4.3s, rodFlash 0.4s ease-out 4.9s'
  )
})
