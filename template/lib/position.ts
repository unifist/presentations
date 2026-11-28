// Slides are 16:9: the origin is the center, height runs -1 to 1 going up, and width is in the same units
export const ASPECT = 16 / 9

export function position(x: number, y: number) {
  return { left: `${50 + (x / ASPECT) * 50}%`, top: `${50 - y * 50}%` }
}
