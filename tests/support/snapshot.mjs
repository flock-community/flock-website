import { routeOffline } from './routes.mjs';

/**
 * Elements that move continuously or are external embeds (incl. click-to-play YouTube
 * thumbnails): masked in screenshots.
 * Hero videos are masked by their container, which crops them (the <video> itself is larger).
 */
export const MASK_SELECTORS = ['.marque', '.marque-mobile', '.header-hero-bg-video:has(video)', 'iframe', '[data-youtube]'];

/**
 * Load a page offline, trigger all scroll-into-view interactions and lazy images,
 * wait for animations to settle and return to the top.
 * @param {import('@playwright/test').Page} page
 */
export async function preparePage(page, url, viewport) {
  await routeOffline(page);
  if (viewport) await page.setViewportSize(viewport);
  await page.mouse.move(0, 0);
  const response = await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y);
      await sleep(80);
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await sleep(300);
    const pending = [...document.images].filter((img) => !img.complete);
    pending.forEach((img) => { img.loading = 'eager'; });
    await Promise.race([
      Promise.all(pending.map((img) => new Promise((r) => { img.addEventListener('load', r); img.addEventListener('error', r); }))),
      sleep(10000),
    ]);
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(2000); // let page-load / scroll interactions finish
  return response;
}

/**
 * Extract a normalized, origin-independent description of the page content.
 * Asset URLs are reduced to their file name, site links to their path.
 * @param {import('@playwright/test').Page} page
 */
export async function contentSnapshot(page) {
  return page.evaluate(() => {
    // Not visible content: carousel clones (Swiper loop mode), Webflow CMS elements that are
    // permanently hidden (false conditional visibility / empty bound field) and text for
    // screen readers only (.sr-only, e.g. headings that complete the outline).
    const CLONES = '.swiper-slide-duplicate, .slick-cloned, [data-clone], .w-condition-invisible, .w-dyn-bind-empty, .sr-only';
    const visible = (sel) => [...document.querySelectorAll(sel)].filter((el) => !el.closest(CLONES));
    const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
    // text of an element without embedded <script> data (e.g. Webflow lightbox JSON)
    const textOf = (el) => {
      const copy = el.cloneNode(true);
      copy.querySelectorAll('script').forEach((s) => s.remove());
      return copy.textContent;
    };
    const SITE_HOSTS = new Set([location.host, 'www.flock.community', 'flock.community']);
    // Raster images are compared by name only: the rebuild serves them as WebP from /_astro/
    // ("name.<hash>_<hash>.webp", src/lib/images.ts), the original as "name.png" / ".jpg".
    // Webflow's id prefixes ("60e5…_") are left out (identical files under different ids
    // are emitted once, with one of the names) and commas and asterisks compare as "_" (Vite's file names).
    const asset = (u) => {
      if (!u) return '';
      try {
        const name = decodeURIComponent(new URL(u, location.href).pathname.split('/').pop());
        return name.replace(/\.[\w-]{8}_[\w-]+\.webp$/, '').replace(/\.(png|jpe?g|webp)$/i, '')
          .replace(/^([0-9a-f]{24}_)+/, '').replace(/[,*]/g, '_');
      } catch { return u; }
    };
    const link = (h) => {
      if (!h) return '';
      try {
        const url = new URL(h, location.href);
        if (!SITE_HOSTS.has(url.host) || !/^https?:$/.test(url.protocol)) return url.href;
        return (url.pathname.replace(/\/+$/, '') || '/') + url.search + url.hash;
      } catch { return h; }
    };
    const youtubeId = (src) => {
      const s = decodeURIComponent(src || '');
      const m = s.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/) || s.match(/[?&]v=([\w-]{11})/) || s.match(/youtu\.be\/([\w-]{11})/);
      return m ? `youtube:${m[1]}` : asset(src);
    };
    const IGNORED_META = new Set(['generator']);
    const ASSET_META = new Set(['og:image', 'twitter:image']);
    const meta = {};
    for (const m of document.querySelectorAll('meta[name], meta[property]')) {
      const key = m.getAttribute('name') || m.getAttribute('property');
      if (IGNORED_META.has(key)) continue;
      meta[key] = ASSET_META.has(key) ? asset(m.content) : m.content;
    }
    return {
      title: document.title,
      meta,
      icons: [...document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]')].map((l) => `${l.rel}: ${asset(l.href)}`),
      headings: visible('h1, h2, h3, h4, h5, h6').map((h) => `${h.tagName}: ${norm(h.textContent)}`),
      text: (() => {
        const clones = [...document.querySelectorAll(CLONES)];
        clones.forEach((c) => { c.dataset.prevDisplay = c.style.display; c.style.display = 'none'; });
        const lines = document.body.innerText.split('\n').map(norm).filter(Boolean);
        clones.forEach((c) => { c.style.display = c.dataset.prevDisplay; delete c.dataset.prevDisplay; });
        return lines;
      })(),
      links: visible('a[href]').map((a) => `${link(a.getAttribute('href'))} | ${norm(textOf(a))}${a.target ? ` [${a.target}]` : ''}`),
      images: visible('img').filter((i) => !i.closest('[data-youtube]')).map((i) => `${asset(i.getAttribute('src'))} | ${i.alt}`),
      // click-to-play YouTube buttons count as the embedded video
      embeds: visible('iframe, video source, [data-youtube]').map((e) => (e.dataset.youtube ? `youtube:${e.dataset.youtube}` : youtubeId(e.getAttribute('src')))),
    };
  });
}
