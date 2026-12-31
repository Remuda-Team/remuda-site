import assert from 'node:assert/strict';
import { test } from 'node:test';
import { layerOffset, navLogoOpacity, sceneHeight, vistaOffset, vistaProgress, wordLight } from '../lib/scene.ts';

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

test('layers hold back their share of the scroll', () => {
  near(layerOffset('sky', 100, false), 55);
  near(layerOffset('logo', 100, false), 74);
  near(layerOffset('mid', 100, false), 17);
  near(layerOffset('near', 100, false), 0);
  near(layerOffset('far', 100, false), 36);
});

test('nothing moves with reduced motion', () => {
  near(layerOffset('sky', 500, true), 0);
  near(layerOffset('far', 500, true), 0);
});

test('the small logo waits until the large one has set', () => {
  assert.equal(navLogoOpacity(0, 1000), 0);
  assert.equal(navLogoOpacity(660, 1000), 0);
  near(navLogoOpacity(730, 1000), 0.5);
  assert.equal(navLogoOpacity(2000, 1000), 1);
});

test('in a short window the small logo waits for the scene, which is taller than the window', () => {
  assert.equal(sceneHeight(1000), 1000);
  assert.equal(sceneHeight(390), 560);
  assert.equal(navLogoOpacity(310, sceneHeight(390)), 0);
});

test('a landscape is halfway when it is centred in the window', () => {
  near(vistaProgress(800, 600, 800), 0);
  near(vistaProgress(100, 600, 800), 0.5);
  near(vistaProgress(-600, 600, 800), 1);
});

test('a name starts behind the ridge and has risen before it is centred', () => {
  near(vistaOffset('word', 0, 1400, 200, false), 200);
  near(vistaOffset('word', 0.5, 1400, 200, false), 0);
  near(vistaOffset('ridge', 0.9, 1400, 200, false), 0);
  assert.ok(vistaOffset('sky', 0.9, 1400, 200, false) > vistaOffset('back', 0.9, 1400, 200, false));
});

test('names stand still in full view with reduced motion', () => {
  near(vistaOffset('word', 0, 1400, 200, true), 0);
  near(vistaOffset('sky', 0.9, 1400, 200, true), 0);
});

test('a sentence lights in order, and every word is lit at the end', () => {
  assert.equal(wordLight(0, 10, 0), 0);
  assert.ok(wordLight(2, 10, 0.4) > wordLight(6, 10, 0.4));
  assert.equal(wordLight(9, 10, 1), 1);
});
