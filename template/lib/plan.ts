// Works out what a Slide draws: each Block as a piece, with where it goes and when it moves. Times are seconds from
// when the Slide is shown.
import type { Block, Slide } from './deck.ts'
import { FACETS } from './spine.ts'

export interface Item {
  piece: string
  class?: string
  props?: Record<string, unknown>
  text?: string
  points?: [string, string][]
  turn?: { name: string, color: string, before?: string, points: string[][], after?: string }
  children?: Item[]
  beat?: boolean
}

type Data = Record<string, any>

const round = (time: number) => Number(time.toFixed(3))

// Reading time is the longer of 2.5s or 0.3s per word
export function reading(text: string) {
  return round(Math.max(2.5, 0.3 * text.trim().split(/\s+/).length))
}

// Captions take turns. Each starts once the one before has been read, or later if what it goes with is later.
export function captions(first: number) {
  const said: { text: string, at: number }[] = []

  const last = () => said[said.length - 1]

  return {
    last,
    say(text: string, earliest = first) {
      const before = last()
      const at = round(before ? Math.max(earliest, before.at + reading(before.text)) : earliest)

      said.push({ text, at })

      return at
    },
    items(name: string): Item[] {
      return said.map(({ text, at }, index) => ({
        piece: 'Show',
        class: name,
        text,
        props: { at, until: said[index + 1] && round(said[index + 1].at - 0.6) }
      }))
    }
  }
}

type Captions = ReturnType<typeof captions>

// Rows draw one after another, each step as wide and about as long as it takes
export function timeline(data: Data, start: number, y: number, spoken: Captions) {
  const units = (row: Data) => row.steps.reduce((total: number, step: [string, number]) => total + step[1], 0)
  const scale = Math.min(56, Math.floor(750 / Math.max(...data.rows.map(units))))
  let at = start
  let lastRow = start
  let end = start

  const rows = data.rows.map((row: Data) => {
    const title = round(at)
    let next = title + 0.2
    let last = next

    for (const text of row.says ?? []) spoken.say(text, title)
    lastRow = round(next)

    const parts = row.steps.map(([label, count, color = 'dim']: [string, number, string?]) => {
      const width = count * scale
      const duration = count >= 10 ? 1.6 : 0.6
      const part: unknown[] = [label, width, color, round(next), duration]

      if (width <= 56 && label.length > 3) part.push(5)
      last = next
      next += duration + 0.1

      return part
    })

    end = round(last + 0.6)
    at = end + 1

    return { title: row.title, at: title, parts, total: row.total, totalAt: end }
  })

  const children: Item[] = []

  if (data.legend) children.push({ piece: 'Legend', class: 'timeline-note', props: { at: start, items: data.legend } })
  if (data.note) children.push({ piece: 'Show', class: 'timeline-note', props: { at: lastRow }, text: data.note })

  return { items: [{ piece: 'Timeline', props: { y, rows }, children }] as Item[], end, gap: 1 }
}

// How a square looks when still
const STILL: Record<string, string> = { o: '-', h: 'B', g: 'O' }

