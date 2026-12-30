import { builtFiles } from '../lib/built-files.ts';
import { hiddenPages, placeholderLinks } from '../lib/release.ts';

const found = placeholderLinks(builtFiles('.html', '.js'));
if (found.length) {
  console.error(`Not ready to publish. These files still have placeholder links:\n${found.join('\n')}`);
  process.exitCode = 1;
}
if (hiddenPages(builtFiles('.html')).length) {
  console.error('Not ready to publish. Pages are hidden from search engines until LAUNCHED is true in data/site.ts.');
  process.exitCode = 1;
}
