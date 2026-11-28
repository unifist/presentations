import { expect, test } from 'vitest'
import { buckets, captions, plan, reading, search, timeline, weeks } from '../template/lib/plan'

test('reading', () => {
  // The longer of 2.5s or 0.3s a word
  expect(reading('Two words')).toBe(2.5)
  expect(reading('one two three four five six seven eight nine ten')).toBe(3)
})

test('captions', () => {
  const spoken = captions(0.3)

  // They take turns: each starts once the last has been read, unless what it goes with is later
  expect(spoken.say('First words')).toBe(0.3)
  expect(spoken.say('Second words')).toBe(2.8)
  expect(spoken.say('Third words', 9)).toBe(9)
  expect(spoken.last()).toEqual({ text: 'Third words', at: 9 })

  // Each leaves in time for the next, and the last one stays
  expect(spoken.items('caption').map(({ text, props, class: name }) => [text, props, name])).toEqual([
    ['First words', { at: 0.3, until: 2.2 }, 'caption'],
    ['Second words', { at: 2.8, until: 8.4 }, 'caption'],
    ['Third words', { at: 9, until: undefined }, 'caption']
  ])
  expect(captions(0.6).last()).toBeUndefined()
})

test('timeline', () => {
  const spoken = captions(0.3)
  const { items, end, gap } = timeline({
    rows: [
      { title: 'Without', says: ['Look'], steps: [['Trip', 30], ['', 3, 'orange']], total: '33 min' },
      { title: 'With', steps: [['Action', 1, 'orange'], ['Act', 1]], total: '2 min' }
    ],
    legend: [['orange', 'Item']],
    note: 'Noted'
  }, 0.8, 290, spoken)

  // As wide as they take, all on one scale, drawn one after another
  expect(items[0].props).toEqual({
    y: 290,
    rows: [
      { title: 'Without', at: 0.8, total: '33 min', totalAt: 3.3, parts: [['Trip', 660, 'dim', 1, 1.6], ['', 66, 'orange', 2.7, 0.6]] },
      {
        title: 'With', at: 4.3, total: '2 min', totalAt: 5.8,
        parts: [['Action', 22, 'orange', 4.5, 0.6, 5], ['Act', 22, 'dim', 5.2, 0.6]]
      }
    ]
  })
  expect(items[0].children!.map(({ piece, props, text }) => [piece, props, text])).toEqual([
    ['Legend', { at: 0.8, items: [['orange', 'Item']] }, undefined],
    ['Show', { at: 4.5 }, 'Noted']
  ])
  expect([end, gap, spoken.last()]).toEqual([5.8, 1, { text: 'Look', at: 0.8 }])

  // No longer than a step is wide
  const short = timeline({ rows: [{ title: 'One', steps: [['Act', 1]], total: '1' }] }, 0.8, 360, spoken)

  expect((short.items[0].props!.rows as { parts: unknown[][] }[])[0].parts[0][1]).toBe(56)
  expect(short.items[0].children).toEqual([])
})

