<script setup lang="ts">
import Horizon from './Horizon.vue';
</script>

<template>
  <section class="section riders">
    <h1 class="big">Page not found</h1>
    <p><a href="/">Back to the home page</a></p>
    <p class="others"><a href="/docs/">Docs</a><a href="/servers">Servers</a></p>
  </section>
  <Horizon />
</template>

<style scoped>
.section { padding-top: 24vh; }
p { margin-top: 24px; font-size: 20px; }
.others { display: flex; gap: 28px; margin-top: 4px; }
a { display: inline-block; padding: 8px 0; text-decoration: underline; text-underline-offset: 3px; }
</style>
