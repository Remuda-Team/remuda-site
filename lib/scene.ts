export type Layer = 'sky' | 'logo' | 'far' | 'mid' | 'near';

// Share of the scroll each layer holds back. Distant things hold back most.
const HOLD: Record<Layer, number> = { sky: 0.55, logo: 0.74, far: 0.36, mid: 0.17, near: 0 };
// The buttes sit this much of the scene's height higher than drawn, to clear the ridge in front.
const FAR_RAISE = 0.15;
/** The scene never gets shorter than this, in pixels, so the logo has room above the land. */
export const MIN_SCENE_HEIGHT = 560;

export function sceneHeight(windowHeight: number): number {
  return Math.max(MIN_SCENE_HEIGHT, windowHeight);
}

/** Pixels to move a layer down. `still` is for reduced motion. */
export function layerOffset(layer: Layer, scrollY: number, height: number, still: boolean): number {
  const held = still ? 0 : scrollY * HOLD[layer];
  return layer === 'far' ? held - height * FAR_RAISE : held;
}

/** The bar's small logo fades in only after the large one has set behind the land. */
export function navLogoOpacity(scrollY: number, height: number): number {
  return Math.min(1, Math.max(0, (scrollY / height - 0.66) / 0.14));
}
