<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';
import DefaultTheme from 'vitepress/theme-without-fonts';
import { links } from '../../data/links.ts';
import { legal } from '../../data/site.ts';
import NavBar from './components/NavBar.vue';
import NotFound from './components/NotFound.vue';
import SiteFooter from './components/SiteFooter.vue';
import { useGlide } from './glide.ts';

const { frontmatter, page } = useData();
const landing = computed(() => page.value.isNotFound || frontmatter.value.layout === 'landing');
// The docs are for reading, so they scroll the browser's way.
useGlide(() => landing.value);
</script>

<template>
  <div v-if="landing" class="landing">
    <a class="skip" href="#content">Skip to content</a>
    <NavBar :key="page.relativePath" :over-scene="page.relativePath === 'index.md'" />
    <main id="content" tabindex="-1"><NotFound v-if="page.isNotFound" /><Content v-else /></main>
    <SiteFooter />
  </div>
  <DefaultTheme.Layout v-else>
    <template #doc-after>
      <div class="docs-legal">
        <a :href="links.github">GitHub</a><a :href="links.x">X</a><a :href="links.bluesky">Bluesky</a><a :href="links.licence">GPL-3.0 licence</a>
        <p>{{ legal }}</p>
      </div>
    </template>
    <template #nav-bar-content-after><a class="docs-discord" :href="links.discord">Discord</a></template>
  </DefaultTheme.Layout>
</template>
