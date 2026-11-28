import { expect, test } from 'vitest'
import { counts } from '../decks/logical-flow/lib/counter'

test('counts', () => {
  // The first ones are what's there to start, then each time anything comes or goes is a new count
  expect(counts([[0.5, 9.8], [0.5, 9.8], [0.5]], 3, 0.5)).toEqual([[3, 0.5, 9.8], [1, 9.8, undefined]])
  expect(counts([[9.5], [10]], 0, 6.2)).toEqual([[0, 6.2, 9.5], [1, 9.5, 10], [2, 10, undefined]])
  expect(counts([[0.8], [0.86, 7]], 2, 0.8)).toEqual([[2, 0.8, 7], [1, 7, undefined]])
})
