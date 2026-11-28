import { expect, test } from 'vitest'
import { position } from '../template/lib/position'

test('position', () => {
  // The center is the origin and y goes up
  expect(position(0, 0)).toEqual({ left: '50%', top: '50%' })
  expect(position(0, 1)).toEqual({ left: '50%', top: '0%' })
  expect(position(0, -1)).toEqual({ left: '50%', top: '100%' })

  // x is in the same units as y, so the sides are at 16/9
  expect(position(16 / 9, 0)).toEqual({ left: '100%', top: '50%' })
  expect(position(-16 / 9, 0)).toEqual({ left: '0%', top: '50%' })
  expect(position(8 / 9, -0.5)).toEqual({ left: '75%', top: '75%' })
})
