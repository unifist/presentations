// CSS animations, timed in seconds from when the Slide is shown. The keyframes are in styles/motion.css.
function seconds(time: number) {
  return `${Number(time.toFixed(3))}s`
}

export function motion(name: string, duration: number, at: number) {
  return `${name} ${seconds(duration)} ease-out ${seconds(at)} both`
}

// Fades in at one time, and out at another if it leaves
export function fade(at?: number, until?: number, over = 0.8, away = 0.6) {
  const steps = []

  if (at !== undefined) steps.push(motion('fadeIn', over, at))
  if (until !== undefined) steps.push(`fadeOut ${seconds(away)} ease-in ${seconds(until)} forwards`)

  return steps.join(', ')
}
