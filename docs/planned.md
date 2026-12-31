---
description: "What we plan to build, and what we're working on now."
---

<script setup>
import MarkedText from '../.vitepress/theme/components/MarkedText.vue'
import { systems } from '../data/features.ts'
</script>

# Planned features

None of this is finished yet. We're working on the five marked under way.

<template v-for="system in systems" :key="system.name">
  <h2 :id="system.name.toLowerCase().replaceAll(' ', '-')">{{ system.name }}</h2>
  <dl class="planned">
    <template v-for="feature in system.features" :key="feature.name">
      <dt>{{ feature.name }}<template v-if="feature.status !== 'Planned'"> ({{ feature.status.toLowerCase() }})</template></dt>
      <dd><MarkedText :text="feature.text" /></dd>
    </template>
  </dl>
</template>
