// Down goes to the next beat. Up restarts the current one, or goes to the previous one if it just started.
import { useNav } from '@slidev/client'
import { defineShortcutsSetup } from '@slidev/types'
import { useBeats } from '../lib/beats'

export default defineShortcutsSetup((_, shortcuts) => {
  const { down, up } = useBeats(useNav())
  const beats: Partial<Record<string, () => Promise<void>>> = { next_down: down, prev_up: up }

  return shortcuts.map(shortcut => {
    const fn = beats[shortcut.name!]
    return fn ? { ...shortcut, fn } : shortcut
  })
})
