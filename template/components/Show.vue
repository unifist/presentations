<!-- A Block that comes and goes on its own: <Show :at="0.6" :until="6">...</Show> -->
<script setup lang="ts">
import { fade } from '../lib/motion'

defineProps<{ at?: number, until?: number }>()
</script>

<template>
  <div :style="{ animation: fade(at, until) }">
    <slot />
  </div>
</template>
