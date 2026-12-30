<script setup lang="ts">
import { ref } from 'vue';
import { layerOffset, MIN_SCENE_HEIGHT, type Layer } from '../../../lib/scene.ts';
import { onScrollFrame } from '../scroll.ts';

const back: Layer[] = ['sky'];
const front: Layer[] = ['far', 'mid', 'near'];
const scene = ref<HTMLElement>();

onScrollFrame(scrollY => {
  const element = scene.value!;
  const height = element.offsetHeight;
  if (scrollY > height * 1.1) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const layer of element.querySelectorAll<HTMLElement>('[data-layer]')) {
    const offset = layerOffset(layer.dataset.layer as Layer, scrollY, height, still);
    layer.style.transform = `translate3d(0, ${offset}px, 0)`;
  }
});

const sizes = (name: string) => [1440, 2000, 2688].map(width => `/art/${name}-${width}.webp ${width}w`).join(', ');
</script>

<template>
  <header ref="scene" class="scene" :style="{ minHeight: `${MIN_SCENE_HEIGHT}px` }">
    <picture v-for="name in back" :key="name">
      <source media="(max-width: 800px)" :srcset="`/art/${name}-phone.webp`">
      <img class="layer" :data-layer="name" :src="`/art/${name}-2000.webp`" :srcset="sizes(name)" sizes="max(100vw, 178vh)" alt="" decoding="async">
    </picture>
    <h1 class="logo" data-layer="logo">
      <img
        src="/art/logo-1000.webp" srcset="/art/logo-1000.webp 1000w, /art/logo-1836.webp 1836w"
        sizes="(max-width: 800px) 86vw, min(60vw, 1000px)" width="1836" height="548" alt="Remuda, multiplayer framework">
    </h1>
    <picture v-for="name in front" :key="name">
      <source media="(max-width: 800px)" :srcset="`/art/${name}-phone.webp`">
      <img class="layer" :data-layer="name" :src="`/art/${name}-2000.webp`" :srcset="sizes(name)" sizes="max(100vw, 178vh)" alt="" decoding="async">
    </picture>
    <div class="mist" />
  </header>
</template>

<style scoped>
/* The clip ends inside the solid part of the mist. At the very edge, rounding can leave a line of landscape showing. */
.scene { position: relative; height: 100svh; overflow: hidden; clip-path: inset(0 0 3px); }
.layer, .logo, .mist { position: absolute; inset: 0; }
.layer { width: 100%; height: 100%; max-width: none; object-fit: cover; will-change: transform;
  /* On very wide windows the picture is taller than the scene. Showing its lower end would lift the trees into the logo. */
  object-position: center 50%;
}
/* Where the script puts it before any scrolling, so nothing jumps when the script starts. */
.layer[data-layer='far'] { transform: translate3d(0, -15%, 0); }
.logo { display: grid; place-items: center; padding-bottom: 27vh; will-change: transform; }
.logo img { width: min(60vw, 1000px); height: auto; filter: drop-shadow(0 6px 22px rgba(20, 12, 6, .4)); }
.mist { top: auto; height: 16%; background: linear-gradient(transparent, rgba(18, 18, 17, .75) 60%, var(--ink) 96%); }
@media (max-width: 800px) {
  .logo { padding-bottom: 24vh; }
  .logo img { width: 86vw; }
}
</style>
