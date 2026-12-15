// Branch previews are served from a sub folder (PATH_PREFIX=/repo/preview/branch/).
// After the build, root-relative URLs in the HTML ("/contact", "/assets/…", "/_astro/…")
// and in the CSS bundle (url(/assets/…)) get the prefix — the same thing Eleventy's
// HtmlBasePlugin did. Pages, components and CSS can keep writing plain root-relative URLs.
import type { AstroIntegration } from 'astro';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { filesWithExt, htmlFiles } from './html-files';

const ATTRS = ['href', 'src', 'poster', 'action'];

// attribute names are matched case-insensitively: React writes `srcSet`
export function prefixHtml(html: string, prefix: string): string {
  const add = (url: string) => (url.startsWith('/') && !url.startsWith('//') ? prefix + url.slice(1) : url);
  return (
    html
      .replace(new RegExp(`(\\s(?:${ATTRS.join('|')})=")([^"]*)"`, 'gi'), (_, attr, url) => `${attr}${add(url)}"`)
      // redirect pages (astro.config.mjs `redirects`): <meta http-equiv="refresh" content="0;url=/ai">
      .replace(/(\scontent="\d+;\s*url=)([^"]*)"/gi, (_, attr, url) => `${attr}${add(url)}"`)
      .replace(
        /(\ssrcset=")([^"]*)"/gi,
        (_, attr, set: string) =>
          `${attr}${set
            .split(',')
            .map((c) => c.replace(/^(\s*)(\S+)/, (_m, ws, url) => ws + add(url)))
            .join(',')}"`,
      )
  );
}

export function prefixCss(css: string, prefix: string): string {
  return css.replace(/url\((["']?)\/(?!\/)/g, (_, quote) => `url(${quote}${prefix}`);
}

export default function pathPrefix(prefix = '/'): AstroIntegration {
  return {
    name: 'path-prefix',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (prefix === '/') return;
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          await writeFile(file, prefixHtml(await readFile(file, 'utf8'), prefix));
        }
        for await (const file of filesWithExt(fileURLToPath(dir), '.css')) {
          await writeFile(file, prefixCss(await readFile(file, 'utf8'), prefix));
        }
      },
    },
  };
}
