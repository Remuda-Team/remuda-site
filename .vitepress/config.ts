import { copyFile } from 'node:fs/promises';
import { join } from 'node:path';
import { defineConfig } from 'vitepress';
import { systems } from '../data/features.ts';
import { links } from '../data/links.ts';
import { LAUNCHED } from '../data/site.ts';
import { menu } from './theme/menu.ts';

// Link previews need a full address.
const address = 'https://remuda.mp';
const title = 'Remuda: multiplayer for Red Dead Redemption on PC';
const description = "Remuda is an unofficial multiplayer mod for the 2024 PC release of Red Dead Redemption. You'll be able to host your own server or join someone else's. It's still in development, so there's nothing to download yet.";

export default defineConfig({
  lang: 'en',
  title: 'Remuda',
  description,
  cleanUrls: true,
  srcExclude: ['README.md', 'AGENTS.md', 'CLAUDE.md', 'LICENSE-EXCEPTION.md', 'content/**', 'art/**'],
  head: [
    ['meta', { property: 'og:site_name', content: 'Remuda' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: `${address}/art/share.jpg` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'The Remuda logo above a red western landscape' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/art/icon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/art/icon-apple.png' }],
    ['meta', { name: 'theme-color', content: '#121211' }],
    ...(LAUNCHED ? [] : [['meta', { name: 'robots', content: 'noindex' }] as [string, Record<string, string>]]),
  ],
  // Each page's own title and description for shared links. The description is set at the top of the page's file.
  transformHead({ page, pageData }) {
    const found = page !== '404.md';
    const path = page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
    return [
      ['meta', { property: 'og:title', content: (found && pageData.title) || title }],
      ['meta', { property: 'og:description', content: (found && pageData.description) || description }],
      ...(found ? [
        ['meta', { property: 'og:url', content: `${address}/${path}` }],
        ['link', { rel: 'canonical', href: `${address}/${path}` }],
      ] as [string, Record<string, string>][] : []),
    ];
  },
  async buildEnd({ outDir }) {
    await copyFile('LICENSE', join(outDir, links.licence));
    await copyFile('LICENSE-EXCEPTION.md', join(outDir, links.licenceException));
  },
  themeConfig: {
    logo: { light: '/art/logo-nav-dark.webp', dark: '/art/logo-nav.webp', alt: 'Remuda home' },
    siteTitle: false,
    nav: menu.map(item => (item.link === '/docs/' ? { ...item, activeMatch: '^/docs/' } : item)),
    sidebar: [
      { text: 'What Remuda is', link: '/docs/' },
      { text: 'Build from source', link: '/docs/build' },
      { text: 'How it fits together', link: '/docs/how-it-fits' },
      { text: 'Movement and messages', link: '/docs/movement' },
      { text: 'Planned features', link: '/docs/planned' },
      { text: 'Philosophy', link: '/docs/philosophy' },
    ],
    outline: [2, 3],
    search: {
      provider: 'local',
      options: {
        // The index is made from Markdown, so give it the list that Vue draws on the page.
        _render(source, env, md) {
          if (env.relativePath !== 'docs/planned.md') return md.render(source, env);
          const list = systems.map(system =>
            `## ${system.name}\n\n${system.features.map(f => `${f.name}: ${f.text}`).join('\n\n')}`);
          return md.render(`# Planned features\n\n${list.join('\n\n')}`, env);
        },
      },
    },
  },
  markdown: {
    config(md) {
      // The philosophy text is a copy from the main repository, where these files sit one folder up.
      md.core.ruler.push('main-repository-links', state => {
        for (const token of state.tokens.flatMap(block => block.children ?? [])) {
          const file = token.attrGet('href')?.match(/^\.\.\/(LICENSE(?:-EXCEPTION\.md)?)$/)?.[1];
          if (file) token.attrSet('href', file === 'LICENSE' ? links.licence : links.licenceException);
        }
      });
    },
  },
  vite: {
    server: { host: '127.0.0.1' },
    plugins: [{
      // Vite 5 lets any web page call this address, and its Windows handling has known holes.
      name: 'no-open-in-editor',
      configureServer(server) {
        server.middlewares.use('/__open-in-editor', (_request, response) => {
          response.statusCode = 404;
          response.end();
        });
      },
    }],
  },
});
