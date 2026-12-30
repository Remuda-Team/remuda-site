<script setup lang="ts">
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';

const { frontmatter, page } = useData();
</script>

<template>
  <div v-if="page.isNotFound || frontmatter.layout === 'landing'" class="landing">
    <main><Content /></main>
  </div>
  <DefaultTheme.Layout v-else />
</template>
