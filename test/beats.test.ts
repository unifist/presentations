import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import { useBeats } from '../template/lib/beats'

// Slidev's navigation, with a record of each go and whether motion was held while it happened
function fakeNav(clicks = 0) {
  const nav = {
    currentSlideNo: ref(2),
    clicks: ref(clicks),
    clicksStart: ref(0),
    went: [] as [number, number, boolean][],
    next: vi.fn(async () => { nav.clicks.value += 1 }),
    prev: vi.fn(async () => { nav.clicks.value -= 1 }),
    go: vi.fn(async (no: number | string, clicks = 0) => {
      nav.went.push([Number(no), clicks, document.documentElement.classList.contains('unum-still')])
      nav.currentSlideNo.value = Number(no)
      nav.clicks.value = clicks
    })
  }
  return nav
}

let scope = effectScope()

function beats(nav: ReturnType<typeof fakeNav>) {
  return scope.run(() => useBeats(nav))!
}

async function wait(milliseconds: number) {
  await nextTick()
  await vi.advanceTimersByTimeAsync(milliseconds)
}

// Up, letting the frames it waits on happen
async function press(up: () => Promise<void>) {
  const pressed = up()
  await vi.advanceTimersByTimeAsync(50)
  await pressed
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date', 'setTimeout', 'requestAnimationFrame'] })
  scope = effectScope()
})

afterEach(() => {
  scope.stop()
  vi.useRealTimers()
})

test('useBeats', async () => {
  const nav = fakeNav()
  const { up } = beats(nav)

  // A beat started some other way, like a clicker, is timed too
  await wait(2000)
  nav.clicks.value = 2
  await wait(500)
  await press(up)

  expect(nav.prev).toHaveBeenCalledTimes(1)

  // And so is a slide change
  await wait(2000)
  nav.currentSlideNo.value = 3
  await wait(500)
  await press(up)

  expect(nav.prev).toHaveBeenCalledTimes(2)
})

test('down', async () => {
  const nav = fakeNav(2)
  const { down, up } = beats(nav)

  await down()

  expect(nav.next).toHaveBeenCalledTimes(1)

  // Pressed while a beat is still restarting, it goes on from the restarted beat
  await wait(1000)
  const restarting = up()
  await press(down)
  await restarting

  expect(nav.clicks.value).toBe(4)
})

test('up', async () => {
  const nav = fakeNav(2)
  const { up } = beats(nav)

  // A second in, up restarts the beat: back one with motion held, then forward again
  await wait(1000)
  await press(up)

  expect(nav.went).toEqual([[2, 1, true], [2, 2, false]])
  expect(nav.prev).not.toHaveBeenCalled()
  expect(document.documentElement.classList.contains('unum-still')).toBe(false)

  // Pressed again right after the restart, it goes to the previous beat
  await wait(500)
  await press(up)

  expect(nav.prev).toHaveBeenCalledTimes(1)

  // The first beat of a slide replays by drawing the slide again
  const page = document.createElement('div')
  page.className = 'slidev-page-2'
  const drawn: string[] = []
  Object.defineProperty(page, 'offsetHeight', { get: () => { drawn.push(page.style.display); return 0 } })
  document.body.append(page)

  nav.clicks.value = 0
  nav.went.length = 0
  await wait(1000)
  await press(up)

  expect(drawn).toEqual(['none'])
  expect(page.style.display).toBe('')
  expect(nav.went).toEqual([])
  expect(nav.prev).toHaveBeenCalledTimes(1)

  await press(up)

  expect(nav.prev).toHaveBeenCalledTimes(2)

  // Pressed twice faster than the restart is drawn, it still lands on the previous beat
  nav.clicks.value = 2
  await wait(1000)
  const restarting = up()
  await press(up)
  await restarting

  expect(nav.clicks.value).toBe(1)
})
