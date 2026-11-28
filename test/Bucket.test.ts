import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Bucket from '../decks/logical-flow/components/Bucket.vue'

test('Bucket', () => {
  const bucket = mount(Bucket, { props: { at: 9.4, x: 24, y: -12, pad: 10 }, slots: { default: 'inside' } })
  const { left, top, padding, animation } = (bucket.element as HTMLElement).style

  expect(bucket.text()).toBe('inside')
  expect([left, top, padding, animation]).toEqual(['24px', '-12px', '10px', 'fadeIn 0.8s ease-out 9.4s both'])

  const plain = mount(Bucket).element as HTMLElement

  expect([plain.style.left, plain.style.top, plain.style.padding]).toEqual(['10px', '-10px', '8px'])
})
