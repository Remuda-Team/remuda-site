<script setup lang="ts">
import { ref } from 'vue';
import { stages } from '../../../data/roadmap.ts';
import { onScrollFrame } from '../scroll.ts';

// The trail is solid as far as the work has got. The rest is dashes.
const reached = stages.findLastIndex(stage => stage.status !== 'Planned');
const list = ref<HTMLElement>();

onScrollFrame(() => {
  const element = list.value!;
  const last = element.children[reached] as HTMLElement | undefined;
  if (!last) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { top } = element.getBoundingClientRect();
  const length = last.offsetTop + last.offsetHeight;
  const drawn = still ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.7 - top) / length));
  element.style.setProperty('--length', `${length}px`);
  element.style.setProperty('--drawn', drawn.toFixed(3));
});
</script>

<template>
  <section id="roadmap" class="section">
    <h2 class="label">Roadmap</h2>
    <ol ref="list">
      <li v-for="stage in stages" :key="stage.name" :class="{ later: stage.status === 'Planned' }">
        <h3>{{ stage.name }}</h3>
        <p>{{ stage.proves }}</p>
        <a v-if="stage.evidence" class="status" :href="stage.evidence">{{ stage.status }}</a>
        <span v-else class="status">{{ stage.status }}</span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
ol { position: relative; margin-top: clamp(28px, 4vw, 56px); padding-left: clamp(28px, 5vw, 88px); list-style: none; }
ol::before, ol::after { content: ''; position: absolute; left: 0; top: 0; width: 6px; }
ol::before { bottom: 0; background: repeating-linear-gradient(#4b4842 0 14px, transparent 14px 28px); }
ol::after { height: var(--length, 0); background: var(--bone); box-shadow: 0 0 0 6px var(--ink); transform: scaleY(var(--drawn, 1)); transform-origin: top; }
li {
  display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr) 100px; gap: 32px; align-items: baseline;
  padding: clamp(10px, 1.3vw, 22px) 0;
}
h3 { font: 700 clamp(52px, 8.6vw, 148px)/.88 var(--display); letter-spacing: -.02em; text-transform: uppercase; }
p { max-width: 32ch; font-size: 20px; text-wrap: pretty; }
.status { text-align: right; font-weight: 650; }
.later h3 { color: #7d7b75; }
.later p, .later .status { color: var(--dust); }
.later .status { font-weight: 400; }
@media (max-width: 800px) {
  li { grid-template-columns: 1fr auto; gap: 6px 16px; padding: 16px 0; }
  p { grid-row: 2; grid-column: 1 / -1; font-size: 18px; }
}
</style>
