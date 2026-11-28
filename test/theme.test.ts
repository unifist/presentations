import { expect, test } from 'vitest'
import theme from '../theme/package.json'

test('theme', () => {
  // Every deck that uses the theme is 16:9 on a 1280x720 canvas
  expect(theme.keywords).toContain('slidev-theme')
  expect(theme.slidev.colorSchema).toBe('dark')
  expect(theme.slidev.defaults).toMatchObject({ aspectRatio: '16/9', canvasWidth: 1280 })
})
