<!-- A figure before and after: what changed -->
<script setup lang="ts">
defineProps<{ heading: string, before: string, after: string, text: string }>()
</script>

<template>
  <div class="fact">
    <div class="fact-heading">{{ heading }}</div>
    <div class="change-figures">
      <div>{{ before }}</div>
      <div class="change-arrow">→</div>
      <div>{{ after }}</div>
    </div>
    <div class="fact-text">{{ text }}</div>
  </div>
</template>
