import { routeOffline } from './routes.mjs';

/**
 * Open a page offline at the given viewport without waiting for scroll animations.
 * @param {import('@playwright/test').Page} page
 */
export async function openPage(page, url, viewport) {
  await routeOffline(page);
  if (viewport) await page.setViewportSize(viewport);
  return page.goto(url, { waitUntil: 'load' });
}

/**
 * Force all lazy images on the current page to load and wait for them to finish.
 * @param {import('@playwright/test').Page} page
 */
export async function loadAllImages(page) {
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const pending = [...document.images].filter((img) => !img.complete);
    pending.forEach((img) => {
      img.loading = 'eager';
    });
    await Promise.race([
      Promise.all(
        pending.map(
          (img) =>
            new Promise((r) => {
              img.addEventListener('load', r, { once: true });
              img.addEventListener('error', r, { once: true });
            }),
        ),
      ),
      sleep(5000),
    ]);
  });
}

/**
 * Load a page offline, trigger all scroll-into-view interactions and lazy images,
 * wait for animations to settle and return to the top. Used by visual regression tests.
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
    pending.forEach((img) => {
      img.loading = 'eager';
    });
    await Promise.race([
      Promise.all(
        pending.map(
          (img) =>
            new Promise((r) => {
              img.addEventListener('load', r);
              img.addEventListener('error', r);
            }),
        ),
      ),
      sleep(10000),
    ]);
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(2000); // let page-load / scroll interactions finish
  return response;
}
