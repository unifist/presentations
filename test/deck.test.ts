import { readFileSync } from 'node:fs'
import { parse } from '@slidev/parser'
import { expect, test } from 'vitest'
import { markdown, type Deck } from '../template/lib/deck'
import { plan } from '../template/lib/plan'
import gift from './fixtures/gift-of-the-machine.json'
import source from './fixtures/logical-flow.json'

// Every word a planned Slide puts up
function words(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (value && typeof value === 'object') return Object.values(value).flatMap(words)
  return []
}

const plain = (text: string) => text.replace(/\s+/g, ' ').trim()

const load = (name: string): Deck => JSON.parse(readFileSync(`decks/${name}/deck.json`, 'utf-8'))

test('markdown', async () => {
  const deck = { title: 'My "Deck"', slides: [{ title: 'One' }, { title: 'Two: --- and\nmore', blocks: ["It's"] }] }
  const { slides } = await parse(markdown(deck), 'slides.md')

  // The data rides along whole in each Slide's frontmatter, drawn by the one page layout
  expect(slides[0].frontmatter).toMatchObject({ theme: '../../template', title: 'My "Deck"' })
  expect(slides.map(slide => [slide.frontmatter.layout, slide.frontmatter.slide])).toEqual([
    ['page', deck.slides[0]], ['page', deck.slides[1]]
  ])
  expect(slides[1].frontmatter.title).toBe('Two: --- and\nmore')

  // Speaker notes go along as Slidev takes them, whatever dashes they hold
  const noted = await parse(markdown({ title: 'N', slides: [{ title: 'N', notes: 'Say --- this --> now' }] }), 'slides.md')

  expect(noted.slides).toHaveLength(1)
  expect(noted.slides[0].note).toBe('Say - - - this - -> now')
})

test('logical-flow', () => {
  const deck = load('logical-flow')

  expect(deck.slides).toHaveLength(source.length)

  // Nothing here is long or full enough to be set differently
  expect(deck.slides.flatMap((slide, index) => plan(slide, index === 0).classes).filter(name => name === 'dense' || name === 'long'))
    .toEqual([])

  const missing = source.flatMap(({ board, words: wanted }, index) => {
    const slide = deck.slides[index]
    const there = plain(words([slide.title, plan(slide, index === 0)]).join(' '))

    // Numbers are counted by the pictures, and are checked with them
    return wanted.filter(word => /[a-z]{2}/i.test(word) && !there.includes(plain(word).replace(/^- /, '')))
      .map(word => `${index + 1} ${board}: ${word}`)
  })

  expect(missing).toEqual([])
})

test('gift-of-the-machine', () => {
  const deck = load('gift-of-the-machine')

  // In the order the source presents them, which isn't the order its numbers give
  expect(deck.slides.map(slide => slide.notes)).toEqual(gift.map(slide => slide.notes))

  const missing = gift.flatMap(({ slide: name, words: wanted }, index) => {
    const slide = deck.slides[index]
    const there = plain(words([slide.title, slide.label, plan(slide, index === 0)]).join(' ').replace(/\*/g, ''))

    // Arrows and dashes standing alone are drawn by the pieces
    return wanted.filter(word => /[\w$]/.test(word) && !there.includes(plain(word))).map(word => `${index + 1} ${name}: ${word}`)
  })

  expect(missing).toEqual([])
})
