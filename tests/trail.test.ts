import assert from 'node:assert/strict';
import { test } from 'node:test';
import { follow, trailOffset } from '../lib/trail.ts';

const settle = (from: number, to: number, frame: number, time: number) => {
  let at = from;
  for (let passed = 0; passed < time; passed += frame) at = follow(at, to, frame);
  return at;
};

test('text comes to rest exactly, within three quarters of a second', () => {
  assert.equal(settle(0, 5000, 10, 750), 5000);
  assert.equal(settle(5000, 0, 10, 750), 0);
});

test('text is still visibly behind a tenth of a second after the scroll stops', () => {
  assert.ok(trailOffset(100 - settle(0, 100, 10, 100), 20) > 10);
});

test('a fast screen and a slow one settle at the same speed', () => {
  assert.ok(Math.abs(settle(0, 100, 5, 200) - settle(0, 100, 20, 200)) < 0.001);
});

test('text trails the scroll in both directions and never past its limit', () => {
  assert.ok(trailOffset(30, 20) > 0 && trailOffset(30, 20) <= 20);
  assert.equal(trailOffset(-30, 20), -trailOffset(30, 20));
  assert.ok(trailOffset(100000, 20) <= 20);
  assert.equal(trailOffset(0, 20), 0);
});

test('text never moves against the scroll', () => {
  for (let lag = 0; lag < 200; lag += 1) {
    const step = trailOffset(lag + 1, 20) - trailOffset(lag, 20);
    assert.ok(step >= 0 && step <= 1, `at ${lag}`);
  }
});
