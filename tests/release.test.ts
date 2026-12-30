import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hiddenPages, placeholderLinks } from '../lib/release.ts';

test('reports every file that still has a placeholder link', () => {
  const found = placeholderLinks([
    { path: 'index.html', text: '<a href="https://example.invalid/discord">Discord</a>' },
    { path: 'servers.html', text: '<a href="/docs/">Docs</a>' },
  ]);
  assert.equal(found.length, 1);
  assert.match(found[0], /index\.html/);
});

test('says nothing about clean files', () => {
  assert.deepEqual(placeholderLinks([{ path: 'index.html', text: '<a href="/docs/">Docs</a>' }]), []);
});

test('reports pages that search engines are told to skip', () => {
  assert.deepEqual(hiddenPages([
    { path: 'index.html', text: '<meta name="robots" content="noindex">' },
    { path: 'servers.html', text: '<meta name="theme-color" content="#121211">' },
  ]), ['index.html']);
});