// Panels search one after another. Two are big, side by side; more make a grid.
export function search(panels: Data[], start: number, spoken: Captions) {
  const big = panels.length === 2
  const size = big ? 44 : 28
  // How wide a pile gets, and a Bucket
  const [wide, narrow] = big ? [5, 5] : [10, 7]
  const tight = panels.some(panel => panel.heading.length > 50) ? 'tight' : undefined
  const places = big ? [[80, 250], [660, 250]] : [[80, 256], [660, 256], [80, 430], [660, 430]]
  const columns = (cells: string, most: number) => Math.min(most, cells.length)
  const pile = (cells: string, most: number, props: Data = {}): Item =>
    ({ piece: 'Pile', props: { cells, cols: columns(cells, most), size, ...props } })
  let at = start
  let end = start

  const items = panels.map((panel, index): Item => {
    const sought: string = panel.find[0]
    const heading = round(at)
    const cells: string = panel.pile
    let bucket: string = panel.bucket ?? ''
    let searched: Item
    let held: Item | undefined
    let done: number

    for (const text of panel.says ?? []) spoken.say(text, heading)

    if (panel.sorting) {
      // Each Issue is placed in turn: what's sought lands in its Bucket, the rest fill the pile
      let clock = heading + 0.4
      const times: number[] = []
      const landings: number[] = []

      const placed = [...cells].map(cell => {
        const lands = cell === sought
        times.push(lands ? 0 : round(clock))
        if (lands) landings.push(round(clock))
        clock += lands ? 0.7 : 0.12
        return lands ? '.' : 'x'
      }).join('')

      done = round(clock + 0.5)
      bucket = sought.repeat(landings.length)
      searched = pile(placed, wide, { times })
      held = pile('b'.repeat(bucket.length), narrow, { times: landings, land: 0.7 })
    } else if (bucket.includes(sought)) {
      // What's sought is already Bucketed, so only the Bucket is gone through
      const landings = [...bucket].map((_, cell) => round(heading + 0.4 + 0.35 * cell))
      const still = [...cells].map(cell => STILL[cell]).join('')

      done = round(landings[landings.length - 1] + 0.35 + 0.2)
      searched = { piece: 'Show', props: { at: heading }, children: [pile(still, wide)] }
      held = pile('b'.repeat(bucket.length), narrow, { times: landings, land: 0.35 })
    } else {
      // The pile is searched square by square, what's already known keeping its color
      const looks: Data = { o: 'n', [sought]: sought === 'h' ? 'h' : 'm', [sought === 'h' ? 'g' : 'h']: sought === 'h' ? 'g' : 'H' }
      const from = round(heading + (big ? 0.6 : 0.4))
      const step = big ? 0.35 : 0.175

      done = round(from + cells.length * step + (big ? 0.3 : 0.2))
      searched = pile([...cells].map(cell => looks[cell]).join(''), wide, {
        at: round(heading + (big ? 0.1 : -0.1)), from, step
      })
      held = bucket ? pile([...bucket].map(cell => STILL[cell]).join(''), narrow) : undefined
    }

    const totalAt = big ? round(done + 0.6) : undefined
    end = totalAt ?? done
    at = big ? end + 1 : done + (index === 1 ? 0.5 : 0.2)

    const outline = big ? { at: heading, x: 24, y: -12, pad: 10 } : { at: heading }
    const children = held
      ? [{ piece: 'shelf', children: [searched, { piece: 'Bucket', props: outline, children: [held] }] }]
      : [searched]

    return {
      piece: 'Panel',
      class: tight,
      props: {
        x: places[index][0], y: places[index][1], heading: panel.heading, at: heading, work: panel.work,
        total: panel.total, done, totalAt
      },
      children
    }
  })

  return { items, end, gap: big ? 0.9 : 0.1 }
}

// A bar a week. A Spark Bucket arrives with the first week that has nothing unsolved.
export function weeks(data: Data, spoken: Captions) {
  const start = 1
  const zero = data.spark ? data.unsolved.indexOf(0) : -1
  const step = data.spark ? 0.6 : 0.8
  const added = round(start + step * zero)

  if (data.says) spoken.say(data.says)

  const bars = data.unsolved.map((unsolved: number, index: number) => [
    `${data.each} ${index + 1}`,
    unsolved,
    round(data.spark && index >= zero ? added + step * (index - zero + 1) : start + step * index)
  ])

  const spark = data.spark && {
    name: data.spark.name,
    x: 920,
    grows: data.spark.holds.map((count: number, index: number) => [count, round(added + step * index)]),
    added: [data.spark.added, added]
  }

  const props = { weeks: bars, gap: data.spark ? 140 : 180, note: data.note, spark }

  return { items: [{ piece: 'Weeks', props }] as Item[], aside: data.spark ? added : start }
}

