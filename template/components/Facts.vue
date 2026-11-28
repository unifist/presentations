<!-- Short headed facts, one under another: [heading, text, color?] -->
<script setup lang="ts">
defineProps<{ items: string[][] }>()
</script>

<template>
  <div class="facts">
    <div v-for="([heading, text, color], index) in items" :key="index" class="fact" :class="color">
      <div class="fact-heading">{{ heading }}</div>
      <div class="fact-text">{{ text }}</div>
    </div>
  </div>
</template>
