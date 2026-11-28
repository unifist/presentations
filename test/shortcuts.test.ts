import { expect, test, vi } from 'vitest'
import { ref } from 'vue'
import setup from '../template/setup/shortcuts'

const nav = vi.hoisted(() => ({ next: null as unknown, prev: null as unknown }))

vi.mock('@slidev/client', () => ({ useNav: () => nav }))

test('shortcuts', async () => {
  const next = vi.fn(async () => {})
  const prev = vi.fn(async () => {})
  Object.assign(nav, { next, prev, go: vi.fn(), currentSlideNo: ref(1), clicks: ref(0), clicksStart: ref(0) })

  const slidev = vi.fn()
  const base = ['next_right', 'next_down', 'prev_up'].map(name => ({ name, key: name, fn: slidev, autoRepeat: true }))

  const shortcuts = setup({} as never, base as never) as typeof base

  // Only down and up change, and they keep their keys
  expect(shortcuts[0]).toBe(base[0])
  expect(shortcuts.map(({ name, key }) => [name, key])).toEqual(base.map(({ name, key }) => [name, key]))

  await shortcuts[1].fn()

  expect(next).toHaveBeenCalledTimes(1)

  // Right after a beat starts, up goes to the previous one
  await shortcuts[2].fn()

  expect(prev).toHaveBeenCalledTimes(1)
  expect(slidev).not.toHaveBeenCalled()
})
