---
description: "The features we plan to build, and the ones we are working on now."
---

<script setup>
import MarkedText from '../.vitepress/theme/components/MarkedText.vue'
import { systems, underWay } from '../data/features.ts'
</script>

# Planned features

None of these features are finished. We are working on the {{ underWay.length }} marked "under way". The <a href="/#roadmap">roadmap</a> shows the order of the work.

<template v-for="system in systems" :key="system.name">
  <h2 :id="system.name.toLowerCase().replaceAll(' ', '-')">{{ system.name }}</h2>
  <dl class="planned">
    <template v-for="feature in system.features" :key="feature.name">
      <dt>{{ feature.name }}<template v-if="feature.status !== 'Planned'"> ({{ feature.status.toLowerCase() }})</template></dt>
      <dd><MarkedText :text="feature.text" /></dd>
    </template>
  </dl>
</template>
