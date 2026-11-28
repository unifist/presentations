import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test, vi } from 'vitest'
import { main } from '../template/cli'

test('main', () => {
  const root = mkdtempSync(join(tmpdir(), 'decks-'))

  for (const name of ['one', 'sample']) {
    mkdirSync(join(root, 'decks', name), { recursive: true })
    writeFileSync(join(root, 'decks', name, 'deck.json'), JSON.stringify({ title: name, slides: [{ title: name }] }))
  }

  const run = vi.fn((_: string[]) => 0)
  const slides = (name: string) => join(root, 'build', name, 'slides.md')

  // Every deck is built into dist
  expect(main(['dist'], root, run)).toBe(0)
  expect(run.mock.calls.map(([args]) => args)).toEqual(
    ['one', 'sample'].map(name => ['build', slides(name), '--out', join(root, 'dist', name)])
  )

  // The first to fail stops it
  run.mockClear().mockReturnValueOnce(2)

  expect(main(['dist'], root, run)).toBe(2)
  expect(run).toHaveBeenCalledTimes(1)

  // One is served, the sample unless another is named
  const watcher = { close: vi.fn() }
  const watching = vi.fn(() => watcher)
  run.mockClear()

  expect(main(['serve'], root, run, watching as never)).toBe(0)
  expect(main(['serve', 'one'], root, run, watching as never)).toBe(0)
  expect(run.mock.calls.map(([args]) => args)).toEqual(
    ['sample', 'one'].map(name => ['--remote', '--port', '3030', slides(name)])
  )
  expect(watching.mock.calls).toEqual([['sample', root], ['one', root]])
  expect(watcher.close).toHaveBeenCalledTimes(2)

  expect(() => main(['serve', 'nope'], root, run)).toThrow('nope')

  rmSync(root, { recursive: true, force: true })
})
