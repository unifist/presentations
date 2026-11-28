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

// Hides the Slide for an instant, so everything on it that moves starts over
function restart(slide: number) {
  document.querySelectorAll<HTMLElement>(`.slidev-page-${slide}`).forEach(page => {
    const { display } = page.style

    page.style.display = 'none'
    void page.offsetHeight
    page.style.display = display
  })
}

// Resolves once what just changed has been drawn
function drawn() {
  return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

export function useBeats(nav: BeatNav) {
  let started = Date.now()

  watch([nav.currentSlideNo, nav.clicks], () => { started = Date.now() })

  // A Slide's first beat starts over with the Slide. A click is stepped back with motion held, then forward again.
  async function replay() {
    const slide = nav.currentSlideNo.value
    const clicks = nav.clicks.value

    if (clicks <= nav.clicksStart.value) return restart(slide)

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
