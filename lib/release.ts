/** One line for each file that still links to a placeholder address. */
export function placeholderLinks(files: { path: string; text: string }[]): string[] {
  return files.flatMap(({ path, text }) => {
    const found = new Set(text.match(/https?:\/\/example\.invalid[\w./-]*/g));
    return found.size ? [`${path}: ${[...found].join(', ')}`] : [];
  });
}
