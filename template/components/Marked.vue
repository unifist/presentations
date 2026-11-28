<!-- Words with what's between *asterisks* emphasized -->
<script setup lang="ts">
import { emphasized } from '../lib/emphasis'

defineProps<{ text: string }>()
</script>

<template>
  <span><component :is="emphasis ? 'em' : 'span'" v-for="([part, emphasis], index) in emphasized(text)" :key="index">{{
    part
  }}</component></span>
</template>
