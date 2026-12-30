import { defineConfig } from 'vitepress';
import { LAUNCHED } from '../data/site.ts';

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
