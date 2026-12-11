import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

/** all files under `dir` with the given extension, recursively */
export async function* filesWithExt(dir: string, ext: string): AsyncGenerator<string> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* filesWithExt(path, ext);
    else if (entry.name.endsWith(ext)) yield path;
  }
}

/** all .html files under `dir`, recursively */
export const htmlFiles = (dir: string) => filesWithExt(dir, '.html');
