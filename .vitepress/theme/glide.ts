import { onMounted, onUnmounted } from 'vue';
import { glide, notchPixels, type Motion } from '../../lib/glide.ts';
import { runScrollListeners } from './scroll.ts';

// A trackpad can send one event that looks like a mouse wheel in the middle of a swipe.
const TRACKPAD_PAUSE = 250;

/** Gives the mouse wheel weight while `on` is true. Trackpads, touch, keys and the scrollbar stay the browser's. */
export function useGlide(on: () => boolean) {
  let motion: Motion = { at: 0, speed: 0 };
  let target = 0;
  let written = 0;
  let last = 0;
  let request = 0;
  let trackpadAt = -Infinity;
  let reduced: MediaQueryList;

  function stop() {
    cancelAnimationFrame(request);
    request = 0;
  }

  function frame(time: number) {
    // Something else moved the page, such as a link or the find box. Let it.
    if (Math.abs(window.scrollY - written) > 2) return stop();
    motion = glide(motion, target, Math.min(50, Math.max(0, time - last)));
    last = time;
    window.scrollTo({ top: motion.at, behavior: 'instant' });
    written = window.scrollY;
    // The scroll event comes a frame late, which would make the landscape shake against the page.
    runScrollListeners();
    request = motion.at === target ? 0 : requestAnimationFrame(frame);
  }

  function wheel(event: WheelEvent) {
    if (!on() || reduced.matches || event.defaultPrevented || event.ctrlKey || event.shiftKey) return;
    if (event.target instanceof Element && event.target.closest('dialog')) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const pixels = notchPixels(event as WheelEvent & { wheelDeltaY?: number });
    if (!pixels) trackpadAt = event.timeStamp;
    if (event.timeStamp - trackpadAt < TRACKPAD_PAUSE) return stop();
    event.preventDefault();
    if (!request) {
      motion = { at: window.scrollY, speed: 0 };
      target = written = window.scrollY;
      last = performance.now();
      request = requestAnimationFrame(frame);
    }
    const end = document.documentElement.scrollHeight - window.innerHeight;
    // Turning the wheel back answers at once, without finishing the old journey first.
    if ((target - motion.at) * pixels < 0) target = motion.at;
    target = Math.min(end, Math.max(0, target + pixels));
  }

  onMounted(() => {
    reduced = matchMedia('(prefers-reduced-motion: reduce)');
    addEventListener('wheel', wheel, { passive: false });
    addEventListener('keydown', stop);
    addEventListener('pointerdown', stop);
  });
  onUnmounted(() => {
    stop();
    removeEventListener('wheel', wheel);
    removeEventListener('keydown', stop);
    removeEventListener('pointerdown', stop);
  });
}
