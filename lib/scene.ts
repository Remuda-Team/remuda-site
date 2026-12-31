export type Layer = 'sky' | 'logo' | 'far' | 'mid' | 'near';

// Share of the scroll each layer holds back. Distant things hold back most.
const HOLD: Record<Layer, number> = { sky: 0.55, logo: 0.74, far: 0.36, mid: 0.17, near: 0 };
/** The scene never gets shorter than this, in pixels, so the logo has room above the land. */
export const MIN_SCENE_HEIGHT = 560;
/** The rest of the first screen shows the sentence that says what this is. Opening.vue has the same share in its styles. */
export const SCENE_SHARE = 0.8;

export function sceneHeight(windowHeight: number): number {
  return Math.max(MIN_SCENE_HEIGHT, windowHeight * SCENE_SHARE);
}

/** Pixels to move a layer down. `still` is for reduced motion. */
export function layerOffset(layer: Layer, scrollY: number, still: boolean): number {
  return still ? 0 : scrollY * HOLD[layer];
}

/** The bar's small logo fades in only after the large one has set behind the land. */
export function navLogoOpacity(scrollY: number, height: number): number {
  return Math.min(1, Math.max(0, (scrollY / height - 0.66) / 0.14));
}

export type VistaLayer = 'sky' | 'back' | 'word' | 'ridge';
const VISTA_HOLD: Record<VistaLayer, number> = { sky: 0.26, back: 0.1, word: 0.06, ridge: 0 };
// The name has fully risen this far through its landscape's way up the window.
const RISEN = 0.42;

/** How far a landscape is through the window: 0 as it enters at the bottom, 1 as it leaves at the top. */
export function vistaProgress(top: number, height: number, windowHeight: number): number {
  return Math.min(1, Math.max(0, (windowHeight - top) / (windowHeight + height)));
}

/** Pixels to move a layer down. The name starts `rise` pixels low, behind the ridge, and comes up. */
export function vistaOffset(layer: VistaLayer, progress: number, travel: number, rise: number, still: boolean): number {
  if (still) return 0;
  const held = (progress - 0.5) * travel * VISTA_HOLD[layer];
  if (layer !== 'word') return held;
  return Math.max(0, held) + rise * Math.max(0, 1 - progress / RISEN) ** 1.5;
}

/** How brightly a word is lit, 0 to 1, as a sentence of `count` words is read from start to end. */
export function wordLight(index: number, count: number, progress: number): number {
  const spread = 4;
  return Math.min(1, Math.max(0, (progress * (count + spread) - index) / spread));
}
