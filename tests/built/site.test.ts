import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { principles } from '../../data/principles.ts';
import { LAUNCHED } from '../../data/site.ts';
import { builtFiles } from '../../lib/built-files.ts';
import { hiddenPages } from '../../lib/release.ts';

const files = builtFiles('.html', '.css', '.js');
const page = (path: string) => files.find(file => file.path === path)?.text ?? '';
const containing = (text: string) => files.filter(file => file.text.includes(text)).map(file => file.path);
const escaped = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll("'", '&#39;');

test('has every page', () => {
  for (const path of ['index', 'servers', '404', 'docs/index', 'docs/build', 'docs/how-it-fits', 'docs/movement', 'docs/planned', 'docs/philosophy']) {
    assert.ok(page(`${path}.html`), path);
  }
});

test('every page has a tab icon and a picture for shared links', () => {
  const root = join(import.meta.dirname, '../../.vitepress/dist');
  for (const { path, text } of files.filter(file => file.path.endsWith('.html'))) {
    const icon = /<link rel="icon"[^>]*href="([^"]+)"/.exec(text)?.[1];
    const picture = /<meta property="og:image" content="https:\/\/remuda\.mp([^"]+)"/.exec(text)?.[1];
    assert.ok(icon && existsSync(join(root, icon)), `${path}: icon ${icon}`);
    assert.ok(picture && existsSync(join(root, picture)), `${path}: picture ${picture}`);
  }
});

test('every page has its own title, description and address for shared links', () => {
  const pages = files.filter(file => file.path.endsWith('.html') && file.path !== '404.html');
  for (const property of ['title', 'description', 'url']) {
    const values = pages.map(({ path, text }) => {
      const found = [...text.matchAll(new RegExp(`<meta property="og:${property}" content="([^"]+)"`, 'g'))];
      assert.equal(found.length, 1, `${path}: og:${property}`);
      return found[0][1];
    });
    assert.equal(new Set(values).size, pages.length, property);
  }
  assert.ok(page('index.html').includes('property="og:url" content="https://remuda.mp/"'));
  assert.ok(page('docs/build.html').includes('property="og:url" content="https://remuda.mp/docs/build"'));
});

test('contains no sample servers', () => {
  assert.deepEqual(containing('203.0.113.'), []);
  assert.deepEqual(containing('Sample Saloon'), []);
  assert.deepEqual(containing('Sample data'), []);
});

test('asks no other company for anything', () => {
  assert.deepEqual([...containing('fonts.googleapis.com'), ...containing('fonts.gstatic.com')], []);
  const outside: string[] = [];
  for (const { path, text } of files) {
    const addresses = path.endsWith('.html')
      ? [...text.matchAll(/\ssrc="([^"]*)"/g), ...text.matchAll(/<link(?=[^>]*rel="(?:stylesheet|preload|modulepreload|icon)")[^>]*href="([^"]*)"/g)]
      : path.endsWith('.css') ? [...text.matchAll(/url\(["']?([^"')]*)/g)] : [];
    for (const [, address] of addresses) {
      if (/^(?:https?:)?\/\//.test(address)) outside.push(`${path}: ${address}`);
    }
  }
  assert.deepEqual(outside, []);
});

test('publishes no research or plans', () => {
  assert.deepEqual(containing('Remuda: research and proposed framework'), []);
  assert.deepEqual(containing('superpowers'), []);
});

test('says it is not affiliated', () => {
  assert.ok(page('index.html').includes(escaped("Remuda is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.")));
});

test('shows every principle without JavaScript', () => {
  for (const { text } of principles) assert.ok(page('index.html').includes(escaped(text)), text);
});

test('hides from search engines until launch, and not after', () => {
  const pages = files.filter(file => file.path.endsWith('.html'));
  assert.equal(hiddenPages(pages).length, LAUNCHED ? 0 : pages.length);
});
