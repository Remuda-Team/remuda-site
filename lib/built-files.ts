import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** The finished site's text files with these endings, with paths relative to the site's root. */
export function builtFiles(...endings: string[]): { path: string; text: string }[] {
  const root = join(import.meta.dirname, '../.vitepress/dist');
  return readdirSync(root, { recursive: true, encoding: 'utf8' })
    .filter(path => endings.some(ending => path.endsWith(ending)))
    .map(path => ({ path: path.replaceAll('\\', '/'), text: readFileSync(join(root, path), 'utf8') }));
}
