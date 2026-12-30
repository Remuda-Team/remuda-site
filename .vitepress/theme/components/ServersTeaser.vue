<script setup lang="ts">
import { computed } from 'vue';
import { listFailed, noServers } from '../../../data/site.ts';
import { ageText, sortServers, totals, totalsText } from '../../../lib/servers.ts';
import { useServerList } from '../server-list.ts';

const { open, sampleLabel, state, now } = useServerList();
const busiest = computed(() => sortServers(state.value.servers).slice(0, 5));
</script>

<template>
  <section id="servers" class="section servers">
    <template v-if="!open">
      <h2 class="big">{{ noServers.title }}</h2>
      <p class="quiet">{{ noServers.text }}</p>
    </template>
    <template v-else>
      <h2 class="big">{{ state.updatedAt === null ? 'Servers' : totalsText(totals(state.servers)) }}</h2>
      <div>
        <p v-if="sampleLabel">{{ sampleLabel }}</p>
        <p v-if="state.status === 'stale'" class="quiet">{{ ageText(now - state.updatedAt!) }}</p>
        <p v-if="state.status === 'failed'" class="quiet">{{ listFailed }}</p>
        <ol>
          <li v-for="server in busiest" :key="server.id">
            <span>{{ server.name }}</span><span class="count">{{ server.players }} / {{ server.maxPlayers }}</span>
          </li>
        </ol>
        <p><a href="/servers">All servers</a></p>
      </div>
    </template>
  </section>
</template>

<style scoped>
.servers { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 32px; align-items: end; }
.quiet { max-width: 38ch; color: var(--dust); }
ol { margin-bottom: 20px; list-style: none; }
li { display: flex; justify-content: space-between; gap: 24px; padding: 10px 0; border-bottom: 1px solid var(--rule); }
li span:first-child { overflow-wrap: anywhere; }
.count { white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--dust); }
.servers a { text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 800px) { .servers { grid-template-columns: 1fr; } }
</style>
