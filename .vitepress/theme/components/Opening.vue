<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { layerOffset, MIN_SCENE_HEIGHT, type Layer } from '../../../lib/scene.ts';
import { onScrollFrame } from '../scroll.ts';
import Dust from './Dust.vue';

const back: Layer[] = ['sky'];
const front: Layer[] = ['far', 'mid', 'near'];
const scene = ref<HTMLElement>();

onScrollFrame(scrollY => {
  const element = scene.value!;
  const height = element.offsetHeight;
  if (scrollY > height * 1.1) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const layer of element.querySelectorAll<HTMLElement>('[data-layer]')) {
    const offset = layerOffset(layer.dataset.layer as Layer, scrollY, still);
    layer.style.transform = `translate3d(0, ${offset}px, 0)`;
  }
});

// The layers lean a little away from the mouse, near ones most. Pixels at the window's edge.
const LEAN: Record<Layer, number> = { sky: 3, logo: 5, far: 7, mid: 12, near: 24 };
const aim = { x: 0, y: 0 };
const lean = { x: 0, y: 0 };
let request = 0;

function settle() {
  lean.x += (aim.x - lean.x) * 0.06;
  lean.y += (aim.y - lean.y) * 0.06;
  for (const layer of scene.value!.querySelectorAll<HTMLElement>('[data-layer]')) {
    const most = LEAN[layer.dataset.layer as Layer];
    layer.style.translate = `${(-lean.x * most).toFixed(2)}px ${(-lean.y * most * 0.4).toFixed(2)}px`;
  }
  const moving = Math.abs(aim.x - lean.x) + Math.abs(aim.y - lean.y) > 0.002;
  request = moving ? requestAnimationFrame(settle) : 0;
}
function point(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || window.scrollY > innerHeight) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  aim.x = event.clientX / innerWidth * 2 - 1;
  aim.y = event.clientY / innerHeight * 2 - 1;
  request ||= requestAnimationFrame(settle);
}
onMounted(() => addEventListener('pointermove', point, { passive: true }));
onUnmounted(() => {
  removeEventListener('pointermove', point);
  cancelAnimationFrame(request);
});

const sizes = (name: string) => [1440, 2000, 2688].map(width => `/art/${name}-${width}.webp ${width}w`).join(', ');
</script>

<template>
  <header ref="scene" class="scene" :style="{ minHeight: `${MIN_SCENE_HEIGHT}px` }"><div class="frame">
    <picture v-for="name in back" :key="name">
      <source media="(max-width: 800px)" :srcset="`/art/${name}-phone.webp`">
      <img class="layer" :data-layer="name" :src="`/art/${name}-2000.webp`" :srcset="sizes(name)" sizes="max(100vw, 178vh)" alt="" decoding="async">
    </picture>
    <h1 class="logo" data-layer="logo">
      <img
        src="/art/logo-1000.webp" srcset="/art/logo-1000.webp 1000w, /art/logo-1800.webp 1800w"
        sizes="(max-width: 800px) 80vw, min(56vw, 930px)" width="1800" height="570" alt="Remuda, multiplayer framework">
    </h1>
    <picture v-for="name in front" :key="name">
      <source media="(max-width: 800px)" :srcset="`/art/${name}-phone.webp`">
      <img class="layer" :data-layer="name" :src="`/art/${name}-2000.webp`" :srcset="sizes(name)" sizes="max(100vw, 178vh)" alt="" decoding="async">
    </picture>
    <Dust />
    <div class="mist" />
  </div></header>
</template>

<style scoped>
.scene {
  /* The pictures cover the scene, so this is how tall they are drawn. */
  --tall: max(100svh, 560px);
  --picture: max(var(--tall), 56.25vw);
  /* The land sits this much lower than the picture's middle, to give the logo its sky. */
  --drop: calc(var(--tall) * .13);
  /* Just above the peaks behind the logo, measured from the top. */
  --peaks: calc(var(--tall) / 2 + var(--drop) - var(--picture) * .1);
  position: relative; height: 100svh;
}
.frame { position: absolute; inset: 0; overflow: hidden; }
/* At the clipped edge, rounding can leave a line of landscape showing. This covers it. */
.scene::after { content: ''; position: absolute; inset: auto 0 -2px; height: 6px; background: var(--ink); }
.layer, .logo, .mist { position: absolute; inset: 0; }
.layer { width: 100%; height: 100%; max-width: none; object-fit: cover; will-change: transform;
  scale: 1.04; /* Room to lean. */
}
/* All of the picture's height, so nothing is cut off at the top. The three move together: their cliffs line up. */
.layer:not([data-layer='sky']) { bottom: auto; top: calc((var(--tall) - var(--picture)) / 2 + var(--drop)); height: var(--picture); }
.logo { display: grid; place-items: end center; bottom: auto; height: var(--peaks); will-change: transform; }
.logo img { width: min(56vw, 930px, (var(--peaks) - 78px) * 3.158); height: auto; }
.mist { top: auto; height: 16%; background: linear-gradient(transparent, rgba(18, 18, 17, .75) 60%, var(--ink) 96%); }
@media (max-width: 800px) {
  .scene { --picture: max(var(--tall), 133.4vw); --drop: calc(var(--tall) * .06); --peaks: calc(var(--tall) / 2 + var(--drop) - var(--picture) * .085); }
  .logo img { width: min(80vw, (var(--peaks) - 78px) * 3.158); }
}
/* The opening shot: the camera starts on the sky and comes down. Near things travel furthest, and the logo rises last. */
@media (prefers-reduced-motion: no-preference) {
  [data-layer] { animation: arrive 2.2s cubic-bezier(.16, 1, .3, 1) backwards; }
  [data-layer='sky'] { --from: 1.8%; }
  [data-layer='far'] { --from: 48%; }
  [data-layer='mid'] { --from: 68%; }
  [data-layer='near'] { --from: 100%; }
  [data-layer='logo'] { --from: calc(var(--tall) * .75); animation-duration: 2s; animation-delay: .55s; }
}
@keyframes arrive { from { translate: 0 var(--from); } }
</style>
