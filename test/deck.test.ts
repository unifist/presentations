import { readFileSync } from 'node:fs'
import { parse } from '@slidev/parser'
import { expect, test } from 'vitest'
import { markdown, type Deck } from '../template/lib/deck'
import { plan } from '../template/lib/plan'
import source from './fixtures/logical-flow.json'

// Every word a planned Slide puts up
function words(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (value && typeof value === 'object') return Object.values(value).flatMap(words)
  return []
}

const plain = (text: string) => text.replace(/\s+/g, ' ').trim()

test('markdown', async () => {
  const deck = { title: 'My "Deck"', slides: [{ title: 'One' }, { title: 'Two: --- and\nmore', blocks: ["It's"] }] }
  const { slides } = await parse(markdown(deck), 'slides.md')

  // The data rides along whole in each Slide's frontmatter, drawn by the one page layout
  expect(slides[0].frontmatter).toMatchObject({ theme: '../../template', title: 'My "Deck"' })
  expect(slides.map(slide => [slide.frontmatter.layout, slide.frontmatter.slide])).toEqual([
    ['page', deck.slides[0]], ['page', deck.slides[1]]
  ])
  expect(slides[1].frontmatter.title).toBe('Two: --- and\nmore')
})

test('logical-flow', () => {
  const deck: Deck = JSON.parse(readFileSync('decks/logical-flow/deck.json', 'utf-8'))

  expect(deck.slides).toHaveLength(source.length)

  const missing = source.flatMap(({ board, words: wanted }, index) => {
    const slide = deck.slides[index]
    const there = plain(words([slide.title, plan(slide, index === 0)]).join(' '))

    // Numbers are counted by the pictures, and are checked with them
    return wanted.filter(word => /[a-z]{2}/i.test(word) && !there.includes(plain(word).replace(/^- /, '')))
      .map(word => `${index + 1} ${board}: ${word}`)
  })

  expect(missing).toEqual([])
})
