import { defineConfig } from 'vitepress';
import { systems } from '../data/features.ts';
import { links } from '../data/links.ts';
import { LAUNCHED } from '../data/site.ts';
import { menu } from './theme/menu.ts';

const title = 'Remuda: multiplayer for Red Dead Redemption on PC';
const description = "Red Dead Redemption on PC has no multiplayer, so we're making it. It's early and there's nothing to download yet.";

export default defineConfig({
  lang: 'en',
  title: 'Remuda',
  description,
  cleanUrls: true,
  srcExclude: ['README.md', 'AGENTS.md', 'CLAUDE.md', 'LICENSE-EXCEPTION.md', 'content/**', 'art/**'],
  head: [
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { name: 'theme-color', content: '#121211' }],
    ...(LAUNCHED ? [] : [['meta', { name: 'robots', content: 'noindex' }] as [string, Record<string, string>]]),
  ],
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
          if (file) token.attrSet('href', `${links.github}/blob/main/${file}`);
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
