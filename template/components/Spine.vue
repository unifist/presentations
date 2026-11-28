<!--
  The spine, with its arrows. `lit` facets are white and the rest grey. `names` renames facets, `becomes` renames
  them as you watch.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { arrows as sets, FACETS, frames, HEIGHTS, route } from '../lib/spine'

const props = withDefaults(defineProps<{
  arrows?: keyof typeof sets
  lit?: number[]
  names?: Record<number, string>
  becomes?: Record<number, string>
  alt?: string
}>(), { arrows: undefined, lit: () => [0, 1, 2, 3, 4, 5, 6], names: () => ({}), becomes: () => ({}), alt: undefined })

// Every way between the facets, drawn grey under the arrows when only some are lit
const base = [
  route([0, 6], true),
  ...[2, 1, 0, 4, 5, 6].flatMap(facet => [route([facet, 3]), route([3, facet])]),
  route([3, 2, 4, 1, 5, 0, 6]),
  route([6, 0, 5, 1, 4, 2, 3])
]

const drawn = computed(() => (props.arrows ? sets[props.arrows] : []).map((arrow, index) => {
  const name = `spine-${props.arrows}-${index}`
  const { d, length } = route(arrow.via, arrow.straight)
  const run = (part: string) => `${name}${part} ${arrow.period}s linear ${arrow.delay}s infinite`

  return { d, length, color: `var(--unum-${arrow.color})`, keyframes: frames(name, arrow, length), run }
}))
</script>

<template>
  <svg class="spine" width="600" height="600" viewBox="0 0 720 720" role="img" :aria-label="alt">
    <component :is="'style'">{{ drawn.map(arrow => arrow.keyframes).join('') }}</component>
    <g v-if="lit.length < FACETS.length" class="spine-base">
      <path v-for="way in base" :key="way.d" :d="way.d" />
    </g>
    <circle v-for="(y, facet) in HEIGHTS" :key="y" cx="360" :cy="y" r="12" :class="{ lit: lit.includes(facet) }" />
    <g
      v-for="(arrow, index) in drawn"
      :key="index"
      class="spine-arrow"
      :style="{ animation: arrow.run('g') }"
    >
      <path
        :d="arrow.d"
        :stroke="arrow.color"
        :style="{ strokeDasharray: `${arrow.length}px`, strokeDashoffset: `${arrow.length}px`, animation: arrow.run('d') }"
      />
      <path
        class="spine-head"
        d="M-13.5 -7.5 L1.5 0 L-13.5 7.5 z"
        :fill="arrow.color"
        :style="{ offsetPath: `path('${arrow.d}')`, offsetRotate: 'auto', animation: arrow.run('h') }"
      />
    </g>
    <template v-for="(facet, index) in FACETS" :key="facet">
      <text
        x="396"
        :y="HEIGHTS[index] + 10"
        :class="{ lit: lit.includes(index), leaving: becomes[index] }"
      >{{ names[index] ?? facet }}</text>
      <text v-if="becomes[index]" x="396" :y="HEIGHTS[index] + 10" class="lit coming">{{ becomes[index] }}</text>
    </template>
  </svg>
</template>

<style>
.slidev-layout svg.spine { position: absolute; left: 640px; top: 70px }
.spine path:not(.spine-head) { fill: none; stroke-width: 2.5; stroke-linecap: round }
.spine .spine-base path { stroke: var(--unum-muted) }
.spine .spine-arrow { opacity: 0 }
.spine circle { fill: var(--unum-muted) }
.spine circle.lit { fill: var(--unum-white) }
.spine text {
  font-family: var(--unum-font);
  font-size: 34px;
  font-weight: 600;
  fill: var(--unum-faint);
  stroke: var(--unum-background);
  stroke-width: 8;
  paint-order: stroke;
  stroke-linejoin: round;
}
.spine text.lit { fill: var(--unum-white) }
.spine text.leaving { animation: fadeOut 0.8s ease-in 0.6s forwards }
.spine text.coming { opacity: 0; animation: fadeIn 0.8s ease-out 0.6s both }
</style>
