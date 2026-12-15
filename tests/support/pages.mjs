import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const SRC = join(import.meta.dirname, '..', '..', 'src');
const names = (dir, ext) =>
  readdirSync(join(SRC, dir))
    .filter((f) => f.endsWith(ext))
    .map((f) => f.slice(0, -ext.length));

/** All page paths: the .astro pages in src/pages plus one page per case. */
export const PAGES = [
  ...names('pages', '.astro').map((n) => (n === 'index' ? '/' : `/${n}`)),
  ...names('content/cases', '.md').map((n) => `/cases/${n}`),
].sort();

/** Optional filter: PAGES_FILTER=cases npx playwright test */
export const SELECTED_PAGES = process.env.PAGES_FILTER
  ? PAGES.filter((p) => p.includes(process.env.PAGES_FILTER))
  : PAGES;

export const CANDIDATE = process.env.CANDIDATE_URL || 'http://localhost:8080';

/** Breakpoints of the CSS (desktop-first) */
export const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 991, height: 1000 },
  landscape: { width: 767, height: 900 },
  mobile: { width: 479, height: 850 },
};
