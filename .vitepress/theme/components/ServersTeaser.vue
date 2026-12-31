<script setup lang="ts">
import { computed } from 'vue';
import { listFailed } from '../../../data/site.ts';
import { ageText, sortServers, totals, totalsText } from '../../../lib/servers.ts';
import { useServerList } from '../server-list.ts';
import NoServers from './NoServers.vue';
import Vista, { type View } from './Vista.vue';

const view: View = { ridge: 'near', back: 'mid', x: 0.5, y: 0.71, zoom: 1.04 };

const { open, sampleLabel, state, now } = useServerList();
const busiest = computed(() => sortServers(state.value.servers).slice(0, 5));
</script>

<template>
  <section v-if="!open" id="servers" class="none">
    <NoServers heading="h2" :view="view" :next="{ text: 'Docs', link: '/docs/' }" />
  </section>
  <section v-else id="servers" class="none">
      <Vista :view="view"><h2 class="count-title">{{ state.updatedAt === null ? 'Servers' : totalsText(totals(state.servers)) }}</h2></Vista>
      <div class="busiest">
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
.count-title { font: 700 clamp(30px, 6.4vw, 104px)/.85 var(--display); letter-spacing: -.02em; text-transform: uppercase; white-space: nowrap; }
.busiest { max-width: 760px; margin: 0 auto; padding: 16px 20px clamp(64px, 8vw, 120px); }
.quiet { max-width: 38ch; color: var(--dust); }
ol { margin-bottom: 20px; list-style: none; }
li { display: flex; justify-content: space-between; gap: 24px; padding: 10px 0; border-bottom: 1px solid var(--rule); }
li span:first-child { overflow-wrap: anywhere; }
.count { white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--dust); }
.busiest a { text-decoration: underline; text-underline-offset: 3px; }
</style>
