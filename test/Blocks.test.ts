import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Blocks from '../template/components/Blocks.vue'

test('Blocks', () => {
  // Blocks adds no element of its own, so it's drawn inside one to be looked through in order
  const host = {
    components: { Blocks },
    props: ['items'],
    template: '<div><Blocks :items="items" /></div>'
  }
  const blocks = mount(host, {
    global: { stubs: { VClick: { template: '<div class="clicked"><slot /></div>' } } },
    props: {
      items: [
        { piece: 'line', text: 'Plain' },
        { piece: 'line', class: 'lead', text: 'Lead', beat: true },
        { piece: 'wrapped', class: 'statement', text: 'Wrapped' },
        { piece: 'bullets', class: 'outcomes', points: [['Term', 'meaning'], ['Empty', '']] },
        { piece: 'turn', turn: { name: 'Growth', color: 'green', before: 'Before', points: [['A', 'b']], after: 'After' } },
        { piece: 'turn', turn: { name: 'Resume', color: 'orange', points: [] } },
        { piece: 'columns', children: [{ piece: 'column', class: 'col-left', children: [{ piece: 'line', text: 'Left' }] }] },
        { piece: 'shelf', children: [] },
        { piece: 'Show', class: 'caption', props: { at: 1 }, text: 'Shown' },
        { piece: 'Result', props: { number: '1%' }, text: 'counted' },
        { piece: 'Alt', text: 'Seen' },
        { piece: 'Bucket', props: { at: 1 }, children: [{ piece: 'Pile', props: { cells: 'g' } }] }
      ]
    }
  })

  // Lines are plain paragraphs, so they alternate by themselves
  const found = [...blocks.element.querySelectorAll('p:not(.unum-alt)')]

  expect(found.map(line => [line.textContent!.trim(), line.getAttribute('class') ?? ''])).toEqual([
    ['Plain', ''], ['Lead', 'lead'], ['Wrapped', 'note'], ['Left', '']
  ])
  expect(blocks.find('.clicked p').text()).toBe('Lead')
  expect(blocks.find('p span').classes()).toEqual(['statement'])
  expect(blocks.findAll('ul.outcomes li').map(point => point.element.textContent)).toEqual(['Term - meaning', 'Empty - '])
  expect(blocks.findAll('.stage').map(stage => [stage.text(), stage.classes()[1]])).toEqual([
    ['Growth', 'green'], ['Resume', 'orange']
  ])
  expect([blocks.findAll('.stage-before').length, blocks.findAll('.stage-after').length]).toEqual([1, 1])
  expect(blocks.find('.columns .col-left p').exists()).toBe(true)
  expect(blocks.find('.shelf').exists()).toBe(true)
  expect(blocks.find('.caption').text()).toBe('Shown')
  expect(blocks.find('.result').text()).toContain('counted')
  expect(blocks.find('.unum-alt').text()).toBe('Seen')
  expect(blocks.find('.bucket .pile > div').exists()).toBe(true)
})
