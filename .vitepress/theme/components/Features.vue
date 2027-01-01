<script setup lang="ts">
import { systems, underWay } from '../../../data/features.ts';
import Icon from './Icon.vue';
import LauncherTrail from './LauncherTrail.vue';
import MarkedText from './MarkedText.vue';
import ScriptSheet from './ScriptSheet.vue';
import ServerMap from './ServerMap.vue';
import Vista, { type View } from './Vista.vue';

// Each system is set in its own way, so the four never read as one list.
const [game, servers, scripting, launcher] = systems;
const view: View = { ridge: 'mid', back: 'far', x: 0.585, y: 0.595, zoom: 1.3 };
</script>

<template>
  <section id="features" class="features">
    <!-- Roughens the edges of the icons, like worn print. The chips and scratches come from wear.webp. -->
    <svg class="filters" aria-hidden="true"><filter id="worn" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency=".12" numOctaves="3" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
    </filter></svg>
    <div class="head">
      <h2 class="label">Planned features</h2>
      <p class="note">None of these features are finished. We are working on the {{ underWay.length }} marked Under way.</p>
    </div>

    <Vista :view="view"><h3 class="system name">{{ game.name }}</h3></Vista>
    <dl class="lineup">
      <div v-for="feature in game.features" :key="feature.name">
        <Icon v-if="feature.icon" :name="feature.icon" />
        <dt>{{ feature.name }}</dt>
        <dd><MarkedText :text="feature.text" /><span v-if="feature.status !== 'Planned'" class="status-tag">{{ feature.status }}</span></dd>
      </div>
    </dl>

    <ServerMap :system="servers" />
    <ScriptSheet :system="scripting" />
    <LauncherTrail :system="launcher" />
  </section>
</template>

<style scoped>
.features { scroll-margin-top: 100px; }
.filters { position: absolute; width: 0; height: 0; }
.head { padding: 0 var(--pad) clamp(8px, 2vw, 32px); }
.note { margin-top: 14px; max-width: 44ch; color: var(--dust); }
.name { font-size: clamp(56px, 9vw, 150px); line-height: .8; white-space: nowrap; }
/* All eight stand on one line of ground, at the foot of the landscape. */
.lineup {
  /* In front of the strip that covers the landscape's bottom edge. */
  position: relative; z-index: 2; display: grid; grid-template-columns: 1.35fr repeat(7, minmax(0, 1fr)); gap: 0 clamp(16px, 1.8vw, 34px);
  margin: clamp(-90px, -5vw, -40px) 0 0; padding: 0 var(--pad) clamp(90px, 10vw, 160px);
}
.lineup div { display: grid; grid-template-rows: clamp(120px, 11vw, 176px) auto 1fr; align-items: end; }
.lineup .icon { width: 82%; max-width: 124px; margin-bottom: 7px; }
.lineup div:first-child .icon { width: 88%; max-width: 172px; }
.lineup .icon { mask-size: 190%; }
.lineup dt { position: relative; padding-top: 22px; font: 700 clamp(21px, 1.75vw, 28px)/1.05 var(--display); }
.lineup dt::before { content: ''; position: absolute; top: 0; left: 0; right: calc(clamp(16px, 1.8vw, 34px) * -1); height: 3px; background: #6f6b63; }
.lineup div:last-child dt::before { right: 0; }
.lineup dd { align-self: start; margin: 8px 0 0; font-size: 16px; line-height: 1.45; color: #bab7ae; text-wrap: pretty; }
.lineup .status-tag { display: block; width: fit-content; margin-top: 10px; }
@media (max-width: 1240px) {
  .lineup { grid-template-columns: 1fr; margin-top: 8px; }
  .lineup div { grid-template: auto 1fr / 84px 1fr; gap: 2px 20px; align-items: start; padding: 16px 0; border-top: 2px solid #3b3833; }
  .lineup div:first-child { border-top: 0; }
  .lineup .icon, .lineup div:first-child .icon { grid-row: 1 / 3; align-self: center; width: 72px; margin: 0 auto; }
  .lineup dt { align-self: end; padding: 0; font-size: 25px; }
  .lineup dt::before { content: none; }
  .lineup dd { margin: 2px 0 0; max-width: 60ch; }
}
</style>