test('search', () => {
  const spoken = captions(0.3)
  const big = search([
    { find: 'grocery', heading: 'No Bucket', pile: 'og', work: 'w', total: 't' },
    { find: 'grocery', sorting: true, heading: 'Bucket', pile: 'ogo', bucket: 'g', says: ['One', 'Two'], work: 'w2', total: 't2' }
  ], 3.9, spoken)

  // Two panels are big, side by side
  expect(big.items[0].props).toEqual({
    x: 80, y: 250, heading: 'No Bucket', at: 3.9, work: 'w', total: 't', done: 5.5, totalAt: 6.1
  })
  expect(big.items[0].children![0].props).toEqual({ cells: 'nm', cols: 2, size: 44, at: 4, from: 4.5, step: 0.35 })

  // Sorting at creation: what's sought lands in its Bucket as the rest fill the pile
  const [pile, bucket] = big.items[1].children![0].children!

  expect(pile.props).toEqual({ cells: 'x.x', cols: 3, size: 44, times: [7.5, 0, 8.32] })
  expect(bucket.props).toEqual({ at: 7.1, x: 24, y: -12, pad: 10 })
  expect(bucket.children![0].props).toEqual({ cells: 'b', cols: 1, size: 44, times: [7.62], land: 0.7 })
  expect([big.items[1].props!.done, big.items[1].props!.totalAt, big.end, big.gap]).toEqual([8.94, 9.54, 9.54, 0.9])
  expect(spoken.items('caption').map(item => item.props!.at)).toEqual([7.1, 9.6])

  const long = 'A heading that is much too long to be spaced as widely as the rest'
  const small = search([
    { find: 'hardware', heading: long, pile: 'ohg', work: 'w', total: 't' },
    { find: 'hardware', heading: 'b', pile: 'oh', bucket: 'gg', work: 'w', total: 't' },
    { find: 'grocery', heading: 'c', pile: 'oh', bucket: 'gg', work: 'w', total: 't' }
  ], 4.3, captions(0.3))

  // One long heading spaces them all more closely
  expect(small.items.map(item => [item.class, item.props!.x, item.props!.y, item.props!.at, item.props!.done,
    item.props!.totalAt])).toEqual([
    ['tight', 80, 256, 4.3, 5.425, undefined],
    ['tight', 660, 256, 5.625, 6.575, undefined],
    ['tight', 80, 430, 7.075, 8.375, undefined]
  ])
  expect(small.items[0].children![0].props).toEqual({ cells: 'nhg', cols: 3, size: 28, at: 4.2, from: 4.7, step: 0.175 })

  // A Bucket that isn't being searched just holds still
  expect(small.items[1].children![0].children![1].children![0].props).toEqual({ cells: 'OO', cols: 2, size: 28 })

  // When what's sought is Bucketed, the pile holds still and the Bucket lights up
  const [still, lit] = small.items[2].children![0].children!

  expect([still.piece, still.props, still.children![0].props]).toEqual([
    'Show', { at: 7.075 }, { cells: '-B', cols: 2, size: 28 }
  ])
  expect(lit.children![0].props).toEqual({ cells: 'bb', cols: 2, size: 28, times: [7.475, 7.825], land: 0.35 })
  expect([small.end, small.gap]).toEqual([8.375, 0.1])
})

test('weeks', () => {
  const spoken = captions(0.3)
  const plain = weeks({ each: 'Week', says: 'Grows', unsolved: [3, 6], note: 'Steps' }, spoken)

  expect(plain.items[0].props).toEqual({ weeks: [['Week 1', 3, 1], ['Week 2', 6, 1.8]], gap: 180, note: 'Steps', spark: undefined })
  expect([plain.aside, spoken.last()]).toEqual([1, { text: 'Grows', at: 0.3 }])

  const sparked = weeks({
    each: 'Week', unsolved: [3, 6, 9, 0, 0], note: 'Steps', spark: { name: 'Spark', added: 'Added', holds: [9, 12] }
  }, spoken)

  // The Spark Bucket arrives with the first week that has none unsolved, and fills from then on
  expect(sparked.items[0].props).toEqual({
    weeks: [['Week 1', 3, 1], ['Week 2', 6, 1.6], ['Week 3', 9, 2.2], ['Week 4', 0, 3.4], ['Week 5', 0, 4]],
    gap: 140,
    note: 'Steps',
    spark: { name: 'Spark', x: 920, grows: [[9, 2.8], [12, 3.4]], added: ['Added', 2.8] }
  })
  expect(sparked.aside).toBe(2.8)
})

test('buckets', () => {
  const spoken = captions(0.3)
  const routed = buckets({
    spark: { name: 'S', holds: 3 }, says: 'one',
    into: ['G', 'H'], route: { says: 'two', to: [2, 1] }, add: { says: 'three', to: [1] }
  }, spoken)

  // Each routed Issue leaves the top of the Spark Bucket for its own
  expect(routed.items[0].props).toEqual({
    base: 540,
    buckets: [
      { name: 'S', x: 80, color: 'red', at: 0.8, nameAt: 0.8, items: [[0.8, undefined], [0.86, 4.3], [0.92, 3.8]] },
      { name: 'G', x: 360, color: 'yellow', at: 3, nameAt: 3, initial: 0, items: [[4.3], [6.7]] },
      { name: 'H', x: 500, color: 'yellow', at: 3, nameAt: 3, initial: 0, items: [[3.8]] }
    ]
  })
  expect([routed.end, routed.gap, spoken.last()]).toEqual([6.7, 1, { text: 'three', at: 5.3 }])

  const drained = buckets({
    spark: { name: 'S', holds: 2 }, says: 'one',
    drain: [{ name: 'G', holds: 2, action: 'A', solves: 1 }, { name: 'H', holds: 2, action: 'A', solves: 2 }]
  }, captions(0.3))

  // One Action after another empties its Bucket, from the top
  expect(drained.items[0].props).toEqual({
    base: 470,
    buckets: [
      { name: 'S', x: 80, color: 'red', at: 0.5, items: [[0.5], [0.5]] },
      { name: 'G', x: 360, color: 'yellow', at: 0.5, action: { name: 'A', at: 3.5, dim: 5.5 }, items: [[0.5, 4.9], [0.5, 4.3]] },
      { name: 'H', x: 500, color: 'yellow', at: 0.5, action: { name: 'A', at: 5.4, dim: 6.8 }, items: [[0.5, 6.2], [0.5, 6.2]] }
    ]
  })
  expect([drained.end, drained.gap]).toEqual([6.8, 0.6])
})