// Buckets either fill, as Issues are routed to them, or drain through their Actions
export function buckets(data: Data, spoken: Captions) {
  const draining = Boolean(data.drain)
  const base = draining ? 470 : 540
  const start = draining ? 0.5 : 0.8
  const place = (index: number) => 360 + 140 * index
  const spark: [number, number?][] = Array.from({ length: data.spark.holds }, (_, index) =>
    draining ? [start] : [round(start + 0.06 * index), undefined])
  const held: Data[] = [{ name: data.spark.name, x: 80, color: 'red', at: start, items: spark }]
  let end = start

  spoken.say(data.says)

  if (draining) {
    let action = start + 3

    data.drain.forEach((bucket: Data, index: number) => {
      const items: [number, number?][] = Array.from({ length: bucket.holds }, () => [start])
      const step = bucket.solves > 1 && bucket.solves < bucket.holds ? 1 : 0.6
      let left = bucket.holds
      let at = round(action + 0.8)
      let last = at

      while (left > 0) {
        for (let solved = 0; solved < bucket.solves && left > 0; solved++) items[--left] = [start, at]
        last = at
        at = round(at + step)
      }

      end = round(last + 0.6)
      held.push({
        name: bucket.name, x: place(index), color: 'yellow', at: start,
        action: { name: bucket.action, at: round(action), dim: end }, items
      })
      action = last + 0.5
    })
  } else {
    held[0].nameAt = start

    const routed = round(spoken.say(data.route.says) + 0.2)

    data.into.forEach((name: string, index: number) =>
      held.push({ name, x: place(index), color: 'yellow', at: routed, nameAt: routed, initial: 0, items: [] }))

    let at = routed

    data.route.to.forEach((to: number, index: number) => {
      at = round(routed + 0.8 + 0.5 * index)
      spark[spark.length - 1 - index][1] = at
      held[to].items.push([at])
    })

    const arrive = spoken.say(data.add.says, at + 0.6)

    data.add.to.forEach((to: number, index: number) => {
      end = round(arrive + 1.4 + 0.5 * index)
      held[to].items.push([end])
    })
  }

  return { items: [{ piece: 'Buckets', props: { base, buckets: held } }] as Item[], end, gap: draining ? 0.6 : 1 }
}

const facet = (name: string) => FACETS.indexOf(name)

const renamed = (names: Data = {}) =>
  Object.fromEntries(Object.entries(names).map(([name, to]) => [facet(name), to]))

const has = (blocks: Block[], key: string) => blocks.some(block => typeof block === 'object' && key in block)

// Pieces that hold a lot, wherever they are on the Slide
const heavy = (blocks: Block[]): boolean => blocks.some(block => typeof block === 'object' && (
  ['figures', 'facts', 'change', 'numbered', 'sources'].some(key => key in block) ||
  ((block as Data).columns?.length > 2 || ((block as Data).columns?.some(heavy) ?? false))
))

// Past this many letters a title takes more than one line
const LONG = 40

