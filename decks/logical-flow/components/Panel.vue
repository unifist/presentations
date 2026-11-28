<!-- One way of doing a search: its heading, the piles, and the steps it takes -->
<script setup lang="ts">
import { fade } from '../../../theme/lib/motion'

defineProps<{
  x: number
  y: number
  heading: string
  at: number
  work: string
  total: string
  done: number
  totalAt?: number
}>()
</script>

<template>
  <div class="panel" :class="{ big: totalAt !== undefined }" :style="{ left: `${x}px`, top: `${y}px` }">
    <div class="panel-heading" :style="{ animation: fade(at) }">{{ heading }}</div>
    <slot />
    <div class="panel-work" :style="{ animation: fade(done) }">
      <span>{{ work }}</span>
      <span v-if="totalAt === undefined" class="panel-total">{{ total }}</span>
    </div>
    <div v-if="totalAt !== undefined" class="panel-total" :style="{ animation: fade(totalAt) }">{{ total }}</div>
  </div>
</template>
