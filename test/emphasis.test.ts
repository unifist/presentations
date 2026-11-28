import { expect, test } from 'vitest'
import { emphasized } from '../template/lib/emphasis'

test('emphasized', () => {
  // What's between asterisks is emphasized, like a book's title
  expect(emphasized('Semaw, *Nature* (1997)')).toEqual([['Semaw, ', false], ['Nature', true], [' (1997)', false]])
  expect(emphasized('*All*')).toEqual([['All', true]])
  expect(emphasized('Plain * alone')).toEqual([['Plain * alone', false]])
})
