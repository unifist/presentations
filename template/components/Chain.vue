<!-- Terms in the order one leads to the next: :links="[['Issue', 'Something wrong.']]" -->
<script setup lang="ts">
defineProps<{ links: string[][] }>()
</script>

<template>
  <div class="chain">
    <template v-for="([term, meaning], index) in links" :key="term">
      <div v-if="index" class="chain-arrow">→</div>
      <div class="chain-link">
        <div class="chain-term">{{ term }}</div>
        <div class="chain-meaning">{{ meaning }}</div>
      </div>
    </template>
  </div>
</template>
