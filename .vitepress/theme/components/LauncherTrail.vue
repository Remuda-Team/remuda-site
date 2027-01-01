<script setup lang="ts">
import type { systems } from '../../../data/features.ts';
import MarkedText from './MarkedText.vue';

const props = defineProps<{ system: (typeof systems)[number] }>();

// The order you meet them in. The last two are a choice, so the trail forks.
const order = ['Steam sign-in', 'Updates', 'Version check', 'Server browser', 'Direct connect'];
const signs = [...props.system.features].sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
</script>

<template>
  <div class="launcher">
    <h3 class="system">{{ system.name }}</h3>
    <div class="way">
      <svg viewBox="0 0 100 500" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-60 365H66C73 365 69 229 77 229H170M66 365C73 365 69 499 77 499H170" />
      </svg>
      <dl>
        <div v-for="sign in signs" :key="sign.name">
          <dt>{{ sign.name }}</dt>
          <dd><MarkedText :text="sign.text" />{{ ' ' }}<span v-if="sign.status !== 'Planned'" class="status-tag">{{ sign.status }}</span></dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.launcher { padding: clamp(130px, 13vw, 200px) var(--pad) 8px; overflow: hidden; }
.way { position: relative; }
svg { display: none; }
dl { margin: 32px 0 0; }
/* A board nailed to a post, with the text beside the post. */
dl div { position: relative; padding-bottom: 32px; }
dl div::before { content: ''; position: absolute; left: 22px; top: 0; bottom: 0; width: 8px; background: #6f6b63; }
dt {
  position: relative; width: fit-content; padding: 12px 38px 11px 16px; font: 700 clamp(23px, 1.9vw, 29px)/1 var(--display);
  color: var(--ink); background: var(--bone); clip-path: polygon(0 4%, calc(100% - 22px) 0, 100% 52%, calc(100% - 20px) 100%, 1% 96%);
}
dd { max-width: 30ch; margin: 0; padding: 12px 0 0 48px; font-size: 16px; line-height: 1.4; color: #bab7ae; text-wrap: pretty; }
@media (min-width: 561px) and (max-width: 1000px) { dl { columns: 2; column-gap: 32px; } dl div { break-inside: avoid; } }
@media (min-width: 1001px) {
  .way { margin-top: -40px; }
  svg { display: block; position: absolute; inset: 0; width: 100%; height: 500px; overflow: visible; }
  path { fill: none; stroke: #6f6b63; stroke-width: 4; stroke-dasharray: 14 12; vector-effect: non-scaling-stroke; }
  dl { position: relative; display: grid; grid-template: 230px 230px / repeat(3, minmax(0, 1fr)) minmax(0, 1.1fr); gap: 40px 24px; margin: 0; }
  dl div { height: 230px; padding: 0; }
  dl div:nth-child(-n + 3) { grid-row: 1 / 3; align-self: center; }
  dl div:nth-child(n + 4) { grid-column: 4; }
  dl div:nth-child(5) { grid-row: 2; }
}
</style>
