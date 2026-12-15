// After the build, every <img> of a local image without width/height gets its intrinsic
// size as width and height attributes, so the browser can reserve its space before the
// image loads (no layout shift). Covers components, raw HTML and markdown alike.
// The CSS keeps the rendered size as it was (see `img` in src/styles/base.css).
import type { AstroIntegration } from 'astro';
import { imageMetadata } from 'astro/assets/utils';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { htmlFiles } from './html-files';

const sizes = new Map<string, Promise<{ width: number; height: number } | null>>();

/** intrinsic size of a file in public/, by its site path ("/assets/images/x.png") */
function sizeOf(publicDir: string, src: string) {
  if (!sizes.has(src)) {
    sizes.set(
      src,
      (async () => {
        if (!src.startsWith('/') || src.startsWith('//')) return null;
        try {
          const { width, height } = await imageMetadata(await readFile(join(publicDir, decodeURIComponent(src))), src);
          return width && height ? { width: Math.round(width), height: Math.round(height) } : null;
        } catch {
          return null;
        }
      })(),
    );
  }
  return sizes.get(src)!;
}

export async function addImageDimensions(html: string, publicDir: string): Promise<string> {
  const tags = [...new Set(html.match(/<img\s[^>]*>/gi) ?? [])];
  for (const tag of tags) {
    if (/\s(width|height)=/i.test(tag)) continue;
    const src = tag.match(/\ssrc="([^"]*)"/i)?.[1];
    const size = src && (await sizeOf(publicDir, src.replace(/&amp;/g, '&')));
    if (!size) continue;
    html = html.replaceAll(tag, tag.replace(/^<img/i, `<img width="${size.width}" height="${size.height}"`));
  }
  return html;
}

export default function imageDimensions(): AstroIntegration {
  let publicDir = '';
  return {
    name: 'image-dimensions',
    hooks: {
      'astro:config:done': ({ config }) => {
        publicDir = fileURLToPath(config.publicDir);
      },
      'astro:build:done': async ({ dir }) => {
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          await writeFile(file, await addImageDimensions(await readFile(file, 'utf8'), publicDir));
        }
      },
    },
  };
}
