<script setup lang="ts">
import type { systems } from '../../../data/features.ts';
import { contour } from '../../../lib/contour.ts';
import { icons } from '../../../data/icons.ts';
import Icon from './Icon.vue';
import MarkedText from './MarkedText.vue';

defineProps<{ system: (typeof systems)[number] }>();

const hills = [
  { x: 190, y: 250, size: 330, seed: 1 }, { x: 1230, y: 420, size: 400, seed: 5 }, { x: 640, y: 760, size: 330, seed: 9 },
];
const lines = hills.flatMap(hill => [1, 0.82, 0.65, 0.49, 0.34, 0.2].map(share => contour(hill.x, hill.y, hill.size * share, hill.seed)));

// The ring is round one player: the server sends them the riders inside it and leaves out the rest.
const you = { x: 800, y: 370 };
const near = [{ x: 705, y: 290 }, { x: 905, y: 320 }, { x: 830, y: 480 }];
const away = [{ x: 505, y: 215 }, { x: 1345, y: 300 }, { x: 530, y: 440 }, { x: 1330, y: 560 }];
// A line from your picture to theirs, stopping short of both.
function link(to: { x: number; y: number }) {
  const [x, y] = [to.x - you.x, to.y - you.y];
  const long = Math.hypot(x, y);
  const at = (far: number) => `${(you.x + x / long * far).toFixed(1)} ${(you.y + y / long * far).toFixed(1)}`;
  return `M${at(50)}L${at(long - 34)}`;
}
const spot = (at: { x: number; y: number }, size: number) => `translate(${at.x - size / 2} ${at.y - size / 2}) scale(${size / 64})`;

// Where each note is pinned, as shares of the map. In the order of the features.
const pins = [[17, 71.5], [84, 7], [69.5, 38], [43, 80], [72, 80]];
// On small screens the notes sit below the map, so each repeats its drawing.
const drawings = ['hall', 'cross', 'ring', 'key', 'badge'];
</script>

<template>
  <div class="servers">
    <h3 class="system">{{ system.name }}</h3>
    <svg class="map" viewBox="0 0 1440 820" aria-hidden="true">
      <pattern id="wear" width="200" height="200" patternUnits="userSpaceOnUse"><image href="/art/wear.webp" width="200" height="200" /></pattern>
      <mask id="inked" class="inked" maskUnits="userSpaceOnUse" width="1440" height="820"><rect width="1440" height="820" fill="url(#wear)" /></mask>
      <g class="contours"><path v-for="line in lines" :key="line" :d="line" /></g>
      <circle class="ring" :cx="you.x" :cy="you.y" r="180" />
      <path v-for="rider in near" :key="rider.x" class="sent" :d="link(rider)" />
      <path class="leap" d="M530 190C680 40 990 20 1140 112" />
      <path class="cross" d="m1140 96 32 32m0-32-32 32" />
      <g mask="url(#inked)"><g filter="url(#worn)">
        <g v-for="rider in away" :key="rider.x" class="away" :transform="spot(rider, 46)" v-html="icons.rider" />
        <g v-for="rider in near" :key="rider.x" class="drawn" :transform="spot(rider, 50)" v-html="icons.rider" />
        <g class="drawn" :transform="spot(you, 76)" v-html="icons.rider" />
        <g class="drawn" :transform="spot({ x: 295, y: 512 }, 112)" v-html="icons.hall" />
        <g class="drawn" :transform="spot({ x: 648, y: 620 }, 60)" v-html="icons.key" />
        <g class="drawn" :transform="spot({ x: 1072, y: 592 }, 88)" v-html="icons.badge" />
      </g></g>
    </svg>
    <dl>
      <div v-for="(feature, i) in system.features" :key="feature.name" :style="{ '--x': `${pins[i][0]}%`, '--y': `${pins[i][1]}%` }">
        <Icon :name="drawings[i]" />
        <dt>{{ feature.name }}</dt>
        <dd><MarkedText :text="feature.text" />{{ ' ' }}<span v-if="feature.status !== 'Planned'" class="status-tag">{{ feature.status }}</span></dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.servers { position: relative; max-width: 1760px; margin: 0 auto clamp(90px, 9vw, 140px); }
.system { position: absolute; z-index: 1; left: clamp(20px, 4vw, 64px); top: 0; }
.map { display: block; width: 100%; fill: var(--bone); mask: linear-gradient(#000 84%, transparent); }
.map path, .map circle { vector-effect: non-scaling-stroke; }
.contours, .ring, .sent, .leap, .cross { fill: none; }
.contours { stroke: #35322d; stroke-width: 1.5; }
.ring { stroke: var(--bone); stroke-width: 2.5; stroke-dasharray: 9 8; }
.sent { stroke: #8b877e; stroke-width: 1.5; }
.leap { stroke: var(--dust); stroke-width: 2.5; stroke-dasharray: 3 9; stroke-linecap: round; }
.cross { stroke: var(--bone); stroke-width: 6; }
.inked { mask-type: alpha; }
.away { fill: #6f6b63; }
.map :deep(.hole) { fill: var(--ink); }
.map :deep(.hole.line) { fill: none; stroke: var(--ink); }
dl { margin: 0; font-size: clamp(16px, 1vw, 19px); line-height: 1.4; text-shadow: 0 0 5px var(--ink), 0 0 5px var(--ink), 0 0 5px var(--ink); }
.status-tag { text-shadow: none; }
dt { font-weight: 700; }
dd { margin: 0; color: #bab7ae; text-wrap: pretty; }
.status-tag { margin-top: 6px; }
@media (min-width: 1101px) {
  dl .icon { display: none; }
  dl div { position: absolute; left: var(--x); top: var(--y); width: min(19%, 270px); }
  dl div:nth-child(2) { width: 14%; }
}
@media (min-width: 1761px) {
  .contours { mask: linear-gradient(90deg, transparent, #000 12% 88%, transparent); }
}
@media (max-width: 1100px) {
  .system { position: static; padding: 0 clamp(20px, 4vw, 64px); }
  dl { columns: 2; column-gap: 40px; padding: 8px clamp(20px, 4vw, 64px) 0; }
  dl div { position: relative; break-inside: avoid; min-height: 56px; padding: 0 0 24px 72px; }
  dl .icon { position: absolute; left: 0; top: 2px; width: 50px; }
}
@media (max-width: 560px) {
  .servers { overflow: hidden; }
  /* Closer in, on the ring and the riders round it. */
  .map { width: 190%; margin-left: -58%; }
  dl { columns: 1; }
}
</style>
