<!-- Where a Slide's facts come from, small at its foot -->
<script setup lang="ts">
import Marked from './Marked.vue'

defineProps<{ text: string }>()
</script>

<template>
  <div class="source">
    <Marked :text="text" />
  </div>
</template>
