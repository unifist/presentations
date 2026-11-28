<!-- A Slide is labeled with its own label, or else every one after the cover with the deck's title -->
<template>
  <div v-if="$frontmatter.slide?.label || $page > 1" class="label unum-eyebrow">
    {{ $frontmatter.slide?.label ?? $slidev.configs.title }}
  </div>
</template>
