import { expect, test } from 'vitest'
import { fade, motion } from '../template/lib/motion'

test('motion', () => {
  expect(motion('wipe', 1.6, 11)).toBe('wipe 1.6s ease-out 11s both')

  // Times that are sums come out clean
  expect(motion('growUp', 0.5, 5.1 * 3)).toBe('growUp 0.5s ease-out 15.3s both')
})

test('fade', () => {
  expect(fade(0.6)).toBe('fadeIn 0.8s ease-out 0.6s both')
  expect(fade(0.6, 6)).toBe('fadeIn 0.8s ease-out 0.6s both, fadeOut 0.6s ease-in 6s forwards')
  expect(fade(0.5, 4.3, 0.3, 0.2)).toBe('fadeIn 0.3s ease-out 0.5s both, fadeOut 0.2s ease-in 4.3s forwards')

  // Without a time in, it is there from the start
  expect(fade(undefined, 6)).toBe('fadeOut 0.6s ease-in 6s forwards')
  expect(fade()).toBe('')
})
