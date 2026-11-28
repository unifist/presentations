<!-- What a Slide shows: a colored number and what it counts, with what it means beside it -->
<script setup lang="ts">
import { fade } from '../lib/motion'

withDefaults(defineProps<{
  number: string
  color?: string
  at?: number
  takeaway?: string
  takeawayAt?: number
  minor?: boolean
  x?: number
}>(), { color: 'green', at: undefined, takeaway: undefined, takeawayAt: undefined, x: undefined })
</script>

<template>
  <div class="outcome" :class="{ minor }" :style="{ left: x === undefined ? undefined : `${x}px` }">
    <div class="result" :style="{ animation: fade(at) }">
      <strong :class="color">{{ number }}</strong>
      <span><slot /></span>
    </div>
    <div v-if="takeaway" class="takeaway" :style="{ animation: fade(takeawayAt) }">{{ takeaway }}</div>
  </div>
</template>
