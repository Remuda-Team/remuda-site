import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contour } from '../lib/contour.ts';

const numbers = (path: string) => path.match(/-?[\d.]+/g)!.map(Number);

test('a height line is closed, repeatable and stays near its size', () => {
  const path = contour(500, 400, 100, 3);
  assert.match(path, /^M.*Z$/);
  assert.equal(path, contour(500, 400, 100, 3));
  for (const [i, n] of numbers(path).entries()) assert.ok(Math.abs(n - (i % 2 ? 400 : 500)) <= 126, String(n));
});

test('height lines of one hill never cross', () => {
  const reach = (size: number) => {
    const n = numbers(contour(0, 0, size, 5));
    return n.flatMap((value, i) => (i % 2 ? [] : [Math.hypot(value, n[i + 1])]));
  };
  const inner = reach(400 * 0.82);
  reach(400).forEach((r, i) => assert.ok(r > inner[i]));
});
