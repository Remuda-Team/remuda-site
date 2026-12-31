<script setup lang="ts">
import { computed } from 'vue';
import { listFailed, noServers } from '../../../data/site.ts';
import { ageText, sortServers, totals, totalsText } from '../../../lib/servers.ts';
import { useServerList } from '../server-list.ts';
import Vista, { type View } from './Vista.vue';

const view: View = { ridge: 'mid', back: 'far', x: 0.55, y: 0.605, zoom: 1.2, light: 1 };

const { open, sampleLabel, state, now } = useServerList();
const busiest = computed(() => sortServers(state.value.servers).slice(0, 5));
</script>

<template>
  <section v-if="!open" id="servers" class="none">
    <Vista :view="view"><h2>{{ noServers.title }}</h2></Vista>
    <p>{{ noServers.text }}</p>
  </section>
  <section v-else id="servers" class="section servers">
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
  </section>
</template>

<style scoped>
.none { padding-top: clamp(72px, 9vw, 140px); }
.none h2 { font: 700 min(15.5vw, 42svh, 300px)/.74 var(--display); letter-spacing: -.02em; text-transform: uppercase; white-space: nowrap; }
.none p { max-width: 40ch; margin: 0 auto; padding: 8px 20px clamp(64px, 8vw, 120px); font-size: 20px; text-align: center; text-wrap: pretty; }
.servers { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 32px; align-items: end; }
.quiet { max-width: 38ch; color: var(--dust); }
ol { margin-bottom: 20px; list-style: none; }
li { display: flex; justify-content: space-between; gap: 24px; padding: 10px 0; border-bottom: 1px solid var(--rule); }
li span:first-child { overflow-wrap: anywhere; }
.count { white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--dust); }
.servers a { text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 800px) { .none h2 { font-size: min(18.5vw, 36svh); } }
@media (max-width: 800px) { .servers { grid-template-columns: 1fr; } }
</style>
