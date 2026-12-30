<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { principles } from '../../../data/principles.ts';

// The built page shows every text. The script turns that into a list with one panel.
const running = ref(false);
const chosen = ref(0);
onMounted(() => { running.value = true; });
</script>

<template>
  <section id="philosophy" class="section principles">
    <h2 class="label">Philosophy</h2>
    <ul v-if="running">
      <li v-for="(principle, i) in principles" :key="principle.title">
        <button type="button" :aria-pressed="i === chosen" @click="chosen = i" @focus="chosen = i" @mouseenter="chosen = i">
          {{ principle.title }}
        </button>
      </li>
    </ul>
    <ul v-else class="all">
      <li v-for="principle in principles" :key="principle.title">
        <h3>{{ principle.title }}</h3>
        <p>{{ principle.text }}</p>
      </li>
    </ul>
    <p v-if="running" class="say" aria-live="polite">{{ principles[chosen].text }}</p>
    <p class="more"><a href="/docs/philosophy">Read the full text</a></p>
  </section>
</template>

<style scoped>
.principles {
  display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 0 32px;
  background: var(--bone); color: var(--ink);
}
.label { grid-column: 1 / -1; margin-bottom: clamp(24px, 3vw, 44px); color: #65625b; }
ul { list-style: none; }
button, h3 { font: 700 clamp(38px, 5.2vw, 78px)/1 var(--display); letter-spacing: -.01em; }
button { display: block; width: 100%; padding: 2px 0 6px; text-align: left; color: #7c7972; transition: color .25s; }
button[aria-pressed='true'] { color: var(--ink); }
.say {
  position: sticky; top: 38vh; align-self: start; max-width: 30ch;
  font-size: clamp(20px, 1.8vw, 26px); line-height: 1.4; text-wrap: pretty;
}
.all { grid-column: 1 / -1; }
.all p { max-width: 60ch; margin: 4px 0 24px; }
.more { grid-column: 1 / -1; margin-top: clamp(28px, 3vw, 44px); }
.more a { text-decoration: underline; text-underline-offset: 3px; }
.principles :focus-visible { outline-color: var(--ink); }
@media (max-width: 800px) {
  .principles { grid-template-columns: 1fr; }
  .say { top: auto; bottom: 0; min-height: 7em; max-width: none; padding: 16px 0; background: var(--bone); }
}
</style>
