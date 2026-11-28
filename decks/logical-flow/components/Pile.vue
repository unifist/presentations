<!--
  A pile of Issues, a letter a square:
    searched one after another: n stays dim, h and H are found blue, g stays orange, m is found orange
    still: - grey, B blue, O orange, . an empty place
    on their own times: x grey fades in, b orange lands in its Bucket, taking `land` seconds
-->
<script setup lang="ts">
import { computed } from 'vue'
import { fade } from '../../../theme/lib/motion'

const props = withDefaults(defineProps<{
  cells: string
  cols?: number
  size?: number
  at?: number
  from?: number
  step?: number
  times?: number[]
  land?: number
}>(), { cols: undefined, size: 28, at: undefined, from: 0, step: 0.175, times: () => [], land: 0.7 })

const looks: Record<string, [string?, string?]> = {
  n: ['dim', 'chkN'], h: ['dim', 'chkH'], H: ['blue', 'chkHB'], g: ['orange', 'chkG'], m: ['dim', 'chkM'],
  '-': ['muted'], B: ['blue'], O: ['orange'], '.': [], x: ['muted'], b: ['orange']
}

function time(seconds: number) {
  return `${Number(seconds.toFixed(3))}s`
}

const squares = computed(() => [...props.cells].map((letter, index) => {
  const [color, check] = looks[letter]
  const steps = []

  if (props.at !== undefined) steps.push(fade(props.at, undefined, 0.4))
  if (check) steps.push(`${check} ${time(props.step)} linear ${time(props.from + props.step * index)} both`)
  if (letter === 'x') steps.push(fade(props.times[index], undefined, 0.4))
  if (letter === 'b') steps.push(`bkt ${time(props.land)} linear ${time(props.times[index])} both`)

  return { background: color && `var(--unum-${color})`, animation: steps.join(', ') }
}))
</script>

<template>
  <div class="pile" :class="{ large: size > 28 }" :style="{ gridTemplateColumns: `repeat(${cols ?? cells.length}, ${size}px)` }">
    <div v-for="(square, index) in squares" :key="index" :style="{ ...square, width: `${size}px`, height: `${size}px` }" />
  </div>
</template>

<style>
@keyframes chkN {
  0% { background: var(--unum-dim); box-shadow: 0 0 0 0 transparent }
  1% { background: var(--unum-dim); box-shadow: 0 0 0 2px var(--unum-white) }
  100% { background: var(--unum-muted); box-shadow: 0 0 0 0 transparent }
}
@keyframes chkH {
  0% { background: var(--unum-dim); box-shadow: 0 0 0 0 transparent }
  1% { background: var(--unum-dim); box-shadow: 0 0 0 2px var(--unum-white) }
  100% { background: var(--unum-blue); box-shadow: 0 0 0 0 transparent }
}
@keyframes chkHB {
  0% { background: var(--unum-blue); box-shadow: 0 0 0 0 transparent }
  1% { background: var(--unum-blue); box-shadow: 0 0 0 2px var(--unum-white) }
  100% { background: var(--unum-blue); box-shadow: 0 0 0 0 transparent }
}
@keyframes chkG {
  0% { background: var(--unum-orange); box-shadow: 0 0 0 0 transparent }
  1% { background: var(--unum-orange); box-shadow: 0 0 0 2px var(--unum-white) }
  100% { background: var(--unum-orange); box-shadow: 0 0 0 0 transparent }
}
@keyframes chkM {
  0% { background: var(--unum-dim); box-shadow: 0 0 0 0 transparent }
  1% { background: var(--unum-dim); box-shadow: 0 0 0 2px var(--unum-white) }
  100% { background: var(--unum-orange); box-shadow: 0 0 0 0 transparent }
}
@keyframes bkt {
  0% { opacity: 0; box-shadow: 0 0 0 2px var(--unum-white) }
  15% { opacity: 1; box-shadow: 0 0 0 2px var(--unum-white) }
  100% { opacity: 1; box-shadow: 0 0 0 0 transparent }
}
</style>
