<!--
  Draws what a Slide was planned to hold. It adds no wrapper of its own, so lines of text sit side by side and
  alternate.
-->
<script setup lang="ts">
import type { Component } from 'vue'
import type { Item } from '../lib/plan'
import Alt from './Alt.vue'
import At from './At.vue'
import Bucket from './Bucket.vue'
import Buckets from './Buckets.vue'
import Chain from './Chain.vue'
import Change from './Change.vue'
import Facts from './Facts.vue'
import Figures from './Figures.vue'
import Legend from './Legend.vue'
import Numbered from './Numbered.vue'
import Panel from './Panel.vue'
import Pile from './Pile.vue'
import Result from './Result.vue'
import Show from './Show.vue'
import Source from './Source.vue'
import Sources from './Sources.vue'
import Spine from './Spine.vue'
import Timeline from './Timeline.vue'
import Weeks from './Weeks.vue'

defineProps<{ items: Item[] }>()

const pieces: Record<string, Component> = {
  Alt, At, Bucket, Buckets, Chain, Change, Facts, Figures, Legend, Numbered, Panel, Pile, Result, Show, Source, Sources, Spine,
  Timeline, Weeks
}
</script>

<template>
  <template v-for="(item, index) in items" :key="index">
    <VClick v-if="item.beat">
      <p :class="item.class">{{ item.text }}</p>
    </VClick>
    <p v-else-if="item.piece === 'line'" :class="item.class">{{ item.text }}</p>
    <p v-else-if="item.piece === 'wrapped'" class="note"><span :class="item.class">{{ item.text }}</span></p>
    <ul v-else-if="item.piece === 'bullets'" :class="item.class">
      <li v-for="[term, meaning] in item.points" :key="term">
        <strong>{{ term }}</strong>{{ meaning ? ` - ${meaning}` : ' -\u00a0' }}
      </li>
    </ul>
    <template v-else-if="item.piece === 'turn'">
      <div class="stage" :class="item.turn!.color">{{ item.turn!.name }}</div>
      <div v-if="item.turn!.before" class="stage-before">{{ item.turn!.before }}</div>
      <ul>
        <li v-for="[term, meaning] in item.turn!.points" :key="term">
          <strong>{{ term }}</strong> - {{ meaning }}
        </li>
      </ul>
      <div v-if="item.turn!.after" class="stage-after">{{ item.turn!.after }}</div>
    </template>
    <div v-else-if="!pieces[item.piece]" :class="[item.piece, item.class]">
      <Blocks :items="item.children!" />
    </div>
    <component :is="pieces[item.piece]" v-else v-bind="item.props" :class="item.class">
      <template v-if="item.text || item.children" #default>
        {{ item.text }}
        <Blocks v-if="item.children" :items="item.children" />
      </template>
    </component>
  </template>
</template>