export function plan({ title, blocks = [], close }: Slide, cover = false): { classes: string[], items: Item[] } {
  const lines = blocks.some(block => typeof block === 'string')
  const classes = cover ? ['cover', ...(lines ? ['long'] : [])] : ['default', ...Object.entries({
    close, beside: has(blocks, 'spine') && lines, turn: has(blocks, 'turn'), mosaic: has(blocks, 'intro'),
    dense: heavy(blocks), long: title.length > LONG
  }).filter(([, is]) => is).map(([name]) => name)]
  const claimed = has(blocks, 'claim')
  const results = blocks.filter(block => typeof block === 'object' && 'result' in block).length
  const spoken = captions(claimed ? 0.6 : 0.3)
  const items: Item[] = []
  const asides: Item[] = []
  let picture: { end: number, gap: number } | undefined
  let aside = 1
  let result = 0
  // Captions go before the picture they're read over, wherever they're said
  let captioned: number | undefined

  // A picture waits for the words before it to be read, up to 4s
  const after = (otherwise: number) => {
    const before = spoken.last()
    return before ? round(before.at + Math.min(reading(before.text), 4)) : otherwise
  }

  function piece(block: Block): Item[] {
    if (typeof block === 'string') return [{ piece: 'line', text: block }]

    const [key] = Object.keys(block).filter(name => !['color', 'italic', 'placed'].includes(name))
    const value = (block as Data)[key]
    const { color, italic, placed } = block as Data
    const named = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

    if (placed) {
      const rest = { ...block } as Data
      delete rest.placed
      return [{ piece: 'At', props: { x: placed[0], y: placed[1] }, children: piece(rest) }]
    }

    switch (key) {
      case 'statement':
        if (close && block !== blocks[0]) return [{ piece: 'wrapped', class: named(key, color), text: value }]
      // falls through
      case 'lead':
      case 'note':
      case 'lede':
      case 'intro':
      case 'claim':
      case 'closing':
        return [{ piece: 'line', class: named(key, color, italic && 'italic'), text: value }]
      case 'name':
        return [{ piece: 'line', class: 'lead name', text: value }]
      case 'bullets':
        return [{ piece: 'bullets', class: has(blocks, 'chain') ? 'outcomes' : undefined, points: value }]
      case 'beat':
        return piece(value).map(item => ({ ...item, beat: true }))
      case 'columns':
        return [{
          piece: 'columns',
          children: value.map((column: Block[]) => ({ piece: 'column', children: column.flatMap(piece) }))
        }]
      case 'figures':
      case 'facts':
      case 'sources':
      case 'numbered':
        return [{ piece: key[0].toUpperCase() + key.slice(1), props: { items: value } }]
      case 'change': {
        const [heading, before, after, text] = value
        return [{ piece: 'Change', props: { heading, before, after, text } }]
      }
      case 'source':
        return [{ piece: 'Source', props: { text: value } }]
      case 'turn':
        return [{ piece: 'turn', turn: value }]
      case 'chain':
        return [{ piece: 'Chain', props: { links: value } }]
      case 'spine':
        return [{
          piece: 'Spine',
          props: {
            arrows: value.arrows, lit: value.lit?.map(facet), names: renamed(value.names),
            becomes: renamed(value.becomes), alt: value.alt
          }
        }]
      case 'caption':
        captioned ??= items.length
        spoken.say(value)
        return []
      case 'aside':
        asides.push({ piece: 'Show', class: 'aside', text: value })
        return []
      case 'legend':
        return [{
          piece: 'Legend',
          class: has(blocks, 'search') ? 'top-right' : 'bottom',
          props: { at: has(blocks, 'search') ? 0.4 : undefined, items: value }
        }]
      case 'alt':
        return [{ piece: 'Alt', text: value }]
      case 'timeline':
      case 'search':
      case 'weeks':
      case 'buckets': {
        captioned ??= items.length
        const drawn = key === 'timeline' ? timeline(value, after(0.8), claimed ? 360 : 290, spoken)
          : key === 'search' ? search(value, after(4), spoken)
            : key === 'weeks' ? weeks(value, spoken) : buckets(value, spoken)

        if ('aside' in drawn) aside = drawn.aside
        else picture = drawn

        return drawn.items
      }
      case 'result': {
        const at = round(picture!.end + picture!.gap)
        const minor = results > 1

        return [{
          piece: 'Result',
          text: value.line,
          props: {
            number: value.number, takeaway: value.takeaway, color: value.color, at, takeawayAt: round(at + 0.7),
            minor, x: minor && result++ ? 660 : undefined
          }
        }]
      }
      default:
        throw new Error(`${title}: no piece named ${key}`)
    }
  }

  for (const block of blocks) items.push(...piece(block))

  const said = spoken.items(claimed ? 'caption lower' : 'caption')
  const beside = asides.map(item => ({ ...item, props: { at: aside } }))

  items.splice(captioned ?? items.length, 0, ...said, ...beside)

  return { classes, items }
}
