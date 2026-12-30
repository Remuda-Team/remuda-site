<script setup>
import MarkedText from '../.vitepress/theme/components/MarkedText.vue'
import { systems } from '../data/features.ts'
</script>

# Planned features

Not built yet. The three marked under way are what we're working on now.

<template v-for="system in systems" :key="system.name">
  <h2 :id="system.name.toLowerCase().replaceAll(' ', '-')">{{ system.name }}</h2>
  <dl class="planned">
    <template v-for="feature in system.features" :key="feature.name">
      <dt>{{ feature.name }}<template v-if="feature.status !== 'Planned'"> ({{ feature.status.toLowerCase() }})</template></dt>
      <dd><MarkedText :text="feature.text" /></dd>
    </template>
  </dl>
</template>
