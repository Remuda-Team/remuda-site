<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { follow, trailOffset } from '../../../lib/trail.ts';

// The one text that trails the scroll, because it follows the landscape. Everything else scrolls normally.
const LIMIT = 24;
const text = ref<HTMLElement>();
let at = 0;
let last = 0;
let request = 0;

function frame(time: number) {
  const { scrollY } = window;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  at = still ? scrollY : follow(at, scrollY, Math.max(0, time - last));
  last = time;
  text.value!.style.translate = `0 ${trailOffset(scrollY - at, LIMIT).toFixed(2)}px`;
  request = at === scrollY ? 0 : requestAnimationFrame(frame);
}
function start() {
  if (request) return;
  last = performance.now();
  request = requestAnimationFrame(frame);
}

onMounted(() => {
  at = window.scrollY;
  addEventListener('scroll', start, { passive: true });
});
onUnmounted(() => {
  removeEventListener('scroll', start);
  cancelAnimationFrame(request);
});
</script>

<template>
  <div ref="text" class="reason"><slot /></div>
</template>
