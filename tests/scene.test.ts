import assert from 'node:assert/strict';
import { test } from 'node:test';
import { layerOffset, navLogoOpacity, sceneHeight } from '../lib/scene.ts';

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

test('layers hold back their share of the scroll', () => {
  near(layerOffset('sky', 100, 800, false), 55);
  near(layerOffset('logo', 100, 800, false), 74);
  near(layerOffset('mid', 100, 800, false), 17);
  near(layerOffset('near', 100, 800, false), 0);
  near(layerOffset('far', 100, 800, false), 36 - 120);
});

test('nothing moves with reduced motion, and the far layer stays raised', () => {
  near(layerOffset('sky', 500, 800, true), 0);
  near(layerOffset('far', 500, 800, true), -120);
});

test('the small logo waits until the large one has set', () => {
  assert.equal(navLogoOpacity(0, 1000), 0);
  assert.equal(navLogoOpacity(660, 1000), 0);
  near(navLogoOpacity(730, 1000), 0.5);
  assert.equal(navLogoOpacity(2000, 1000), 1);
});

test('in a short window the small logo waits for the scene, which is taller than the window', () => {
  assert.equal(sceneHeight(900), 900);
  assert.equal(sceneHeight(390), 560);
  assert.equal(navLogoOpacity(310, sceneHeight(390)), 0);
});
