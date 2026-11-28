<!-- Every source, as [name, citation] -->
<script setup lang="ts">
import Marked from './Marked.vue'

defineProps<{ items: string[][] }>()
</script>

<template>
  <div class="sources">
    <div v-for="[name, citation] in items" :key="name" class="sources-entry">
      <strong>{{ name }}</strong> <Marked :text="citation" />
    </div>
  </div>
</template>
