<!-- What the colors in a picture are: :items="[['blue', 'Hardware Issues']]" -->
<script setup lang="ts">
import { fade } from '../lib/motion'

// An item is [color, name, width of its swatch?]
defineProps<{ items: string[][], at?: number }>()
</script>

<template>
  <div class="unum-legend" :style="{ animation: fade(at) }">
    <span v-for="[color, name, width] in items" :key="name" class="unum-key">
      <i :style="{ background: `var(--unum-${color})`, width: width && `${width}px` }" />{{ name }}
    </span>
  </div>
</template>
