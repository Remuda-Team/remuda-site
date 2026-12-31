<script setup lang="ts">
import { systems } from '../../../data/features.ts';
import MarkedText from './MarkedText.vue';
import Vista, { type View } from './Vista.vue';

// One landscape for each system, in order. The light goes as you scroll down.
const views: View[] = [
  { ridge: 'mid', back: 'far', x: 0.47, y: 0.595, zoom: 1.3, light: 1 },
  { ridge: 'far', x: 0.62, y: 0.44, zoom: 1.5, light: 0.88 },
  { ridge: 'near', back: 'mid', x: 0.5, y: 0.765, zoom: 1.02, light: 0.75 },
  { ridge: 'mid', back: 'far', x: 0.5, y: 0.6, zoom: 1.35, light: 0.65, flip: true },
];
</script>

<template>
  <section id="features" class="features">
    <div class="head">
      <h2 class="label">Planned features</h2>
      <p class="note">None of these features are finished. We're working on the three marked Under way.</p>
    </div>
    <div v-for="(system, i) in systems" :key="system.name">
      <Vista :view="views[i]"><h3 class="name">{{ system.name }}</h3></Vista>
      <dl>
        <div v-for="feature in system.features" :key="feature.name">
          <dt>{{ feature.name }} <span v-if="feature.status !== 'Planned'" class="status">{{ feature.status }}</span></dt>
          <dd><MarkedText :text="feature.text" /></dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.features { scroll-margin-top: 100px; }
.head { padding: 0 var(--pad) clamp(8px, 2vw, 32px); }
.note { margin-top: 14px; max-width: 44ch; color: var(--dust); }
.name {
  font: 700 min(20vw, 46svh, 400px)/.74 var(--display); letter-spacing: -.02em; text-transform: uppercase; white-space: nowrap;
}
dl {
  position: relative; margin: 0; padding: clamp(8px, 2vw, 32px) var(--pad) clamp(72px, 10vw, 150px);
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(36px, 4vw, 60px) clamp(28px, 4vw, 72px);
}
dt { font: 700 clamp(30px, 2.7vw, 42px)/1 var(--display); letter-spacing: -.005em; }
.status {
  display: inline-block; margin-left: 6px; padding: 5px 9px 4px; vertical-align: .22em;
  font: 650 15px/1 var(--vp-font-family-base); letter-spacing: 0; color: var(--ink); background: var(--bone); white-space: nowrap;
}
dd { margin: 10px 0 0; max-width: 34ch; color: #bab7ae; text-wrap: pretty; }
dd :deep(code) { font: 500 .92em ui-monospace, Consolas, monospace; color: var(--bone); }
@media (max-width: 800px) { .name { font-size: min(24.5vw, 40svh); } }
@media (max-width: 1000px) { dl { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { dl { grid-template-columns: 1fr; gap: 28px; } }
</style>
