<script setup lang="ts">
import { links } from '../../../data/links.ts';
import { noServers } from '../../../data/site.ts';
import Vista, { type View } from './Vista.vue';

// `next` is where to go from here, besides Discord.
defineProps<{ heading: 'h1' | 'h2'; view: View; next: { text: string; link: string } }>();
</script>

<template>
  <div>
    <Vista :view="view"><component :is="heading" class="title">{{ noServers.title }}</component></Vista>
    <p class="text">{{ noServers.text }}</p>
    <p class="ways"><a class="discord-button" :href="links.discord">Discord</a><a class="next" :href="next.link">{{ next.text }}</a></p>
  </div>
</template>

<style scoped>
.title { font: 700 clamp(52px, 7vw, 112px)/.8 var(--display); letter-spacing: -.02em; text-transform: uppercase; white-space: nowrap; }
.text { max-width: 40ch; margin: 0 auto; padding: 8px 20px 0; font-size: 20px; text-align: center; text-wrap: pretty; }
.ways { display: flex; justify-content: center; align-items: center; gap: 12px; padding: 24px 20px clamp(64px, 7vw, 110px); }
.next { padding: 10px 16px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
</style>
