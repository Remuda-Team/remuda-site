import assert from 'node:assert/strict';
import { test } from 'node:test';
import { glide, notchPixels, type Motion } from '../lib/glide.ts';

const run = (motion: Motion, target: number, frame: number, time: number) => {
  const path = [motion];
  for (let passed = 0; passed < time; passed += frame) path.push(glide(path.at(-1)!, target, frame));
  return path;
};
const rest = { at: 0, speed: 0 };

test('the page comes to rest exactly where the wheel sent it, within a second', () => {
  assert.deepEqual(run(rest, 100, 10, 1000).at(-1), { at: 100, speed: 0 });
  assert.deepEqual(run({ at: 900, speed: 0 }, 0, 10, 1000).at(-1), { at: 0, speed: 0 });
});

test('it gathers speed before it slows, and never passes the target', () => {
  const path = run(rest, 100, 10, 1000).map(motion => motion.at);
  const steps = path.slice(1).map((at, i) => at - path[i]);
  assert.ok(steps[3] > steps[0]);
  assert.ok(steps.every(step => step >= 0));
  assert.ok(Math.max(...path) <= 100);
});

test('most of the way is done in under half a second', () => {
  assert.ok(run(rest, 100, 10, 400).at(-1)!.at > 90);
});

test('a fast screen and a slow one move at the same speed', () => {
  assert.ok(Math.abs(run(rest, 100, 5, 200).at(-1)!.at - run(rest, 100, 20, 200).at(-1)!.at) < 0.001);
});

test('only mouse wheels glide', () => {
  assert.equal(notchPixels({ deltaMode: 0, deltaY: 100, wheelDeltaY: -120 }), 100);
  assert.equal(notchPixels({ deltaMode: 0, deltaY: -80, wheelDeltaY: 120 }), -80);
  assert.equal(Math.round(notchPixels({ deltaMode: 1, deltaY: 3 })), 100);
  assert.equal(notchPixels({ deltaMode: 0, deltaY: 4, wheelDeltaY: -12 }), 0);
  assert.equal(notchPixels({ deltaMode: 0, deltaY: 57, wheelDeltaY: -171 }), 0);
  assert.equal(notchPixels({ deltaMode: 2, deltaY: 1 }), 0);
});
