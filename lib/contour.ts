/** A closed, uneven loop, like a height line on a map. The same numbers always give the same loop. */
export function contour(x: number, y: number, size: number, seed: number): string {
  const steps = 96;
  const points = Array.from({ length: steps }, (_, i) => {
    const turn = i / steps * Math.PI * 2;
    const uneven = 1 + 0.13 * Math.sin(turn * 2 + seed) + 0.08 * Math.sin(turn * 3 + seed * 2.3 + size / 90) + 0.04 * Math.sin(turn * 5 + seed * 4.1);
    return `${(x + Math.cos(turn) * size * uneven).toFixed(1)} ${(y + Math.sin(turn) * size * uneven * 0.72).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
}
