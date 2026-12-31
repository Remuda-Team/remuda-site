<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { principles } from '../../../data/principles.ts';

// The built page shows every text. The script turns that into a list with one panel.
const running = ref(false);
const chosen = ref(0);
const list = ref<HTMLElement>();
const rowTop = ref(0);

// Puts the text beside the title it belongs to.
function place() {
  rowTop.value = list.value?.querySelectorAll<HTMLElement>('li')[chosen.value].offsetTop ?? 0;
}
function choose(i: number) {
  chosen.value = i;
  place();
}

onMounted(async () => {
  running.value = true;
  addEventListener('resize', place);
  await nextTick();
  place();
});
onUnmounted(() => removeEventListener('resize', place));
</script>

<template>
  <section id="philosophy" class="section principles">
    <h2 class="label">Philosophy</h2>
    <ul v-if="running" ref="list" class="titles">
      <li v-for="(principle, i) in principles" :key="principle.title">
        <button type="button" :aria-pressed="i === chosen" @click="choose(i)" @focus="choose(i)" @mouseenter="choose(i)">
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
    <p v-if="running" class="say" aria-live="polite" :style="{ '--row': `${rowTop}px` }">{{ principles[chosen].text }}</p>
    <p class="more"><a href="/docs/philosophy">Read the full text</a></p>
  </section>
</template>

<style scoped>
.principles {
  --title: clamp(38px, 5.6vw, 92px);
  display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 0 32px;
  position: relative; background: var(--bone); color: var(--ink);
}
/* Dry-brush edges, like the outline of the logo. */
.principles::before, .principles::after {
  content: ''; position: absolute; left: 0; right: 0; height: 56px; background: var(--bone); pointer-events: none;
  mask: url(/art/edge.webp) 0 0 / auto 100% repeat-x;
}
.principles::before { bottom: calc(100% - 1px); }
.principles::after { top: calc(100% - 1px); transform: scale(-1); }
.label { grid-column: 1 / -1; margin-bottom: clamp(24px, 3vw, 44px); color: #65625b; }
ul { list-style: none; }
.titles { position: relative; }
button, h3 { font: 700 var(--title)/1 var(--display); letter-spacing: -.01em; }
button { display: block; width: 100%; padding: 2px 0 6px; text-align: left; color: #7c7972; transition: color .25s; }
button[aria-pressed='true'] { color: var(--ink); }
.say {
  align-self: start; max-width: 30ch; margin-top: calc(var(--title) * .42);
  transform: translateY(var(--row)); transition: transform .4s cubic-bezier(.22, 1, .36, 1);
  font-size: clamp(20px, 1.8vw, 26px); line-height: 1.4; text-wrap: pretty;
}
.all { grid-column: 1 / -1; }
.all p { max-width: 60ch; margin: 4px 0 24px; }
.more { grid-column: 1 / -1; margin-top: clamp(28px, 3vw, 44px); }
.more a { text-decoration: underline; text-underline-offset: 3px; }
.principles :focus-visible { outline-color: var(--ink); }
@media (max-width: 800px) {
  .principles { grid-template-columns: 1fr; }
  .say { position: sticky; bottom: 0; margin-top: 0; transform: none; min-height: 7em; max-width: none; padding: 16px 0; background: var(--bone); }
}
@media (prefers-reduced-motion: reduce) { .say { transition: none; } }
</style>
