<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { wordLight } from '../../../lib/scene.ts';
import { follow, trailOffset } from '../../../lib/trail.ts';
import { onScrollFrame } from '../scroll.ts';

// The one text that trails the scroll, because it follows the landscape. Its words light up as you reach them.
const props = defineProps<{ text: string }>();
const words = props.text.split(' ');
const LIMIT = 24;
const block = ref<HTMLElement>();
let at = 0;
let last = 0;
let request = 0;

function frame(time: number) {
  const { scrollY } = window;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  at = still ? scrollY : follow(at, scrollY, Math.max(0, time - last));
  last = time;
  block.value!.style.translate = `0 ${trailOffset(scrollY - at, LIMIT).toFixed(2)}px`;
  request = at === scrollY ? 0 : requestAnimationFrame(frame);
}
function start() {
  if (request) return;
  last = performance.now();
  request = requestAnimationFrame(frame);
}

onScrollFrame(() => {
  const element = block.value!;
  const { top, height } = element.getBoundingClientRect();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Starts as the text comes into view. Done while all of it is still comfortably on screen.
  const progress = still ? 1 : (innerHeight * 0.88 - top) / (height + innerHeight * 0.2);
  element.querySelectorAll('span').forEach((word, i) =>
    word.style.setProperty('--lit', `${Math.round(wordLight(i, words.length, progress) * 100)}%`));
});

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
  <div ref="block" class="reason">
    <p class="says"><template v-for="(word, i) in words" :key="i"><span>{{ word }}</span>{{ ' ' }}</template></p>
    <div class="more"><slot /></div>
  </div>
</template>

<style scoped>
.reason { margin: 0 var(--pad); padding: clamp(16px, 4svh, 44px) 0 15vh; }
.says {
  max-width: 24em; text-wrap: balance;
  font: 700 clamp(30px, 3.4vw, 54px)/1.06 var(--display); letter-spacing: -.015em;
}
span { color: color-mix(in srgb, var(--bone) var(--lit, 100%), #969188); }
.more { max-width: 56ch; margin-top: clamp(28px, 3.4vw, 52px); font-size: clamp(18px, 1.3vw, 20px); color: #bab7ae; text-wrap: pretty; }
</style>
