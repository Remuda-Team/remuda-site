import { builtFiles } from '../lib/built-files.ts';
import { placeholderLinks } from '../lib/release.ts';

const found = placeholderLinks(builtFiles('.html', '.js'));
if (found.length) {
  console.error(`Not ready to publish. These files still have placeholder links:\n${found.join('\n')}`);
  process.exitCode = 1;
}
