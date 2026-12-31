import { onMounted, onUnmounted } from 'vue';

type Listener = (scrollY: number) => void;
const listeners = new Set<Listener>();
let queued = false;

export function runScrollListeners() {
  for (const listener of listeners) listener(window.scrollY);
}

function run() {
  queued = false;
  runScrollListeners();
}

function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(run);
}

/** Calls the listener once when mounted, then at most once per frame while scrolling or resizing. */
export function onScrollFrame(listener: Listener) {
  onMounted(() => {
    if (listeners.size === 0) {
      addEventListener('scroll', queue, { passive: true });
      addEventListener('resize', queue);
    }
    listeners.add(listener);
    listener(window.scrollY);
  });
  onUnmounted(() => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    }
  });
}
