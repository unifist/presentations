// The spine of the Galaxy Mosaic: seven facets down a line, with arrows running between them
export const FACETS = [
  'Organization', 'Enumeration', 'Expectation', 'Exception', 'Acception', 'Acceptation', 'Affirmation'
]

// Where each facet is on the spine
export const HEIGHTS = [110, 195, 280, 365, 450, 535, 620]

// An arrow runs from facet to facet, over and over: `draw` seconds from `start`, every `period`, after `delay`
export interface Arrow {
  via: number[]
  color: string
  straight?: boolean
  period: number
  delay: number
  start: number
  draw: number
}

export function route(via: number[], straight = false) {
  let d = `M360 ${HEIGHTS[via[0]]}`
  let length = 0

  via.slice(1).forEach((facet, index) => {
    const span = Math.abs(HEIGHTS[facet] - HEIGHTS[via[index]])
    const radius = span / 2

    d += straight ? ` L360 ${HEIGHTS[facet]}` : ` A${radius} ${radius} 0 0 0 360 ${HEIGHTS[facet]}`
    length += straight ? span : Math.PI * radius
  })

  return { d, length: Number(length.toFixed(1)) }
}

// How long an arrow takes to fade once drawn, and how long before its turn it is hidden
const FADE = 0.15
const LEAD = 0.01

// The keyframes of an arrow: showing (g), its line drawing (d) and its head riding the line (h)
export function frames(name: string, { period, start, draw }: Pick<Arrow, 'period' | 'start' | 'draw'>, length: number) {
  const percent = (time: number) => `${Number((100 * time / period).toFixed(2))}%`
  const starts = start ? percent(start) : '0%'
  const ends = percent(start + draw)
  const gone = percent(start + draw + FADE)
  const waiting = start ? `0%,${percent(start - LEAD)}{opacity:0}${starts},` : '0%,'
  const along = (property: string, from: string, to: string) =>
    `0%,${starts}{${property}:${from}}${ends},100%{${property}:${to}}`

  return `@keyframes ${name}g{${waiting}${ends}{opacity:1}${gone},100%{opacity:0}}` +
    `@keyframes ${name}d{${along('stroke-dashoffset', `${length}px`, '0px')}}` +
    `@keyframes ${name}h{${along('offset-distance', '0px', `${length}px`)}}`
}

// Two arrows answering each other: out, then back
function answer(from: number, to: number, period: number, delay: number): Arrow[] {
  const timing = { period, delay, draw: 0.5 }

  return [
    { via: [from, to], color: 'red', ...timing, start: 0 },
    { via: [to, from], color: 'orange', ...timing, start: 0.5 }
  ]
}

const into = (from: number, period: number, delay: number): Arrow => answer(from, 3, period, delay)[0]

const growth: Arrow = { via: [3, 2, 4], color: 'green', period: 2.4, delay: 0, start: 0, draw: 1 }

export const arrows: Record<'mosaic' | 'cumulus' | 'lightning' | 'growth' | 'resume', Arrow[]> = {
  mosaic: [
    { via: [3, 2, 4, 1, 5, 0, 6], color: 'green', period: 14.4, delay: 0, start: 0, draw: 7 },
    { via: [6, 0, 5, 1, 4, 2, 3], color: 'purple', period: 14.4, delay: 0, start: 7.2, draw: 7 },
    { via: [6, 0], color: 'yellow', straight: true, period: 2.4, delay: 0, start: 1.2, draw: 1 },
    { via: [0, 6], color: 'blue', straight: true, period: 2.4, delay: 0, start: 0, draw: 1 },
    ...answer(2, 3, 2.88, 0.45),
    ...answer(1, 3, 3.66, 0.22),
    ...answer(0, 3, 3.39, 1.1),
    ...answer(4, 3, 2.24, 1.52),
    ...answer(5, 3, 2.19, 1.3),
    ...answer(6, 3, 2.27, 0.27)
  ],
  cumulus: [
    into(2, 2.88, 1.85), into(1, 3.66, 1.62), into(0, 3.39, 2.5),
    into(4, 2.24, 2.92), into(5, 2.19, 2.7), into(6, 2.27, 1.67)
  ],
  lightning: [
    growth,
    { via: [4, 2, 3], color: 'purple', period: 2.4, delay: 0, start: 1.2, draw: 1 },
    { via: [4, 2], color: 'yellow', straight: true, period: 1.07, delay: 0, start: 0.535, draw: 0.334375 },
    { via: [2, 4], color: 'blue', straight: true, period: 1.07, delay: 0, start: 0, draw: 0.334375 },
    ...answer(2, 3, 4.39, 2.37),
    ...answer(4, 3, 2.24, 0.21)
  ],
  growth: [growth],
  resume: [
    { via: [3, 2], color: 'orange', period: 3.59, delay: 1.85, start: 0, draw: 0.5 },
    { via: [3, 4], color: 'orange', period: 4.01, delay: 2.36, start: 0, draw: 0.5 }
  ]
}