test('plan', () => {
  // The first Slide is the cover
  expect(plan({ title: 'Cover' }, true)).toEqual({ classes: ['cover'], items: [] })

  const words = plan({
    title: 'Words', close: true,
    blocks: [
      'A line', { statement: 'Big' }, { note: 'Small', italic: true }, { lead: 'First', color: 'green' }, { lede: 'Lede' },
      { intro: 'Intro' }, { name: 'Name' }, { bullets: [['Term', 'Meaning']] },
      { beat: 'Later' }, { columns: [['Left'], ['Right']] }, { placed: [1, -1], note: 'Placed' }
    ]
  })

  expect(words.classes).toEqual(['default', 'close', 'mosaic'])
  expect(words.items.slice(0, 8).map(item => [item.piece, item.class])).toEqual([
    ['line', undefined], ['wrapped', 'statement'], ['line', 'note italic'], ['line', 'lead green'], ['line', 'lede'],
    ['line', 'intro'], ['line', 'lead name'], ['bullets', undefined]
  ])
  expect(words.items[8]).toEqual({ piece: 'line', text: 'Later', beat: true })
  expect(words.items[9].children!.map(column => column.children![0].text)).toEqual(['Left', 'Right'])
  expect(words.items[10]).toMatchObject({ piece: 'At', props: { x: 1, y: -1 }, children: [{ class: 'note' }] })

  // The opening line is never wrapped
  expect(plan({ title: 'Close', close: true, blocks: [{ statement: 'Big' }] }).items[0].piece).toBe('line')

  // Statements only wrap where lines are set close
  expect(plan({ title: 'Open', blocks: [{ statement: 'Big' }] }).items[0].piece).toBe('line')

  const beside = plan({
    title: 'Spine',
    blocks: ['Words', { spine: { arrows: 'growth', lit: ['Exception'], names: { Exception: 'Issues' },
      becomes: { Expectation: 'Goals' } } }]
  })

  expect(beside.classes).toEqual(['default', 'beside'])
  expect(beside.items[1].props).toEqual({
    arrows: 'growth', lit: [3], names: { 3: 'Issues' }, becomes: { 2: 'Goals' }, alt: undefined
  })
  expect(plan({ title: 'Bare', blocks: [{ spine: {} }] }).items[0].props).toMatchObject({ lit: undefined, names: {}, becomes: {} })

  const turn = plan({ title: 'Turn', blocks: [{ turn: { name: 'Growth', color: 'green', points: [] } }, { spine: {} }] })

  expect(turn.classes).toEqual(['default', 'turn'])
  expect(turn.items[0].piece).toBe('turn')

  const summary = plan({ title: 'Summary', blocks: [{ chain: [['A', 'b']] }, { bullets: [] }, { closing: 'Done' }] })

  expect(summary.items.map(item => [item.piece, item.class])).toEqual([
    ['Chain', undefined], ['bullets', 'outcomes'], ['line', 'closing']
  ])

  // Words before a picture are read first, and results follow what it shows
  const timed = plan({
    title: 'Time',
    blocks: [
      { claim: 'Claim' }, { caption: 'One' }, { caption: 'Two' },
      { timeline: { rows: [{ title: 'Row', steps: [['', 1]], total: '1' }] } },
      { result: { number: '1%', line: 'less', takeaway: 'More.' } }, { alt: 'Seen' }
    ]
  })

  expect(timed.items.map(item => [item.piece, item.class])).toEqual([
    ['line', 'claim'], ['Show', 'caption lower'], ['Show', 'caption lower'], ['Timeline', undefined], ['Result', undefined],
    ['Alt', undefined]
  ])
  expect(timed.items[1].props!.at).toBe(0.6)
  expect(timed.items[3].props!.y).toBe(360)
  expect((timed.items[3].props!.rows as { at: number }[])[0].at).toBe(5.6)
  expect(timed.items[4].props).toEqual({
    number: '1%', takeaway: 'More.', color: undefined, at: 7.4, takeawayAt: 8.1, minor: false, x: undefined
  })
  expect(timed.items[4].text).toBe('less')

  // With nothing to read first, a picture just starts
  const searched = plan({
    title: 'Search',
    blocks: [
      { legend: [['blue', 'Hardware']] },
      { search: [{ find: 'grocery', heading: 'h', pile: 'o', work: 'w', total: 't' }] },
      { result: { number: '+1%', line: 'more', color: 'red' } }, { result: { number: '0%', line: 'same' } }
    ]
  })

  expect(searched.items[0]).toMatchObject({ piece: 'Legend', class: 'top-right', props: { at: 0.4 } })
  expect(searched.items[1].props!.at).toBe(4)
  expect(searched.items.slice(2).map(item => [item.props!.minor, item.props!.x])).toEqual([[true, undefined], [true, 660]])

  const weekly = plan({
    title: 'Weeks',
    blocks: [
      { aside: 'Aside' }, { weeks: { each: 'Week', unsolved: [1], note: 'n' } }, { legend: [['red', 'Unsolved']] }
    ]
  })

  expect(weekly.items[0]).toMatchObject({ piece: 'Show', class: 'aside', props: { at: 1 } })
  expect(weekly.items[2]).toMatchObject({ piece: 'Legend', class: 'bottom', props: { at: undefined } })

  const drained = plan({
    title: 'Drain',
    blocks: [{ aside: 'Aside' }, { buckets: { spark: { name: 'S', holds: 1 }, says: 'one', drain: [] } }]
  })

  expect(drained.items.map(item => [item.piece, item.props!.at])).toEqual([['Show', 0.3], ['Show', 1], ['Buckets', undefined]])

  // Pieces that hold a lot set the whole Slide denser, even from inside a column
  const dense = plan({
    title: 'Dense',
    blocks: [
      { figures: [['a', 'b', 'c']] }, { columns: [['x'], [{ facts: [['d', 'e']] }], ['y']] }, { source: 'f' },
      { sources: [['g', 'h']] }, { numbered: [['1', 'i']] }, { change: ['j', 'k', 'l', 'm'] }
    ]
  })

  expect(dense.classes).toEqual(['default', 'dense'])
  expect(dense.items.map(item => [item.piece, item.props])).toEqual([
    ['Figures', { items: [['a', 'b', 'c']] }], ['columns', undefined], ['Source', { text: 'f' }],
    ['Sources', { items: [['g', 'h']] }], ['Numbered', { items: [['1', 'i']] }],
    ['Change', { heading: 'j', before: 'k', after: 'l', text: 'm' }]
  ])
  expect(dense.items[1].children!.map(column => column.piece)).toEqual(['column', 'column', 'column'])
  expect(dense.items[1].children![1].children![0].piece).toBe('Facts')
  expect(plan({ title: 'Nested', blocks: [{ columns: [[{ facts: [] }]] }] }).classes).toContain('dense')

  // So do three columns or more, while two don't
  expect(plan({ title: 'Three', blocks: [{ columns: [['a'], ['b'], ['c']] }] }).classes).toContain('dense')
  expect(plan({ title: 'Two', blocks: [{ columns: [['a'], ['b']] }] }).classes).not.toContain('dense')

  // A cover with words under its title lets the title push them down
  expect(plan({ title: 'Cover', blocks: ['Words'] }, true).classes).toEqual(['cover', 'long'])

  // A title too long for one line pushes the rest down
  expect(plan({ title: 'You were born holding all twelve bones, and paid nothing' }).classes).toEqual(['default', 'long'])

  // A name that's no piece says which Slide it's on
  expect(() => plan({ title: 'Bad', blocks: [{ nope: 1 }] })).toThrow('Bad: no piece named nope')
})
