import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ageText, applyResult, choices, fetchServers, filterServers, parseServers, sortServers, totals, totalsText,
  type Filters, type ListState, type Server,
} from '../lib/servers.ts';

const ok: Server = {
  id: 'a1', name: 'Example', mode: 'Freeroam', language: 'en', players: 12, maxPlayers: 32, address: '203.0.113.5:4000',
};
const any: Filters = { query: '', mode: '', language: '', hideEmpty: false };
const names = (servers: Server[] | null) => servers?.map(s => s.name);

test('returns null for a reply that is not the agreed shape', () => {
  for (const body of [null, [], 'x', 7, {}, { servers: {} }]) assert.equal(parseServers(body), null);
});

test('keeps a valid entry and drops unknown fields', () => {
  assert.deepEqual(parseServers({ servers: [{ ...ok, html: '<b>' }] }), [ok]);
});

const bad: [string, unknown][] = [
  ['empty name', { ...ok, name: '' }],
  ['blank name', { ...ok, name: '   ' }],
  ['long name', { ...ok, name: 'x'.repeat(81) }],
  ['long mode', { ...ok, mode: 'x'.repeat(25) }],
  ['long id', { ...ok, id: 'x'.repeat(65) }],
  ['long address', { ...ok, address: 'x'.repeat(258) + ':4000' }],
  ['address with a space', { ...ok, address: 'a b:1' }],
  ['address that is a script', { ...ok, address: 'javascript:alert(1)//' }],
  ['address without a port', { ...ok, address: '203.0.113.5' }],
  ['port 0', { ...ok, address: '203.0.113.5:0' }],
  ['port 65536', { ...ok, address: '203.0.113.5:65536' }],
  ['three-letter language', { ...ok, language: 'eng' }],
  ['capital language', { ...ok, language: 'EN' }],
  ['negative players', { ...ok, players: -1 }],
  ['half a player', { ...ok, players: 1.5 }],
  ['players as text', { ...ok, players: '3' }],
  ['too many players', { ...ok, players: 1025, maxPlayers: 1025 }],
  ['more players than slots', { ...ok, players: 33 }],
  ['too many slots', { ...ok, maxPlayers: 1025 }],
  ['null', null],
  ['a number', 7],
];
for (const [what, entry] of bad) {
  test(`drops a bad entry and keeps the rest: ${what}`, () => {
    assert.deepEqual(parseServers({ servers: [ok, entry] }), [ok]);
  });
}

test('accepts values exactly at the limits', () => {
  const edge = { ...ok, name: 'n'.repeat(80), mode: 'm'.repeat(24), id: 'i'.repeat(64), players: 1024, maxPlayers: 1024,
    address: 'x'.repeat(257) + ':4000' };
  assert.deepEqual(parseServers({ servers: [edge] }), [edge]);
});

test('drops names with control or direction characters', () => {
  for (const name of ['a\nb', 'a\u202Eb', 'a\u2066b', 'a\u200Fb'])
    assert.deepEqual(parseServers({ servers: [{ ...ok, name }, { ...ok, mode: name }] }), []);
});

test('keeps the first of two entries with the same id', () => {
  assert.deepEqual(names(parseServers({ servers: [ok, { ...ok, name: 'Copy' }] })), ['Example']);
});

test('reads at most 1,000 servers', () => {
  const many = Array.from({ length: 1001 }, (_, i) => ({ ...ok, id: `s${i}` }));
  assert.equal(parseServers({ servers: many })?.length, 1000);
});

test('sorts by players, then name, without changing its input', () => {
  const input = [{ ...ok, name: 'B', players: 3 }, { ...ok, name: 'A', players: 3 }, { ...ok, name: 'C', players: 9 }];
  assert.deepEqual(names(sortServers(input)), ['C', 'A', 'B']);
  assert.deepEqual(names(input), ['B', 'A', 'C']);
});

test('searches names without caring about capitals or outer spaces', () => {
  assert.deepEqual(names(filterServers([ok, { ...ok, name: 'Other' }], { ...any, query: '  EXAM ' })), ['Example']);
});

