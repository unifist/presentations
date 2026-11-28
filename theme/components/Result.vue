<!-- What a Slide shows: a colored number, what it counts, and what it means -->
<script setup lang="ts">
import { fade } from '../lib/motion'

withDefaults(defineProps<{
  number: string
  color?: string
  at?: number
  takeaway?: string
  takeawayAt?: number
  takeawayTop?: number
  takeawayLeft?: number
  takeawayWidth?: number
  minor?: boolean
  x?: number
  y?: number
}>(), {
  color: 'green', takeawayTop: 604, takeawayLeft: 620, takeawayWidth: 600,
  at: undefined, takeaway: undefined, takeawayAt: undefined, x: undefined, y: undefined
})
</script>

<template>
  <div
    class="result"
    :class="{ minor }"
    :style="{
      animation: fade(at),
      left: x === undefined ? undefined : `${x}px`,
      top: y === undefined ? undefined : `${y}px`
    }"
  >
    <strong :class="color">{{ number }}</strong>
    <span><slot /></span>
  </div>
  <div
    v-if="takeaway"
    class="takeaway result-takeaway"
    :style="{ animation: fade(takeawayAt), top: `${takeawayTop}px`, left: `${takeawayLeft}px`, width: `${takeawayWidth}px` }"
  >
    {{ takeaway }}
  </div>
</template>
