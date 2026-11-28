import { expect, test } from 'vitest'
import theme from '../template/package.json'
import config from '../template/vite.config'

test('theme', () => {
  // Every deck that uses the theme is 16:9 on a 1280x720 canvas
  expect(theme.keywords).toContain('slidev-theme')
  expect(theme.slidev.colorSchema).toBe('dark')
  expect(theme.slidev.defaults).toMatchObject({ aspectRatio: '16/9', canvasWidth: 1280 })
})

test('vite.config', () => {
  // Words come out as they're typed: no curled quotes, and HTML still works
  expect(config.slidev.markdown.markdownOptions).toMatchObject({ typographer: false, html: true })
})
