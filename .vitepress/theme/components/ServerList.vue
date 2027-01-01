<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { listFailed } from '../../../data/site.ts';
import { ageText, choices, filterServers, sortServers, totals, totalsText, type Filters, type Server } from '../../../lib/servers.ts';
import { useServerList } from '../server-list.ts';
import NoServers from './NoServers.vue';

const { open, sampleLabel, state, now } = useServerList();
const filters = reactive<Filters>({ query: '', mode: '', language: '', hideEmpty: false });
const shown = computed(() => sortServers(filterServers(state.value.servers, filters)));
const modes = computed(() => choices(state.value.servers, 'mode', filters.mode));
const languages = computed(() => choices(state.value.servers, 'language', filters.language));

const languageNames = new Intl.DisplayNames(['en'], { type: 'language' });
const languageName = (code: string) => languageNames.of(code) ?? code;

// What happened to the last copy, shown on that server's button for two seconds.
const lastCopy = ref<{ id: string; name: string; done: boolean } | null>(null);
let copyTimer: ReturnType<typeof setTimeout> | undefined;

async function copyAddress(server: Server, event: MouseEvent) {
  const address = (event.currentTarget as HTMLElement).parentElement!.querySelector('.address')!;
  clearTimeout(copyTimer);
  lastCopy.value = null;
  let done = true;
  try {
    await navigator.clipboard.writeText(server.address);
  } catch {
    // The browser said no. Select the address so it can be copied by hand.
    done = false;
    getSelection()?.selectAllChildren(address);
  }
  clearTimeout(copyTimer);
  lastCopy.value = { id: server.id, name: server.name, done };
  copyTimer = setTimeout(() => { lastCopy.value = null; }, 2000);
}

function copyLabel(server: Server) {
  if (lastCopy.value?.id !== server.id) return 'Copy address';
  return lastCopy.value.done ? 'Copied' : 'Selected';
}

const copyNews = computed(() => {
  if (!lastCopy.value) return '';
  const { name, done } = lastCopy.value;
  return done ? `Copied the address of ${name}` : `Could not copy. The address of ${name} is selected.`;
});
</script>

<template>
  <NoServers
    v-if="!open" class="closed" heading="h1" :view="{ ridge: 'far', x: 0.62, y: 0.395, zoom: 1.5 }"
    :next="{ text: 'Roadmap', link: '/#roadmap' }" />
  <section v-else class="section list">
      <p v-if="sampleLabel">{{ sampleLabel }}</p>
      <h1 class="big">{{ state.updatedAt === null ? 'Servers' : totalsText(totals(state.servers)) }}</h1>
      <p v-if="state.status === 'loading'" class="quiet">Loading servers…</p>
      <p v-if="state.status === 'failed' || state.status === 'stale'" class="quiet" role="status">{{ listFailed }}</p>
      <p v-if="state.status === 'stale'" class="quiet">{{ ageText(now - state.updatedAt!) }}</p>

      <template v-if="state.updatedAt !== null">
        <form class="filters" @submit.prevent>
          <label>Search <input v-model="filters.query" type="search" maxlength="80"></label>
          <label>Game mode
            <select v-model="filters.mode">
              <option value="">Any</option>
              <option v-for="mode in modes" :key="mode" :value="mode">{{ mode }}</option>
            </select>
          </label>
          <label>Language
            <select v-model="filters.language">
              <option value="">Any</option>
              <option v-for="code in languages" :key="code" :value="code">{{ languageName(code) }}</option>
            </select>
          </label>
          <label class="check"><input v-model="filters.hideEmpty" type="checkbox"> Hide empty</label>
        </form>

        <ul v-if="shown.length">
          <li v-for="server in shown" :key="server.id">
            <h2>{{ server.name }}</h2>
            <span>{{ server.mode }}</span>
            <span>{{ languageName(server.language) }}</span>
            <span class="players">{{ server.players }} / {{ server.maxPlayers }}<span class="hidden"> players</span></span>
            <span class="join">
              <span class="address">{{ server.address }}</span>
              <button type="button" :aria-label="`Copy address of ${server.name}`" @click="copyAddress(server, $event)">
                {{ copyLabel(server) }}
              </button>
            </span>
          </li>
        </ul>
        <p v-else class="quiet" role="status">{{ state.servers.length ? 'No servers match.' : 'No servers are online right now.' }}</p>
        <p class="hidden" role="status">{{ copyNews }}</p>
      </template>
  </section>
</template>

<style scoped>
.closed { padding-top: 40px; }
.list { padding-top: 160px; }
.quiet { margin-top: 20px; max-width: 48ch; color: var(--dust); }
.filters { display: flex; flex-wrap: wrap; gap: 16px 28px; align-items: end; margin: 40px 0 28px; }
label { display: grid; gap: 6px; font-size: 16px; color: var(--dust); }
input[type='search'], select {
  height: 46px; min-width: 180px; padding: 0 14px; border: 1px solid #77756e; border-radius: 8px;
  font-size: 18px; color: var(--bone); background: var(--ink);
}
select { appearance: auto; }
.check { display: flex; align-items: center; gap: 10px; height: 46px; font-size: 18px; color: var(--bone); }
.check input { width: 20px; height: 20px; appearance: auto; accent-color: var(--bone); }
ul { border-top: 1px solid var(--rule); list-style: none; }
li {
  display: grid; grid-template-columns: minmax(0, 2.2fr) minmax(0, 1.2fr) minmax(0, .9fr) 90px 330px; gap: 24px; align-items: center;
  padding: 14px 0; border-bottom: 1px solid var(--rule); color: var(--dust);
}
h2 { font-size: 20px; font-weight: 600; line-height: 1.3; color: var(--bone); overflow-wrap: anywhere; }
li > span { overflow-wrap: anywhere; }
.players, .address { font-variant-numeric: tabular-nums; }
.players { color: var(--bone); }
.join { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
button { flex: none; width: 128px; height: 44px; border: 1px solid #77756e; border-radius: 22px; font-size: 16px; font-weight: 500; color: var(--bone); transition: scale .15s ease-out; }
@media (hover: hover) { button:hover { border-color: var(--bone); } }
button:active { scale: .96; background: rgba(235, 231, 221, .12); }
.hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 1100px) {
  li { grid-template-columns: minmax(0, auto) minmax(0, 1fr) auto; gap: 4px 18px; }
  h2, .join { grid-column: 1 / -1; }
  .players { grid-column: 3; grid-row: 2; }
  .join { margin-top: 6px; }
}
@media (max-width: 800px) {
  .list { padding-top: 120px; }
  .filters label:first-child, .filters input[type='search'] { width: 100%; }
  select { min-width: 0; }
}
@media (prefers-reduced-motion: reduce) { button { transition: none; } button:active { scale: none; } }
</style>
