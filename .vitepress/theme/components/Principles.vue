<script setup lang="ts">
import { principles } from '../../../data/principles.ts';
</script>

<template>
  <section id="philosophy" class="section paper riders principles">
    <h2 class="label">Philosophy</h2>
    <ul>
      <li v-for="principle in principles" :key="principle.title">
        <h3>{{ principle.title }}</h3>
        <p>{{ principle.text }}</p>
      </li>
    </ul>
    <p class="more"><a href="/docs/philosophy">Read the full text</a></p>
  </section>
</template>

<style scoped>
/* Set like a newspaper page: a ruled heading, then columns that read down. */
.principles { --space: clamp(64px, 7vw, 110px); }
.label { padding-bottom: 18px; border-bottom: 6px double var(--ink); }
ul { columns: 3; column-gap: clamp(40px, 5vw, 88px); column-rule: 1px solid #a9a498; margin-top: clamp(28px, 3vw, 44px); list-style: none; }
li { break-inside: avoid; padding-bottom: clamp(26px, 2.4vw, 38px); }
h3 { font: 700 clamp(25px, 2vw, 32px)/1.05 var(--display); text-wrap: balance; }
li p { margin-top: 6px; font-size: 17px; line-height: 1.5; color: #3d3a35; text-wrap: pretty; hyphens: manual; }
.more a { display: inline-block; padding: 10px 0; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 1000px) { ul { columns: 2; } }
@media (max-width: 640px) { ul { columns: 1; } }
</style>
