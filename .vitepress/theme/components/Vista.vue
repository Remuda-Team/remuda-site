<script setup lang="ts">
import { ref } from 'vue';
import { vistaOffset, vistaProgress, type VistaLayer } from '../../../lib/scene.ts';
import { onScrollFrame } from '../scroll.ts';

export interface View {
  /** The picture in front of the name, and one behind it. */
  ridge: 'far' | 'mid' | 'near';
  back?: 'far' | 'mid';
  /** The point of the picture, from 0 to 1, that sits in the middle of the band at the ridge line. */
  x: number;
  y: number;
  /** Picture width as a share of the window's. */
  zoom: number;
  /** Brightness. The evening gets darker down the page. */
  light: number;
  flip?: boolean;
}
defineProps<{ view: View }>();

const band = ref<HTMLElement>();
onScrollFrame(() => {
  const element = band.value!;
  const { top, height } = element.getBoundingClientRect();
  if (top > innerHeight * 1.2 || top + height < -innerHeight * 0.2) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = vistaProgress(top, height, innerHeight);
  for (const layer of element.querySelectorAll<HTMLElement>('[data-vista]')) {
    const offset = vistaOffset(layer.dataset.vista as VistaLayer, progress, innerHeight + height, height * 0.42, still);
    layer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  }
});

const srcset = (name: string) => [1440, 2000, 2688].map(width => `/art/${name}-${width}.webp ${width}w`).join(', ');
</script>

<template>
  <div ref="band" class="vista"
    :style="{ '--x': view.x, '--y': view.y, '--zoom': view.zoom, '--light': view.light }"><div class="frame">
    <div class="sky" data-vista="sky"><img src="/art/sky-1440.webp" alt="" loading="lazy" decoding="async"></div>
    <div v-if="view.back" class="land" data-vista="back">
      <img :class="{ flip: view.flip }" :src="`/art/${view.back}-1440.webp`" :srcset="srcset(view.back)" sizes="130vw" alt="" loading="lazy" decoding="async">
    </div>
    <div class="word" data-vista="word"><slot /></div>
    <div class="land" data-vista="ridge">
      <img :class="{ flip: view.flip }" :src="`/art/${view.ridge}-1440.webp`" :srcset="srcset(view.ridge)" sizes="130vw" alt="" loading="lazy" decoding="async">
    </div>
    <div class="ground" />
  </div></div>
</template>

<style scoped>
.vista {
  --band: clamp(400px, 84svh, 900px);
  --ridge: .66;
  /* Sized from the window's width, but on phones from the height, so the land never runs out. */
  --w: max(100vw * var(--zoom), var(--band) * 2.2);
  position: relative; height: var(--band); background: var(--ink);
}
.frame { position: absolute; inset: 0; overflow: hidden; }
/* At a clipped edge, rounding can leave a line of landscape showing. These cover it. */
.vista::before, .vista::after { content: ''; position: absolute; z-index: 1; inset: -2px 0 auto; height: 4px; background: var(--ink); }
.vista::after { inset: auto 0 -2px; }
.sky, .land, .ground { position: absolute; inset: 0; }
.sky { inset: -32% 0; }
.sky img { width: 100%; height: 100%; object-fit: cover; }
.sky img, .land img { max-width: none; filter: brightness(var(--light)); }
.land img {
  position: absolute; width: var(--w); height: auto; aspect-ratio: 16 / 9;
  left: calc(50% - var(--w) * var(--x)); top: calc(var(--band) * var(--ridge) - var(--w) * .5625 * var(--y));
}
.land img.flip { left: calc(50% - var(--w) * (1 - var(--x))); transform: scaleX(-1); }
.word { position: absolute; inset: 0 0 calc(100% - var(--ridge) * 100% - 1.5vw); display: grid; place-items: end center; }
/* The bands melt into the page above and below. */
.ground { background: linear-gradient(var(--ink), transparent 24%, transparent 70%, var(--ink) 97%); }
@media (max-width: 800px) { .vista { --band: clamp(340px, 58svh, 620px); } }
</style>
