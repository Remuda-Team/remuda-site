// How firmly the page is pulled to where the wheel sent it, per second. Lower is heavier.
const PULL = 11;
/** Pixels in one line, for browsers that count the wheel in lines. Three lines make a notch of 100. */
const LINE = 100 / 3;

export type Motion = { at: number; speed: number };

/** A spring that never overshoots from rest. It gathers speed first, so the page seems to have weight. */
export function glide({ at, speed }: Motion, target: number, elapsed: number): Motion {
  const time = elapsed / 1000;
  const gap = at - target;
  const push = speed + PULL * gap;
  const fade = Math.exp(-PULL * time);
  const next = { at: target + (gap + push * time) * fade, speed: (speed - PULL * push * time) * fade };
  return Math.abs(next.at - target) < 0.4 && Math.abs(next.speed) < 12 ? { at: target, speed: 0 } : next;
}

export type Wheel = { deltaY: number; deltaMode: number; wheelDeltaY?: number };

/** Pixels asked for by a mouse wheel's notches. Zero for a trackpad, which has momentum of its own. */
export function notchPixels({ deltaMode, deltaY, wheelDeltaY = 0 }: Wheel): number {
  if (deltaMode === 1) return deltaY * LINE;
  const notched = deltaMode === 0 && Math.abs(deltaY) >= 40 && wheelDeltaY !== 0 && wheelDeltaY % 120 === 0;
  return notched ? deltaY : 0;
}
