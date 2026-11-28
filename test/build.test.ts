import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { build, names, watch } from '../template/lib/build'

let root = ''

function save(name: string, content: string) {
  mkdirSync(join(root, 'decks', name), { recursive: true })
  writeFileSync(join(root, 'decks', name, 'deck.json'), content)
}

const deck = (title: string) => JSON.stringify({ title, slides: [{ title }] })

beforeEach(() => { root = mkdtempSync(join(tmpdir(), 'decks-')) })

afterEach(() => { rmSync(root, { recursive: true, force: true }) })

test('names', () => {
  save('two', deck('Two'))
  save('one', deck('One'))
  mkdirSync(join(root, 'decks', 'empty'))

  expect(names(root)).toEqual(['one', 'two'])
})

test('build', () => {
  save('mine', deck('Mine'))

  const path = build('mine', root)

  expect(path).toBe(join(root, 'build', 'mine', 'slides.md'))
  expect(readFileSync(path, 'utf-8')).toContain('title: "Mine"')
})

test('watch', async () => {
  save('mine', deck('Before'))
  const path = build('mine', root)
  const log = vi.spyOn(console, 'error').mockImplementation(() => {})
  const watcher = watch('mine', root, 20)

  // A file that doesn't read yet is reported and left, and the last good build stays
  save('mine', '{ "title": ')
  await vi.waitFor(() => expect(log).toHaveBeenCalled())

  expect(readFileSync(path, 'utf-8')).toContain('Before')

  save('mine', deck('After'))
  await vi.waitFor(() => expect(readFileSync(path, 'utf-8')).toContain('After'))

  watcher.close()
  log.mockRestore()
})
