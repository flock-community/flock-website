// Network routing for tests: the site is served locally, external requests (analytics,
// feedback widget, video embeds, ...) are blocked, so tests run offline and deterministically.

/** @param {import('@playwright/test').Page} page */
export async function routeOffline(page) {
  // The team cards are shuffled with Math.random; a constant gives a fixed order.
  await page.addInitScript(() => {
    Math.random = () => 0.5;
  });
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.protocol === 'data:') {
      return route.continue();
    }
    return route.abort();
  });
}
