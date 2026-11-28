import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'happy-dom',
    include: ['test/**/*.test.ts'],
    alias: { vue: 'vue/dist/vue.esm-bundler.js' },
    coverage: {
      provider: 'v8',
      all: true,
      include: ['template/**/*.{ts,vue}'],
      reporter: ['text'],
      thresholds: { lines: 100, functions: 100, branches: 100, statements: 100 }
    }
  }
})
