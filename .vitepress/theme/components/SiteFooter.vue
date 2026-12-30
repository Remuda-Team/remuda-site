<script setup lang="ts">
import { links } from '../../../data/links.ts';
</script>

<template>
  <footer class="footer">
    <p class="ways">
      <a :href="links.discord">Discord</a>
      <a :href="links.github">GitHub</a>
      <a :href="`${links.github}/blob/main/LICENSE`">GPL-3.0 licence</a>
    </p>
    <p>Remuda is a fan project. It isn't affiliated with Rockstar Games or Take-Two Interactive.</p>
    <p>The landscape was generated with Gemini and edited by us.</p>
  </footer>
</template>

<style scoped>
.footer {
  display: flex; flex-wrap: wrap; gap: 12px 32px; justify-content: space-between;
  padding: 28px var(--pad) 36px; border-top: 1px solid var(--rule); font-size: 16px; color: var(--dust);
}
.ways { display: flex; flex-wrap: wrap; gap: 8px 24px; }
.ways a { color: var(--bone); text-decoration: underline; text-underline-offset: 3px; text-decoration-color: var(--dust); }
.ways a:hover { text-decoration-color: currentColor; }
</style>
