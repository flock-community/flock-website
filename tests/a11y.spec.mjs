// Accessibility and loading checks on every page (the Lighthouse issues fixed after the
// rewrite).
import { test, expect } from '@playwright/test';
import { CANDIDATE, SELECTED_PAGES, VIEWPORTS } from './support/pages.mjs';
import { loadAllImages, openPage } from './support/snapshot.mjs';

async function inspectImagesAndOverflow(page) {
  await loadAllImages(page);
  return page.evaluate(() => ({
    images: [...document.images]
      .filter((i) => new URL(i.currentSrc || i.src).origin === location.origin)
      .map((i) => ({
        src: decodeURI(new URL(i.currentSrc || i.src).pathname),
        natural: i.naturalWidth,
        shown: i.getBoundingClientRect().width,
        smallest: Math.min(
          ...(i.srcset ? i.srcset.split(',').map((c) => parseInt(c.trim().split(/\s+/)[1], 10)) : [i.naturalWidth]),
        ),
      })),
    overflow: document.documentElement.scrollWidth - window.innerWidth,
  }));
}

function assertImagesAndOverflow({ images, overflow }) {
  // local raster images are served as WebP from /_astro/ (SVGs as they are)
  expect(images.filter((i) => !/\.svg$|^\/_astro\/.+\.webp$/.test(i.src)).map((i) => i.src)).toEqual([]);
  // the chosen file is at most twice as wide as shown (unless it is the smallest available)
  expect(
    images
      .filter((i) => i.shown > 0 && !i.src.endsWith('.svg') && i.natural > i.shown * 2 && i.natural > i.smallest)
      .map((i) => `${i.src}: ${i.natural}px shown at ${Math.round(i.shown)}px`),
  ).toEqual([]);
  // no horizontal overflow (catches broken responsive layouts)
  expect(overflow).toBeLessThanOrEqual(0);
}

for (const path of [...SELECTED_PAGES, '/does-not-exist']) {
  test.describe(`a11y ${path}`, () => {
    let report;
    let desktopLayout;
    let pageErrors;
    let failedRequests;

    test.beforeAll(async ({ browser }) => {
      const page = await browser.newPage({ viewport: VIEWPORTS.desktop });
      pageErrors = [];
      failedRequests = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() !== 'error') return;
        const text = msg.text();
        // routeOffline() aborts external requests (e.g. YouTube thumbnails), and /does-not-exist returns 404 by design.
        if (text.includes('net::ERR_FAILED')) return;
        if (path === '/does-not-exist' && text.includes('status of 404')) return;
        pageErrors.push(text);
      });
      page.on('response', (res) => {
        const url = new URL(res.url());
        if (url.origin === new URL(CANDIDATE).origin && res.status() >= 400 && url.pathname !== '/does-not-exist') {
          failedRequests.push(`${res.status()} ${url.pathname}`);
        }
      });
      await openPage(page, CANDIDATE + path);
      report = await page.evaluate(() => {
        const describe = (el) => el.outerHTML.slice(0, 160);
        const name = (el) =>
          (
            el.getAttribute('aria-label') ||
            el.textContent ||
            [...el.querySelectorAll('img[alt]')].map((i) => i.alt).join(' ')
          )
            .replace(/\s+/g, ' ')
            .trim();
        const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')]
          .filter((h) => !h.closest('template'))
          .map((h) => ({ level: Number(h.tagName[1]), html: describe(h) }));
        return {
          mains: document.querySelectorAll('main').length,
          headingSkips: headings.filter((h, i) => h.level > (i ? headings[i - 1].level : 0) + 1).map((h) => h.html),
          unnamedLinks: [...document.querySelectorAll('a[href], [role="button"]')]
            .filter((a) => !name(a))
            .map(describe),
          // a link's or button's accessible name must contain its visible text
          // (voice control users say what they see)
          labelMismatches: [
            ...document.querySelectorAll('a[aria-label], button[aria-label], [role="button"][aria-label]'),
          ]
            .filter((el) => {
              const text = el.textContent.replace(/\s+/g, ' ').trim().toLowerCase();
              return text && !el.getAttribute('aria-label').toLowerCase().includes(text);
            })
            .map(describe),
          imagesWithoutAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).map(describe),
          // local images reserve their space while loading
          unsizedImages: [...document.images]
            .filter((i) => new URL(i.src).origin === location.origin)
            .filter((i) => !i.getAttribute('width') || !i.getAttribute('height'))
            .map(describe),
          // the hero video is as large as it renders, before it loads
          unsizedVideos: [...document.querySelectorAll('video')]
            .filter((v) => !v.getAttribute('width') || !v.getAttribute('height'))
            .map(describe),
        };
      });
      desktopLayout = await inspectImagesAndOverflow(page);
      await page.close();
    });

    test('has one main landmark', () => expect(report.mains).toBe(1));
    test('heading levels do not skip', () => expect(report.headingSkips).toEqual([]));
    test('links and buttons have a name', () => expect(report.unnamedLinks).toEqual([]));
    test('aria-labels contain the visible text', () => expect(report.labelMismatches).toEqual([]));
    test('images have an alt attribute', () => expect(report.imagesWithoutAlt).toEqual([]));
    test('images and videos have width and height', () => {
      expect(report.unsizedImages).toEqual([]);
      expect(report.unsizedVideos).toEqual([]);
    });
    test('no console errors or broken local assets', () => {
      expect(pageErrors).toEqual([]);
      expect(failedRequests).toEqual([]);
    });
    test('images and layout @ desktop are optimized and fit viewport', () => {
      assertImagesAndOverflow(desktopLayout);
    });
  });

  test(`images and layout ${path} @ mobile are optimized and fit viewport`, async ({ page }) => {
    await openPage(page, CANDIDATE + path, VIEWPORTS.mobile);
    assertImagesAndOverflow(await inspectImagesAndOverflow(page));
  });
}
