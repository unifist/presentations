<!-- Rows of steps drawn as long as they take. A part is [text, width, color, at, duration, padding]. -->
<script setup lang="ts">
import { fade, motion } from '../../../theme/lib/motion'

export interface Row {
  title: string
  at: number
  parts: [string, number, string, number, number, number?][]
  total: string
  totalAt: number
}

withDefaults(defineProps<{ rows: Row[], y?: number }>(), { y: 360 })
</script>

<template>
  <div class="timeline" :style="{ top: `${y}px` }">
    <template v-for="row in rows" :key="row.title">
      <div class="timeline-title" :style="{ animation: fade(row.at) }">{{ row.title }}</div>
      <div class="timeline-row">
        <div class="timeline-parts">
          <div
            v-for="([text, width, color, at, duration, padding], index) in row.parts"
            :key="index"
            class="timeline-part"
            :style="{
              width: `${width}px`,
              background: `var(--unum-${color})`,
              animation: motion('wipe', duration, at),
              paddingLeft: padding === undefined ? undefined : `${padding}px`
            }"
          >{{ text }}</div>
        </div>
        <div class="timeline-total" :style="{ animation: fade(row.totalAt) }">{{ row.total }}</div>
      </div>
    </template>
    <slot />
  </div>
</template>
