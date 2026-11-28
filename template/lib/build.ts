// Turns decks/<name>/deck.json into build/<name>/slides.md
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { markdown } from './deck.ts'

const data = (name: string, root: string) => resolve(root, 'decks', name, 'deck.json')

export function names(root = '.') {
  return readdirSync(join(root, 'decks')).filter(name => existsSync(data(name, root))).sort()
}

export function build(name: string, root = '.') {
  const folder = resolve(root, 'build', name)
  const path = join(folder, 'slides.md')

  mkdirSync(folder, { recursive: true })
  writeFileSync(path, markdown(JSON.parse(readFileSync(data(name, root), 'utf-8'))))

  return path
}

// Builds again whenever the deck is saved. It looks rather than listens, so saves reach into a container.
export function watch(name: string, root = '.', every = 500) {
  let seen = readFileSync(data(name, root), 'utf-8')

  const timer = setInterval(() => {
    const content = readFileSync(data(name, root), 'utf-8')

    if (content === seen) return
    seen = content

    try {
      build(name, root)
    } catch (error) {
      console.error(`${name}: ${(error as Error).message}`)
    }
  }, every)

  return { close: () => clearInterval(timer) }
}

