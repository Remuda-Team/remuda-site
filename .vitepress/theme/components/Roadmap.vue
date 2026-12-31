<script setup lang="ts">
import { stages } from '../../../data/roadmap.ts';
import Icon from './Icon.vue';

// The trail is solid as far as the work has got. The rest is dashes.
const reached = stages.findLastIndex(stage => stage.status !== 'Planned');
</script>

<template>
  <section id="roadmap" class="section">
    <h2 class="label">Roadmap</h2>
    <ol>
      <li v-for="(stage, i) in stages" :key="stage.name" :class="{ later: stage.status === 'Planned', arrived: i <= reached, left: i < reached }">
        <span class="stop"><Icon :name="stage.icon" /></span>
        <h3>{{ stage.name }}</h3>
        <p>{{ stage.proves }}</p>
        <a v-if="stage.evidence" class="status" :href="stage.evidence">{{ stage.status }}</a>
        <span v-else class="status">{{ stage.status }}</span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.section { padding-top: clamp(70px, 7vw, 110px); }
ol { --stop: clamp(52px, 5vw, 76px); --gap: clamp(18px, 2.4vw, 40px); max-width: 1240px; margin-top: clamp(28px, 4vw, 56px); padding-left: calc(var(--stop) + var(--gap)); list-style: none; }
/* Each stop draws the trail to the edges of its row, clear of its icon, in whole dashes. */
li::before, li::after {
  content: ''; position: absolute; left: calc((var(--stop) / 2 + var(--gap)) * -1 - 2px); width: 4px;
  background: linear-gradient(#5a564f 50%, transparent 0) 0 0 / 100% 14px round;
}
li::before { top: 0; bottom: calc(50% + var(--stop) / 2 + 5px); }
li::after { top: calc(50% + var(--stop) / 2 + 5px); bottom: 0; }
li:first-child::before, li:last-child::after { content: none; }
.arrived::before, .left::after { background: var(--bone); }
li {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr) 100px; gap: 32px; align-items: center;
  position: relative; min-height: calc(var(--stop) + 52px); padding: 12px 0;
}
h3 { font: 700 clamp(28px, 3vw, 46px)/1 var(--display); letter-spacing: -.01em; }
p { max-width: 46ch; font-size: 18px; text-wrap: pretty; }
.stop {
  position: absolute; z-index: 1; left: calc((var(--stop) + var(--gap)) * -1); top: 50%; translate: 0 -50%;
  box-sizing: border-box; width: var(--stop); padding: 0 4px;
}
.stop .icon { display: block; width: 100%; }
.later .stop { color: #7d7b75; }
.status { text-align: right; font-weight: 650; }
.later h3 { color: #7d7b75; }
.later p, .later .status { color: var(--dust); }
.later .status { font-weight: 400; }
@media (max-width: 800px) {
  li { grid-template-columns: 1fr auto; gap: 4px 16px; align-content: center; padding: 16px 0; }
  p { grid-row: 2; grid-column: 1 / -1; font-size: 17px; }
}
</style>
