<!-- Centers a Block on a point: <At :x="0.8" :y="-0.5">...</At> -->
<script setup lang="ts">
import { computed } from 'vue'
import { position } from '../lib/position'

const props = withDefaults(defineProps<{ x?: number, y?: number }>(), { x: 0, y: 0 })

const style = computed(() => position(props.x, props.y))
</script>

<template>
  <div class="unum-at" :style="style">
    <slot />
  </div>
</template>
