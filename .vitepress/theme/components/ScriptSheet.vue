<script setup lang="ts">
import type { systems } from '../../../data/features.ts';
import Icon from './Icon.vue';
import MarkedText from './MarkedText.vue';

defineProps<{ system: (typeof systems)[number] }>();
</script>

<template>
  <div class="paper scripting">
    <h3 class="system">{{ system.name }}</h3>
    <dl>
      <div v-for="feature in system.features" :key="feature.name">
        <Icon v-if="feature.icon" :name="feature.icon" />
        <dt>{{ feature.name }}</dt>
        <dd><MarkedText :text="feature.text" /></dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
/* A ruled sheet of eight squares. The title has the first one. */
.scripting { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding: 28px var(--pad) 36px; }
dl { display: contents; }
.system, dl div { border: solid var(--ink); border-width: 0 0 2px 2px; }
.system:first-child, dl div:nth-child(4) { border-left: 0; }
dl div:nth-child(n + 4) { border-bottom: 0; }
.system { display: grid; place-items: center; font-size: clamp(38px, 5.6vw, 96px); }
dl div { padding: clamp(24px, 2.6vw, 44px) clamp(12px, 1.6vw, 28px); text-align: center; }
.icon { display: block; width: clamp(76px, 8vw, 124px); margin: 0 auto 18px; }
dt { font: 700 clamp(22px, 1.8vw, 28px)/1.05 var(--display); }
dd { max-width: 27ch; margin: 6px auto 0; font-size: 16px; line-height: 1.4; color: #4d4a44; text-wrap: balance; }
@media (max-width: 800px) {
  .scripting { grid-template-columns: 1fr 1fr; }
  .system, dl div:nth-child(n) { border-width: 0 0 2px; }
  dl div:nth-child(odd) { border-left-width: 2px; }
  dl div:nth-child(n + 6) { border-bottom: 0; }
  dl div { padding-inline: 10px; }
}
</style>
