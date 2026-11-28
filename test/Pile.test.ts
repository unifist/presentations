import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Pile from '../decks/logical-flow/components/Pile.vue'

const cells = (pile: ReturnType<typeof mount>) => pile.findAll('.pile > div').map(cell => {
  const { background, animation } = (cell.element as HTMLElement).style
  return [background, animation]
})

test('Pile', () => {
  // Each letter says how a square looks and what the search does to it, one step after the last
  const searched = mount(Pile, { props: { cells: 'nhHgm', at: 3.9, from: 4.4, step: 0.175 } })

  expect(cells(searched)).toEqual([
    ['var(--unum-dim)', 'fadeIn 0.4s ease-out 3.9s both, chkN 0.175s linear 4.4s both'],
    ['var(--unum-dim)', 'fadeIn 0.4s ease-out 3.9s both, chkH 0.175s linear 4.575s both'],
    ['var(--unum-blue)', 'fadeIn 0.4s ease-out 3.9s both, chkHB 0.175s linear 4.75s both'],
    ['var(--unum-orange)', 'fadeIn 0.4s ease-out 3.9s both, chkG 0.175s linear 4.925s both'],
    ['var(--unum-dim)', 'fadeIn 0.4s ease-out 3.9s both, chkM 0.175s linear 5.1s both']
  ])
  expect((searched.element as HTMLElement).style.gridTemplateColumns).toBe('repeat(5, 28px)')

  // Still squares, empty places, and squares with their own times
  const still = mount(Pile, { props: { cells: '-BO.xb', times: [0, 0, 0, 0, 9.8, 9.92], cols: 3, size: 44 } })

  expect(cells(still)).toEqual([
    ['var(--unum-muted)', ''],
    ['var(--unum-blue)', ''],
    ['var(--unum-orange)', ''],
    ['', ''],
    ['var(--unum-muted)', 'fadeIn 0.4s ease-out 9.8s both'],
    ['var(--unum-orange)', 'bkt 0.7s linear 9.92s both']
  ])
  expect((still.element as HTMLElement).style.gridTemplateColumns).toBe('repeat(3, 44px)')
  expect(still.classes()).toContain('large')

  const quick = mount(Pile, { props: { cells: 'b', times: [6.95], land: 0.35 } })

  expect(cells(quick)).toEqual([['var(--unum-orange)', 'bkt 0.35s linear 6.95s both']])
})
