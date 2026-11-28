<!--
  A bar a week: ten regular Issues with the unsolved ones on top, and the steps a search takes.
  A week is [name, unsolved, at]. A spark Bucket piles up beside them, a [count, at] each time it grows, with a line
  marking the week it was `added`.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { fade, motion } from '../lib/motion'

const props = withDefaults(defineProps<{
  weeks: [string, number, number][]
  gap?: number
  note?: string
  spark?: { name: string, x: number, grows: [number, number][], added?: [string, number] }
}>(), { gap: 180, note: undefined, spark: undefined })

// The bottom of every bar, ten high an Issue
const BASE = 600

const bars = computed(() => props.weeks.map(([name, unsolved, at], index) => ({
  name,
  unsolved,
  at,
  left: `${80 + props.gap * index}px`
})))

// Just before the first week with nothing unsolved
const mark = computed(() => 80 + props.gap * props.weeks.findIndex(([, unsolved]) => !unsolved) - 23)

const piled = computed(() => {
  let below = 0

  return props.spark!.grows.map(([count, at], index, grows) => {
    const height = (count - below) * 10
    below = count

    return {
      count,
      at,
      height: `${height}px`,
      top: `${BASE - count * 10}px`,
      label: `${BASE - count * 10 - 38}px`,
      shown: fade(at + 0.5, index < grows.length - 1 ? grows[index + 1][1] : undefined, 0.4, 0.3)
    }
  })
})
</script>

<template>
  <div class="weeks">
    <template v-for="bar in bars" :key="bar.name">
      <div
        class="week-regular"
        :class="{ top: !bar.unsolved }"
        :style="{ left: bar.left, top: `${BASE - 100}px`, height: '100px', animation: motion('growUp', 0.6, bar.at) }"
      />
      <div
        v-if="bar.unsolved"
        class="week-unsolved"
        :style="{
          left: bar.left,
          top: `${BASE - 100 - bar.unsolved * 10}px`,
          height: `${bar.unsolved * 10}px`,
          animation: motion('growUp', 0.5, bar.at + 0.5)
        }"
      />
      <div
        class="week-steps"
        :style="{ left: bar.left, top: `${BASE - 138 - bar.unsolved * 10}px`, animation: fade(bar.at + 0.8) }"
      >{{ 11 + bar.unsolved }}</div>
      <div class="week-name" :style="{ left: bar.left }">{{ bar.name }}</div>
    </template>
    <template v-if="spark">
      <template v-if="spark.added">
        <div class="added-line" :style="{ left: `${mark}px`, animation: fade(spark.added[1]) }" />
        <div class="added" :style="{ left: `${mark + 12}px`, animation: fade(spark.added[1]) }">{{ spark.added[0] }}</div>
      </template>
      <template v-for="part in piled" :key="part.count">
        <div
          class="week-spark"
          :style="{ left: `${spark.x}px`, top: part.top, height: part.height, animation: motion('growUp', 0.5, part.at) }"
        />
        <div class="week-count" :style="{ left: `${spark.x}px`, top: part.label, animation: part.shown }">{{ part.count }}</div>
      </template>
      <div class="week-name" :style="{ left: `${spark.x}px` }">{{ spark.name }}</div>
    </template>
    <div class="week-axis" />
    <div v-if="note" class="week-note">{{ note }}</div>
  </div>
</template>
