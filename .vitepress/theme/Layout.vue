<script setup lang="ts">
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import NavBar from './components/NavBar.vue';
import SiteFooter from './components/SiteFooter.vue';

const { frontmatter, page } = useData();
</script>

<template>
  <div v-if="page.isNotFound || frontmatter.layout === 'landing'" class="landing">
    <NavBar :key="page.relativePath" :over-scene="page.relativePath === 'index.md'" />
    <main><Content /></main>
    <SiteFooter />
  </div>
  <DefaultTheme.Layout v-else />
</template>
