// A deck is a title and its Slides, each a title and its Blocks. A plain string is a line of text, anything else
// names the piece it uses. Positions, sizes and timing are worked out by the template, in plan.ts.
export type Block = string | Record<string, unknown>

export interface Slide {
  title: string
  blocks?: Block[]
  close?: boolean
}

export interface Deck {
  title: string
  slides: Slide[]
}

// Slidev cuts frontmatter at three dashes wherever they are, so none are left written out
const written = (value: unknown) => JSON.stringify(value).replace(/---/g, '-\\u002d-')

// The deck as Slidev takes it: every Slide is the page layout, with its data in the frontmatter. JSON is YAML.
export function markdown({ title, slides }: Deck) {
  return slides.map((slide, index) => [
    '---',
    ...(index ? [`title: ${written(slide.title)}`] : ['theme: ../../template', `title: ${written(title)}`]),
    'layout: page',
    `slide: ${written(slide)}`,
    '---',
    ''
  ].join('\n')).join('\n')
}
