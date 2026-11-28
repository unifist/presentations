<!-- The one template: every Slide of every deck is its title and its Blocks. The first Slide is the cover. -->
<script setup lang="ts">
import { computed } from 'vue'
import Blocks from '../components/Blocks.vue'
import type { Slide } from '../lib/deck'
import { plan } from '../lib/plan'

const props = defineProps<{ slide: Slide }>()

const planned = (cover: boolean) => plan(props.slide, cover)
const first = computed(() => planned(true))
const rest = computed(() => planned(false))
</script>

<template>
  <div class="slidev-layout" :class="($page === 1 ? first : rest).classes">
    <h1>{{ slide.title }}</h1>
    <Blocks :items="($page === 1 ? first : rest).items" />
  </div>
</template>
