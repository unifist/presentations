import { readFileSync } from 'node:fs'
import { parse } from '@slidev/parser'
import { expect, test } from 'vitest'
import source from './fixtures/logical-flow.json'

// Words however they're marked up
function plain(text: string) {
  return text.replace(/<\/?[a-zA-Z][^>]*>/g, '').replace(/\*\*|&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
}

test('logical-flow', async () => {
  const path = 'decks/logical-flow/slides.md'
  const { slides } = await parse(readFileSync(path, 'utf-8'), path)

  expect(slides).toHaveLength(source.length)

  const missing = source.flatMap(({ board, words }, index) => {
    const raw = slides[index].raw ?? ''
    const there = `${plain(raw)} ${raw.replace(/\s+/g, ' ')}`

    // Numbers are counted by the pictures, and are checked with them
    return words.filter(word => /[a-z]{2}/i.test(word) && !there.includes(plain(word).replace(/^- /, '')))
      .map(word => `${index + 1} ${board}: ${word}`)
  })

  expect(missing).toEqual([])
})