test('combines filters', () => {
  const list = [ok, { ...ok, name: 'German', language: 'de' }, { ...ok, name: 'Race', mode: 'Racing' }, { ...ok, name: 'Empty', players: 0 }];
  assert.deepEqual(names(filterServers(list, { query: '', mode: 'Freeroam', language: 'en', hideEmpty: true })), ['Example']);
  assert.equal(filterServers(list, any).length, 4);
});

test('treats search text as text', () => {
  assert.deepEqual(names(filterServers([ok, { ...ok, name: 'Odd .* name' }], { ...any, query: '.*' })), ['Odd .* name']);
});

test('lists each choice once, in order', () => {
  assert.deepEqual(choices([{ ...ok, mode: 'Racing' }, ok, ok], 'mode', ''), ['Freeroam', 'Racing']);
});

test('keeps a chosen mode that is no longer listed', () => {
  assert.deepEqual(choices([ok], 'mode', 'Gone'), ['Freeroam', 'Gone']);
});

test('adds up players and servers', () => {
  assert.deepEqual(totals([ok, { ...ok, players: 3 }]), { players: 15, servers: 2 });
  assert.deepEqual(totals([]), { players: 0, servers: 0 });
});

const start: ListState = { status: 'loading', servers: [], updatedAt: null };

test('first failure is failed; a later failure keeps the last list as stale with its old time', () => {
  const failed = applyResult(start, null, 5);
  assert.deepEqual(failed, { status: 'failed', servers: [], updatedAt: null });
  assert.equal(applyResult(failed, null, 6).status, 'failed');
  const ready = applyResult(start, [ok], 10);
  assert.deepEqual(applyResult(ready, null, 20), { status: 'stale', servers: [ok], updatedAt: 10 });
});

test('an empty list that goes stale is still a list', () => {
  assert.equal(applyResult(applyResult(start, [], 10), null, 20).status, 'stale');
});

test('a good result after a failure is ready again', () => {
  const stale: ListState = { status: 'stale', servers: [ok], updatedAt: 10 };
  assert.deepEqual(applyResult(stale, [], 30), { status: 'ready', servers: [], updatedAt: 30 });
});

const replying = (body: string, status = 200) => (async () => new Response(body, { status })) as typeof fetch;

test('reads a good reply', async () => {
  assert.deepEqual(await fetchServers(replying(JSON.stringify({ servers: [ok] }))), [ok]);
});

test('gives null for a network error, a 500, bad JSON, and a body over 2,000,000 characters', async () => {
  assert.equal(await fetchServers((async () => { throw new TypeError('offline'); }) as typeof fetch), null);
  assert.equal(await fetchServers(replying(JSON.stringify({ servers: [ok] }), 500)), null);
  assert.equal(await fetchServers(replying('{')), null);
  assert.equal(await fetchServers(replying(JSON.stringify({ servers: [ok], pad: 'x'.repeat(2_000_000) }))), null);
});

test('every sample server passes the same checks as a listed one', async () => {
  const { sampleServers } = await import('../data/sample-servers.ts');
  assert.deepEqual(parseServers({ servers: sampleServers }), sampleServers);
  assert.ok(sampleServers.length === 12 && sampleServers.every(s => s.name.startsWith('Sample ')));
});

test('counts players and servers in words', () => {
  assert.equal(totalsText({ players: 214, servers: 12 }), '214 players on 12 servers');
  assert.equal(totalsText({ players: 1, servers: 1 }), '1 player on 1 server');
  assert.equal(totalsText({ players: 0, servers: 3 }), '0 players on 3 servers');
});

test('says how old a list is', () => {
  assert.equal(ageText(20_000), 'Last updated less than a minute ago');
  assert.equal(ageText(60_000), 'Last updated 1 minute ago');
  assert.equal(ageText(150_000), 'Last updated 2 minutes ago');
});

test('drops names nobody could see, and line separators', () => {
  for (const name of ['\u200B\u200B', '\u3164', 'a\u2028b', 'a\u2029b', 'a\u061Cb'])
    assert.deepEqual(parseServers({ servers: [{ ...ok, name }] }), [], JSON.stringify(name));
  assert.equal(parseServers({ servers: [{ ...ok, name: 'Räuber 牛仔 🤠' }] })?.length, 1);
});
