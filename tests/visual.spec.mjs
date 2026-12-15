// Visual regression: full-page screenshots of the site (_site) must match a baseline build
// (.baseline/_site, made by `npm run baseline`) at every breakpoint. Use it for refactors that
// should not change how the site looks. Local only: skipped without a baseline and on CI.
import { test, expect } from '@playwright/test';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { CANDIDATE, SELECTED_PAGES, VIEWPORTS } from './support/pages.mjs';
import { preparePage } from './support/snapshot.mjs';

export const BASELINE_DIR = '.baseline/_site';
const BASELINE = 'http://localhost:8081';
// a few pixels of anti-aliasing (e.g. rotated text) may differ
const MAX_DIFF_PIXELS = Number(process.env.MAX_DIFF_PIXELS ?? 50);
// external embeds and videos (blocked offline, so they never finish loading the same way)
const MASK = ['iframe', 'video', '[data-youtube]'];

// Pages that are meant to look different from the baseline in this change, with the reason.
// Empty this list when the change is published (the new baseline then includes them).
const HOME_CARDS =
  'the three cards at the bottom share one layout: same height, centred titles, buttons inside the card';
const CTA_GAP =
  'the button below "Abonneer op ons kanaal" / "Fly Higher with us?" sits 40px below the text instead of 400px';
const VACANCY =
  "the vacancy card is rebuilt as one centred card (its old layout relied on offsets cancelling each other); the yellow play icon is the video's play button; " +
  CTA_GAP;
const INTENDED = {
  '/events @ mobile': 'the checkmark row uses the compact phone style, as on /cases',
  ...Object.fromEntries(
    ['desktop', 'landscape', 'tablet'].map((v) => [
      `/over-ons @ ${v}`,
      'the three photo blocks share one layout (the last photo gets the same 20px top margin as the others)',
    ]),
  ),
  ...Object.fromEntries(
    Object.keys(VIEWPORTS).flatMap((v) => [
      [`/ @ ${v}`, HOME_CARDS],
      [`/werken-bij @ ${v}`, VACANCY],
      [`/flock-tv @ ${v}`, CTA_GAP],
    ]),
  ),
};
// Pages whose scaled photos anti-alias a few hundred pixels differently at the same size and
// position (one row at a photo's edge, or logos 0.01px apart): a higher limit, by the start of
// the test id.
const TOLERANCE = {
  '/blog @ mobile': 400,
  '/blog-technisch @ mobile': 400,
  '/cases/': 400,
  '/flock-hack-days @ mobile': 400,
  '/netwerk @ desktop': 2000,
};
const maxDiff = (id) => Object.entries(TOLERANCE).find(([start]) => id.startsWith(start))?.[1] ?? MAX_DIFF_PIXELS;

test.skip(!existsSync(BASELINE_DIR), 'no baseline: run `npm run baseline` first');

async function screenshot(browser, url, viewport) {
  const page = await browser.newPage();
  await preparePage(page, url, viewport);
  // masked videos hide their container's size, which crops the video: compare it separately
  const videoBoxes = await page.evaluate(() =>
    [...document.querySelectorAll('video')].map((v) => {
      const r = v.parentElement.getBoundingClientRect();
      return [r.left + scrollX, r.top + scrollY, r.width, r.height].map(Math.round).join(',');
    }),
  );
  const png = await page.screenshot({
    fullPage: true,
    animations: 'disabled',
    caret: 'hide',
    mask: MASK.map((s) => page.locator(s)),
    maskColor: '#ff00ff',
  });
  await page.close();
  return Object.assign(PNG.sync.read(png), { videoBoxes });
}

/** Copy img onto a canvas of size w×h, padding with opaque magenta (counts as diff). */
function pad(img, w, h) {
  if (img.width === w && img.height === h) return img;
  const out = new PNG({ width: w, height: h });
  for (let i = 0; i < out.data.length; i += 4) out.data.set([255, 0, 255, 255], i);
  PNG.bitblt(img, out, 0, 0, Math.min(img.width, w), Math.min(img.height, h), 0, 0);
  return out;
}

/** First and last row with a differing (red) pixel in pixelmatch's diff image. */
function diffRows(diff) {
  let first = -1,
    last = -1;
  for (let y = 0; y < diff.height; y++) {
    for (let x = 0; x < diff.width; x++) {
      const i = (y * diff.width + x) * 4;
      if (diff.data[i] === 255 && diff.data[i + 1] === 0 && diff.data[i + 2] === 0) {
        if (first < 0) first = y;
        last = y;
        break;
      }
    }
  }
  return [first, last];
}

for (const path of SELECTED_PAGES) {
  for (const [name, viewport] of Object.entries(VIEWPORTS)) {
    const id = `${path} @ ${name}`;
    test(`visual ${id}`, async ({ browser }, testInfo) => {
      test.skip(id in INTENDED, `intended change: ${INTENDED[id]}`);
      const [a, b] = await Promise.all([
        screenshot(browser, BASELINE + path, viewport),
        screenshot(browser, CANDIDATE + path, viewport),
      ]);
      const w = Math.max(a.width, b.width);
      const h = Math.max(a.height, b.height);
      const diff = new PNG({ width: w, height: h });
      const changed = pixelmatch(pad(a, w, h).data, pad(b, w, h).data, diff.data, w, h, {
        threshold: 0.1,
        includeAA: false,
      });
      const ratio = changed / (w * h);

      let where = '';
      if (changed > MAX_DIFF_PIXELS) {
        // the rows that differ, side by side: baseline | current | diff, in
        // test-results/<test>/compare.png
        const rows = diffRows(diff);
        const top = Math.max(0, rows[0] - 40);
        const height = Math.min(h, rows[1] + 40) - top;
        where = ` in rows ${rows[0]}–${rows[1]} of ${h}`;
        const compare = new PNG({ width: w * 3, height });
        [pad(a, w, h), pad(b, w, h), diff].forEach((img, i) => PNG.bitblt(img, compare, 0, top, w, height, w * i, 0));
        const comparePng = PNG.sync.write(compare);
        await writeFile(testInfo.outputPath('compare.png'), comparePng);
        await testInfo.attach('compare (baseline | current | diff)', { body: comparePng, contentType: 'image/png' });
      }
      expect.soft(b.height, 'page height').toBe(a.height);
      expect.soft(b.videoBoxes, 'video containers (x,y,w,h)').toEqual(a.videoBoxes);
      expect(changed, `${changed} pixels (${(ratio * 100).toFixed(3)}%) differ${where}`).toBeLessThanOrEqual(
        maxDiff(id),
      );
    });
  }
}
