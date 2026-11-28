<!--
  Buckets side by side, filling and draining. An item is [in, out?]. A Bucket starts with all its items unless
  `initial` says how many. An Action under a Bucket flashes each time the count changes.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { fade } from '../../../theme/lib/motion'
import { counts, type Item } from '../lib/counter'

export interface Holding {
  name: string
  x: number
  color: string
  at: number
  nameAt?: number
  items: Item[]
  initial?: number
  action?: { name: string, at: number, dim: number }
}

const props = defineProps<{ base: number, buckets: Holding[] }>()

const drawn = computed(() => props.buckets.map(bucket => {
  const shown = counts(bucket.items, bucket.initial ?? bucket.items.length, bucket.at)

  return {
    ...bucket,
    left: `${bucket.x}px`,
    shown,
    flashes: shown.slice(1).map(([, from]) => `rodFlash 0.4s ease-out ${from}s`).join(', ')
  }
}))
</script>

<template>
  <div class="buckets">
    <template v-for="bucket in drawn" :key="bucket.x">
      <div
        v-for="([arrives, leaves], index) in bucket.items"
        :key="index"
        class="bucket-item"
        :style="{
          left: bucket.left,
          top: `${base - 10 * (index + 1)}px`,
          background: `var(--unum-${bucket.color})`,
          animation: fade(arrives, leaves, 0.3, 0.3)
        }"
      />
      <div
        v-for="[count, from, until] in bucket.shown"
        :key="from"
        class="bucket-count"
        :style="{ left: bucket.left, top: `${base - 10 * count - 38}px`, animation: fade(from, until, 0.3, 0.2) }"
      >{{ count }}</div>
      <div
        class="bucket-name"
        :style="{ left: bucket.left, top: `${base + 10}px`, animation: fade(bucket.nameAt) }"
      >{{ bucket.name }}</div>
      <template v-if="bucket.action">
        <div
          class="bucket-action"
          :style="{
            left: `${bucket.x + 24}px`,
            top: `${base + 40}px`,
            animation: `${fade(bucket.action.at, undefined, 0.6)}, rodDim 0.8s ease-out ${bucket.action.dim}s forwards`
          }"
        />
        <div class="bucket-flash" :style="{ left: `${bucket.x + 24}px`, top: `${base + 40}px`, animation: bucket.flashes }" />
        <div
          class="bucket-action-name"
          :style="{ left: bucket.left, top: `${base + 78}px`, animation: fade(bucket.action.at, undefined, 0.6) }"
        >{{ bucket.action.name }}</div>
      </template>
    </template>
  </div>
</template>

<style>
@keyframes rodFlash { 0%, 100% { opacity: 0 } 30% { opacity: 1 } }
@keyframes rodDim { to { opacity: 0.4 } }
</style>
