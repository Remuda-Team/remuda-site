// How quickly text catches up with the page, in milliseconds. Most of the way is done after three of these.
const CATCH_UP = 130;
// A long jump settles as fast as a flick of the wheel.
const MAX_LAG = 160;

/** The scroll position the text has reached, `elapsed` milliseconds later. */
export function follow(at: number, scrollY: number, elapsed: number): number {
  const lag = Math.min(MAX_LAG, Math.max(-MAX_LAG, scrollY - at)) * Math.exp(-elapsed / CATCH_UP);
  return Math.abs(lag) < 0.6 ? scrollY : scrollY - lag;
}

/** Pixels to hold text back. Never more than `limit`, and never so much that it moves against the scroll. */
export function trailOffset(lag: number, limit: number): number {
  return limit * Math.tanh(lag / limit);
}
