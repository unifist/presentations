<!-- Names in order, in a grid: [number, name] -->
<script setup lang="ts">
defineProps<{ items: string[][] }>()
</script>

<template>
  <div class="numbered">
    <div v-for="[number, name] in items" :key="number" class="numbered-entry">
      <span class="number">{{ number }}</span>
      <span class="numbered-name">{{ name }}</span>
    </div>
  </div>
</template>
