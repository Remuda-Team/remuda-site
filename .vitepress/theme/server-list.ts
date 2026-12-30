import { onMounted, onUnmounted, ref } from 'vue';
import { LIST_OPEN } from '../../data/site.ts';
import { applyResult, fetchServers, type ListState } from '../../lib/servers.ts';

const REFRESH_MS = 60_000;

/** Keeps the list fresh while the page is on screen. Makes no requests while the list is closed. */
export function useServerList() {
  const open = ref(LIST_OPEN);
  const sampleLabel = ref('');
  const state = ref<ListState>({ status: 'loading', servers: [], updatedAt: null });
  const now = ref(0);
  let lastTry = 0;
  let busy = false;
  let timer: ReturnType<typeof setInterval> | undefined;

  async function refresh() {
    now.value = Date.now();
    if (busy || document.visibilityState !== 'visible' || now.value - lastTry < REFRESH_MS) return;
    busy = true;
    lastTry = now.value;
    const result = await fetchServers();
    now.value = Date.now();
    state.value = applyResult(state.value, result, now.value);
    busy = false;
  }

  onMounted(async () => {
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('sample')) {
      const sample = await import('../../data/sample-servers.ts');
      state.value = applyResult(state.value, sample.sampleServers, Date.now());
      sampleLabel.value = sample.sampleLabel;
      open.value = true;
      return;
    }
    if (!LIST_OPEN) return;
    refresh();
    timer = setInterval(refresh, 1000);
    document.addEventListener('visibilitychange', refresh);
  });
  onUnmounted(() => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', refresh);
  });

  return { open, sampleLabel, state, now };
}
