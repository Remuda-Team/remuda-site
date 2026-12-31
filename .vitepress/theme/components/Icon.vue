<script setup lang="ts">
import { computed } from 'vue';
import { icons } from '../../../data/icons.ts';

// Decoration only: the words beside it say the same thing. Set --hole to the colour behind it.
const props = defineProps<{ name: string }>();

// Each icon shows its own part of the wear, so no two are chipped alike.
const place = computed(() => {
  const at = Object.keys(icons).indexOf(props.name);
  return `${at * 37 % 100}% ${at * 61 % 100}%`;
});
</script>

<template>
  <svg class="icon" :class="{ worn: name !== 'lua' }" :style="{ '--place': place }" viewBox="0 0 64 64" aria-hidden="true" v-html="icons[name]" />
</template>

<style>
.icon { fill: currentColor; overflow: visible; }
.icon.worn { filter: url(#worn); mask: url(/art/wear.webp) var(--place) / 260%; }
.icon .line { fill: none; stroke: currentColor; }
.icon .hole { fill: var(--hole, var(--ink)); stroke: var(--hole, var(--ink)); }
.icon .hole:not([stroke-width]) { stroke: none; }
.icon .hole.line { fill: none; }
</style>
