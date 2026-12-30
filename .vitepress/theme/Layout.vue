<script setup lang="ts">
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import { links } from '../../data/links.ts';
import NavBar from './components/NavBar.vue';
import NotFound from './components/NotFound.vue';
import SiteFooter from './components/SiteFooter.vue';

const { frontmatter, page } = useData();
</script>

<template>
  <div v-if="page.isNotFound || frontmatter.layout === 'landing'" class="landing">
    <NavBar :key="page.relativePath" :over-scene="page.relativePath === 'index.md'" />
    <main><NotFound v-if="page.isNotFound" /><Content v-else /></main>
    <SiteFooter />
  </div>
  <DefaultTheme.Layout v-else>
    <template #nav-bar-content-after><a class="docs-discord" :href="links.discord">Discord</a></template>
  </DefaultTheme.Layout>
</template>
