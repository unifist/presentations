<!-- The outline of a Bucket around what's in it -->
<script setup lang="ts">
import { fade } from '../../../theme/lib/motion'

withDefaults(defineProps<{ at?: number, x?: number, y?: number, pad?: number }>(), { at: undefined, x: 10, y: -10, pad: 8 })
</script>

<template>
  <div class="bucket" :style="{ left: `${x}px`, top: `${y}px`, padding: `${pad}px`, animation: fade(at) }">
    <slot />
  </div>
</template>
