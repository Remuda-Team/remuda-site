import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { systems } from '../data/features.ts';
import { icons } from '../data/icons.ts';
import { principles } from '../data/principles.ts';
import { stages } from '../data/roadmap.ts';

test('has the 25 planned features in four systems', () => {
  assert.deepEqual(systems.map(s => [s.name, s.features.length]),
    [['In the game', 8], ['Servers', 5], ['Scripting', 7], ['Launcher', 5]]);
});

test('only the approved five features are under way and none are done', () => {
  const all = systems.flatMap(s => s.features);
  assert.deepEqual(all.filter(f => f.status !== 'Planned').map(f => [f.name, f.status]),
    [['Other players', 'Under way'], ['Original game modes', 'Under way'], ['Townsfolk', 'Under way'],
      ['Movement checks', 'Under way'], ['Nearby updates', 'Under way']]);
});

test('a finished stage links to its result', () => {
  for (const s of stages.filter(s => s.status === 'Done'))
    assert.match(s.evidence ?? '', /^https:\/\//, s.name);
});

test('principle titles match PHILOSOPHY.md, in order', () => {
  const md = readFileSync(new URL('../content/PHILOSOPHY.md', import.meta.url), 'utf8');
  assert.deepEqual(principles.map(p => p.title), [...md.matchAll(/^\d+\. \*\*(.+?)\.\*\*/gm)].map(m => m[1]));
});

test('every icon asked for is drawn, in the colour of the text', () => {
  const asked = [...systems.flatMap(s => s.features), ...stages].flatMap(item => item.icon ?? []);
  for (const name of [...asked, 'rider', 'key', 'hall', 'badge', 'cross', 'ring']) assert.ok(icons[name], name);
  for (const [name, drawing] of Object.entries(icons)) assert.doesNotMatch(drawing, /fill="|stroke="|#|href/, name);
});
