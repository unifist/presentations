// A beat is one step on screen: a Slidev click, or a slide's first state
import { watch, type Ref } from 'vue'

// Up within this long of a beat starting goes to the previous beat instead of restarting it
export const REPLAY_WINDOW = 1000

export interface BeatNav {
  currentSlideNo: Readonly<Ref<number>>
  clicks: Readonly<Ref<number>>
  clicksStart: Readonly<Ref<number>>
  next: () => Promise<void>
  prev: () => Promise<void>
  go: (no: number, clicks?: number) => Promise<void>
}

// Resolves once what just changed has been drawn
function drawn() {
  return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

export function useBeats(nav: BeatNav) {
  let started = Date.now()

  watch([nav.currentSlideNo, nav.clicks], () => { started = Date.now() })

  // Steps back one with motion held, then forward again, so the beat plays from its start
  async function replay() {
    const slide = nav.currentSlideNo.value
    const clicks = nav.clicks.value

    if (clicks <= nav.clicksStart.value) return

    document.documentElement.classList.add('unum-still')
    await nav.go(slide, clicks - 1)
    await drawn()
    document.documentElement.classList.remove('unum-still')
    await nav.go(slide, clicks)
  }

  // Keys take turns, so one pressed while a beat is restarting doesn't undo it
  let moving = Promise.resolve()

  function queue(move: () => Promise<void>) {
    return (moving = moving.then(move, move))
  }

  function down() {
    return queue(() => nav.next())
  }

  function up() {
    if (Date.now() - started < REPLAY_WINDOW) return queue(() => nav.prev())

    // The restart is timed from the press
    started = Date.now()
    return queue(replay)
  }

  return { down, up }
}
