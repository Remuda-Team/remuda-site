<script setup lang="ts">
import { stages } from '../../../data/roadmap.ts';
</script>

<template>
  <section id="roadmap" class="section">
    <h2 class="label">Roadmap</h2>
    <ol>
      <li v-for="stage in stages" :key="stage.name" :class="{ later: stage.status === 'Planned' }">
        <h3 class="big">{{ stage.name }}</h3>
        <p>{{ stage.proves }}</p>
        <a v-if="stage.evidence" class="status" :href="stage.evidence">{{ stage.status }}</a>
        <span v-else class="status">{{ stage.status }}</span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
ol { margin-top: clamp(28px, 4vw, 56px); border-top: 1px solid var(--rule); list-style: none; }
li {
  display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) 110px; gap: 32px; align-items: baseline;
  padding: 18px 0 20px; border-bottom: 1px solid var(--rule);
}
p { max-width: 36ch; }
.status { text-align: right; font-weight: 600; }
.later h3 { color: #7d7b75; }
.later p, .later .status { color: var(--dust); }
.later .status { font-weight: 400; }
@media (max-width: 800px) {
  li { grid-template-columns: 1fr auto; gap: 6px 16px; }
  p { grid-row: 2; grid-column: 1 / -1; }
}
</style>
