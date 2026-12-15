// Images. Raster images (png/jpg/webp) live in src/assets/images and go through Astro's image
// pipeline: each is converted to WebP in a range of widths, and the browser picks the
// smallest that fits (srcset + sizes). Pages, content and components refer to them by
// their site path ('/assets/images/name.png'), as on the original site.
// SVGs, favicons, og:images and CSS backgrounds stay in public/assets/images, as they are.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}');
const byName = new Map(Object.entries(files).map(([path, load]) => [path.split('/').pop()!, load]));

/** widths to generate (up to the image's own width) */
const WIDTHS = [64, 128, 256, 384, 512, 768, 1024, 1366, 1920];

export type OptimizedImage = {
  src: string;
  srcset: string;
  width: number;
  height: number;
  /**
   * the original's exact aspect ratio. The resized files have rounded dimensions, so their
   * own ratio can be a fraction of a pixel off; set as CSS aspect-ratio, the layout is
   * the same as with the original image.
   */
  aspectRatio: string;
};

const cache = new Map<string, Promise<OptimizedImage | null>>();

/** Encode a site path for use in src/srcset (spaces, commas, ...). */
export const encodePath = (path = '') => encodeURI(path).replace(/,/g, '%2C');

const fileName = (src: string) => {
  const name = src.split('/').pop() ?? '';
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
};

/** true for a site path of an image handled by the image pipeline */
export const isOptimized = (src: string) => src.startsWith('/assets/images/') && byName.has(fileName(src));

/**
 * The optimized versions of an image in src/assets/images, by site path; null for other
 * images (SVGs, public files, remote URLs). Cached: an image is processed once per build.
 */
export function optimizeImage(src: string): Promise<OptimizedImage | null> {
  if (!cache.has(src)) {
    cache.set(
      src,
      (async () => {
        const load = src.startsWith('/assets/images/') && byName.get(fileName(src));
        if (!load) return null;
        const meta = (await load()).default;
        const max = Math.min(meta.width, WIDTHS.at(-1)!);
        const widths = [...WIDTHS.filter((w) => w < max), max];
        const image = await getImage({ src: meta, widths, format: 'webp' });
        return {
          src: image.src,
          srcset: image.srcSet.attribute,
          width: max,
          height: Math.round((meta.height * max) / meta.width),
          aspectRatio: `${meta.width} / ${meta.height}`,
        };
      })(),
    );
  }
  return cache.get(src)!;
}

/**
 * Optimize the <img>s of an HTML string (Markdown bodies): src/srcset/sizes/width/height
 * for images in src/assets/images. `sizes(fraction)` says how wide they are shown; fraction
 * is 1, or less for images in a <figure style="max-width: N%">.
 */
export async function optimizeHtml(html: string, sizes: (fraction: number) => string): Promise<string> {
  const tags = [...new Set(html.match(/<img\s[^>]*>/gi) ?? [])];
  for (const tag of tags) {
    const before = html.slice(0, html.indexOf(tag));
    const figure = before.slice(before.lastIndexOf('<figure'));
    const percent = !figure.includes('</figure>') && figure.match(/^<figure[^>]*max-width:\s*(\d+)%/)?.[1];
    const fraction = percent ? Number(percent) / 100 : 1;
    const src = tag.match(/\ssrc="([^"]*)"/i)?.[1];
    const image = src && (await optimizeImage(src.replace(/&amp;/g, '&')));
    if (!image) continue;
    const attrs = `src="${image.src}" srcset="${image.srcset}" sizes="${sizes(fraction)}" width="${image.width}" height="${image.height}" style="aspect-ratio: ${image.aspectRatio}"`;
    const clean = tag.replace(/\s(?:width|height|srcset|sizes)="[^"]*"/gi, '');
    html = html.replaceAll(tag, clean.replace(/\ssrc="[^"]*"/i, ` ${attrs}`));
  }
  return html;
}

/** `sizes` for event host logos: 37px high, at most 100px wide (.event-logo) */
export const eventLogoSizes = (width: number, height: number) => `${Math.min(100, Math.ceil((37 * width) / height))}px`;
