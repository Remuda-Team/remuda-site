<script setup lang="ts">
import { systems } from '../../../data/features.ts';
import MarkedText from './MarkedText.vue';
</script>

<template>
  <section id="features" class="section">
    <h2 class="label">Planned features</h2>
    <p class="note">None of this is finished. The three marked under way are what we're working on now.</p>
    <div v-for="system in systems" :key="system.name" class="system">
      <h3 class="big">{{ system.name }}</h3>
      <dl>
        <div v-for="feature in system.features" :key="feature.name">
          <dt>{{ feature.name }}<span v-if="feature.status !== 'Planned'" class="status">{{ feature.status }}</span></dt>
          <dd><MarkedText :text="feature.text" /></dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.note { margin-top: 14px; max-width: 44ch; color: var(--dust); }
.system {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr); gap: 32px;
  padding: clamp(28px, 3.4vw, 52px) 0; border-top: 1px solid var(--rule);
}
.note + .system { margin-top: clamp(28px, 4vw, 56px); }
h3 { position: sticky; top: 104px; align-self: start; }
dl { margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 30px 40px; }
dt { font-size: 20px; font-weight: 650; }
.status { margin-left: 10px; font-size: 16px; font-weight: 500; color: var(--bone); white-space: nowrap; }
dd { margin: 0; max-width: 34ch; color: var(--dust); text-wrap: pretty; }
dd :deep(code) { font: 500 .92em ui-monospace, Consolas, monospace; color: var(--bone); }
@media (max-width: 800px) {
  .system { grid-template-columns: 1fr; gap: 24px; }
  h3 { position: static; }
  dl { gap: 24px 32px; }
}
@media (max-width: 560px) { dl { grid-template-columns: 1fr; gap: 20px; } }
</style>
