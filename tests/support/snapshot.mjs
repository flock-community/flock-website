import { routeOffline } from './routes.mjs';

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
