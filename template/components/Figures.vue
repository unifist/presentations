<!-- Columns side by side, each a heading, a figure and what it means: [heading, figure, text, color?] -->
<script setup lang="ts">
defineProps<{ items: string[][] }>()
</script>

<template>
  <div class="figures" :class="{ words: items.some(([, figure]) => figure.length > 6) }">
    <div v-for="([heading, figure, text, color], index) in items" :key="index" class="figure-column" :class="color">
      <div v-if="heading" class="figure-heading">{{ heading }}</div>
      <div class="figure">{{ figure }}</div>
      <div class="figure-text">{{ text }}</div>
    </div>
  </div>
</template>
