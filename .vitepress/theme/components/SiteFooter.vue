<script setup lang="ts">
import { links } from '../../../data/links.ts';
import { legal } from '../../../data/site.ts';
import { menu } from '../menu.ts';
</script>

<template>
  <footer class="footer riders">
    <nav class="ways" aria-label="Footer">
      <a v-for="item in menu" :key="item.link" :href="item.link">{{ item.text }}</a>
      <a :href="links.discord">Discord</a>
      <a :href="links.github">GitHub</a>
      <a :href="links.x">X</a>
      <a :href="links.bluesky">Bluesky</a>
      <a :href="links.licence">GPL-3.0 license</a>
    </nav>
    <section class="legal">
      <h2>Legal</h2>
      <p>{{ legal }}</p>
    </section>
    <div class="art">
      <p>The landscape was generated with Gemini and edited by us.</p>
      <p>The <a href="https://www.lua.org/">Lua</a> logo was designed by Alexandre Nakonechnyj.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  display: flex; flex-wrap: wrap; gap: 28px 48px; justify-content: space-between; align-items: end;
  padding: 28px var(--pad) 36px; border-top: 1px solid var(--rule); font-size: 16px; color: var(--dust);
}
.ways { flex-basis: 100%; display: flex; flex-wrap: wrap; gap: 0 24px; }
.ways a { padding: 10px 0; color: var(--bone); text-decoration: underline; text-underline-offset: 3px; text-decoration-color: var(--dust); }
.ways a:hover { text-decoration-color: currentColor; }
.art a { text-decoration: underline; text-underline-offset: 3px; }
.legal { max-width: 56ch; }
.legal h2 { margin-bottom: 6px; font: 700 24px/1 var(--display); color: var(--bone); }
</style>
