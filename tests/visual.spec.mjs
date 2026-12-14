// Visual parity: full-page screenshots of the rebuilt site must match the original
// at every Webflow breakpoint within MAX_DIFF_RATIO of differing pixels.
import { test, expect } from '@playwright/test';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { writeFile } from 'node:fs/promises';
import { BASELINE, CANDIDATE, SELECTED_PAGES, VIEWPORTS } from './support/pages.mjs';
import { MASK_SELECTORS, preparePage } from './support/snapshot.mjs';
import { cached, slug } from './support/cache.mjs';

const MAX_DIFF_RATIO = Number(process.env.MAX_DIFF_RATIO ?? 0.005);

/**
 * Boxes (page coordinates) of the visible photos: raster <img>s. The rebuild serves them
 * re-encoded as WebP in other sizes (src/lib/images.ts), so their pixels differ slightly
 * everywhere; the comparison skips pixels that are inside a photo on both sites.
 */
const photoBoxes = (page) => page.evaluate(() => [...document.images]
  .filter((i) => !/\.svg$/i.test(new URL(i.currentSrc || i.src, location.href).pathname))
  .map((i) => i.getBoundingClientRect())
  .filter((r) => r.width > 0 && r.height > 0)
  .map((r) => [r.left + scrollX, r.top + scrollY, r.width, r.height].map(Math.round)));

async function screenshot(browser, url, viewport) {
  const page = await browser.newPage();
  await preparePage(page, url, viewport);
  // Videos are blocked offline. Size them as the loaded hero video (1920×1080) on both sites,
  // so the page looks like it does with the video playing (the rebuild sets this size upfront).
  await page.evaluate(() => document.querySelectorAll('video').forEach((v) => { v.width = 1920; v.height = 1080; }));
  // Resized photos have rounded dimensions, on both sites (Webflow's variants, our WebPs), so
  // photo heights differ by fractions of a pixel, which add up down the page. On both sites,
  // photos whose height follows from their aspect ratio get height = round(width × ratio of
  // the original image), so the rest of the page lines up.
  await page.evaluate(async () => {
    const photos = [...document.images].filter((i) => i.getBoundingClientRect().height > 0
      && !/\.svg$/i.test(new URL(i.currentSrc || i.src, location.href).pathname));
    const originalRatio = async (img) => {
      const css = getComputedStyle(img).aspectRatio.match(/^([\d.]+) \/ ([\d.]+)$/); // rebuild: original's ratio
      if (css) return Number(css[2]) / Number(css[1]);
      const original = new Image(); // original site: src is the full-size image
      original.src = img.src;
      await original.decode().catch(() => {});
      return original.naturalWidth ? original.naturalHeight / original.naturalWidth : null;
    };
    const ratios = await Promise.all(photos.map(originalRatio));
    const boxes = photos.map((i) => i.getBoundingClientRect());
    photos.forEach((img, n) => {
      const exact = ratios[n] && boxes[n].width * ratios[n];
      if (!exact || Math.abs(boxes[n].height - exact) > 1.5) return; // height set by CSS
      img.style.setProperty('width', `${boxes[n].width}px`, 'important');
      img.style.setProperty('height', `${Math.round(exact)}px`, 'important');
    });
  });
  // freeze continuously moving elements at their start position (both sites), then mask them
  await page.addStyleTag({ content: `${MASK_SELECTORS.join(', ')} { transform: none !important; animation: none !important; }` });
  const photos = await photoBoxes(page);
  const png = await page.screenshot({
    fullPage: true,
    animations: 'disabled',
    caret: 'hide',
    mask: MASK_SELECTORS.map((s) => page.locator(s)),
    maskColor: '#ff00ff',
  });
  await page.close();
  return JSON.stringify({ png: png.toString('base64'), photos });
}

/** 1 for each pixel inside one of the boxes */
function boxMask(boxes, w, h) {
  const mask = new Uint8Array(w * h);
  for (const [x, y, bw, bh] of boxes) {
    for (let row = Math.max(0, y); row < Math.min(h, y + bh); row++) {
      mask.fill(1, row * w + Math.max(0, x), row * w + Math.min(w, x + bw));
    }
  }
  return mask;
}

/** Copy img onto a canvas of size w×h, padding with opaque magenta (counts as diff). */
function pad(img, w, h) {
  if (img.width === w && img.height === h) return img;
  const out = new PNG({ width: w, height: h });
  for (let i = 0; i < out.data.length; i += 4) out.data.set([255, 0, 255, 255], i);
  PNG.bitblt(img, out, 0, 0, Math.min(img.width, w), Math.min(img.height, h), 0, 0);
  return out;
}

for (const path of SELECTED_PAGES) {
  for (const [name, viewport] of Object.entries(VIEWPORTS)) {
    test(`visual ${path} @ ${name}`, async ({ browser }, testInfo) => {
      const expected = JSON.parse(await cached(`visual/${slug(path)}-${name}.json`, () => screenshot(browser, BASELINE + path, viewport)));
      const actual = JSON.parse(await screenshot(browser, CANDIDATE + path, viewport));
      const expectedPng = Buffer.from(expected.png, 'base64');
      const actualPng = Buffer.from(actual.png, 'base64');

      const a = PNG.sync.read(expectedPng);
      const b = PNG.sync.read(actualPng);
      const w = Math.max(a.width, b.width);
      const h = Math.max(a.height, b.height);
      const diff = new PNG({ width: w, height: h });
      pixelmatch(pad(a, w, h).data, pad(b, w, h).data, diff.data, w, h, { threshold: 0.1, diffColor: [255, 0, 0], aaColor: [255, 255, 0] });
      // count the differing pixels (red), except those inside a photo on both sites
      const inExpectedPhoto = boxMask(expected.photos, w, h);
      const inActualPhoto = boxMask(actual.photos, w, h);
      let changed = 0;
      for (let i = 0; i < w * h; i++) {
        const d = i * 4;
        if (diff.data[d] === 255 && diff.data[d + 1] === 0 && diff.data[d + 2] === 0 && !(inExpectedPhoto[i] && inActualPhoto[i])) changed++;
      }
      const ratio = changed / (w * h);

      if (ratio > MAX_DIFF_RATIO) {
        // side by side: expected | actual | diff  (also written to test-results/<test>/compare.png)
        const compare = new PNG({ width: w * 3, height: h });
        PNG.bitblt(pad(a, w, h), compare, 0, 0, w, h, 0, 0);
        PNG.bitblt(pad(b, w, h), compare, 0, 0, w, h, w, 0);
        PNG.bitblt(diff, compare, 0, 0, w, h, w * 2, 0);
        const comparePng = PNG.sync.write(compare);
        await writeFile(testInfo.outputPath('compare.png'), comparePng);
        await writeFile(testInfo.outputPath('expected.png'), expectedPng);
        await writeFile(testInfo.outputPath('actual.png'), actualPng);
        await testInfo.attach('compare (expected | actual | diff)', { body: comparePng, contentType: 'image/png' });
      }
      // resized photos have rounded dimensions: their aspect ratio (and so the page height)
      // can be a pixel off
      expect.soft(Math.abs(b.height - a.height), `page height ${b.height} vs ${a.height}`).toBeLessThanOrEqual(2);
      expect(ratio, `${(ratio * 100).toFixed(2)}% pixels differ`).toBeLessThanOrEqual(MAX_DIFF_RATIO);
    });
  }
}
