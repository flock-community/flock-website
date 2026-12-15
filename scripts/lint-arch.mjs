#!/usr/bin/env node
// Fast architectural & content-integrity checks for flock.community.
// Usage:
//   node scripts/lint-arch.mjs                # check whole repo
//   node scripts/lint-arch.mjs <file> ...     # check specific files (fast PostToolUse mode)
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const errors = [];

const fail = (file, msg) => errors.push(`${path.relative(ROOT, file)}: ${msg}`);

function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

const REACT_HOOK_RE =
  /\buse(State|Effect|LayoutEffect|Ref|Reducer|Callback|Memo|Context|Transition|DeferredValue|ImperativeHandle)\s*\(/;
const REACT_EVENT_RE =
  /\bon(Click|Change|Input|Submit|KeyDown|KeyUp|MouseEnter|MouseLeave|Focus|Blur|Scroll|TouchStart|TouchEnd)\s*=/;
const RAW_RASTER_IMG_RE = /<img\b[^>]*\bsrc=["']\/assets\/images\/[^"']+\.(?:png|jpe?g|webp|PNG|JPE?G|WEBP)["']/;
const CLASSNAME_ATTR_RE = /\bclassName\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/g;
const TW_IMPORTANT_TOKEN_RE = /(?:^|\s)(?:![a-z-]|(?:[a-z0-9-]+:)*[a-z0-9-[\]()./]+!(?=\s|$))/;

function checkTsx(file) {
  const rel = path.relative(ROOT, file);
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');

  lines.forEach((line, idx) => {
    const ln = idx + 1;
    if (REACT_HOOK_RE.test(line)) {
      fail(
        file,
        `line ${ln}: React hooks do not run in the browser (static HTML build). Move interactivity to src/scripts/modules/ with data-* attributes.`,
      );
    }
    if (REACT_EVENT_RE.test(line)) {
      fail(
        file,
        `line ${ln}: React event handlers do not run in the browser (static HTML build). Use vanilla JS in src/scripts/modules/ with data-* attributes.`,
      );
    }
    if (rel !== 'src/components/Img.tsx' && RAW_RASTER_IMG_RE.test(line)) {
      fail(
        file,
        `line ${ln}: Use <Img> with a sizes attribute instead of raw <img> for local raster images so Astro optimizes them.`,
      );
    }
    for (const match of line.matchAll(CLASSNAME_ATTR_RE)) {
      const classes = match[1] ?? match[2] ?? match[3] ?? '';
      if (TW_IMPORTANT_TOKEN_RE.test(classes)) {
        fail(
          file,
          `line ${ln}: Avoid Tailwind !important modifiers; restructure the component or merge classes with cn() instead.`,
        );
      }
    }
  });
}

function checkCss(file) {
  const rel = path.relative(ROOT, file);
  if (rel === 'src/styles/base.css') return;
  const text = readFileSync(file, 'utf8');
  text.split('\n').forEach((line, idx) => {
    if (/!important\b/i.test(line)) {
      fail(file, `line ${idx + 1}: Avoid !important in CSS; restructure the component or use Tailwind classes.`);
    }
  });
}

function parseFrontMatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  let currentListKey = null;
  for (const rawLine of match[1].split(/\r?\n/)) {
    const listItem = rawLine.match(/^\s+-\s+(.+)$/);
    if (listItem && currentListKey) {
      data[currentListKey].push(listItem[1].trim().replace(/^['"]|['"]$/g, ''));
      continue;
    }
    currentListKey = null;
    const kv = rawLine.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, rawVal] = kv;
    const val = rawVal.trim();
    if (val === '') {
      data[key] = [];
      currentListKey = key;
    } else if (val.startsWith('[') && val.endsWith(']')) {
      data[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    } else {
      data[key] = val.replace(/^['"]|['"]$/g, '');
    }
  }
  return data;
}

function imageExists(sitePath) {
  if (!sitePath.startsWith('/assets/images/')) return true;
  const name = decodeURIComponent(sitePath.slice('/assets/images/'.length));
  return (
    existsSync(path.join(ROOT, 'src/assets/images', name)) || existsSync(path.join(ROOT, 'public/assets/images', name))
  );
}

const IMAGE_FIELDS = [
  'image',
  'thumbnail',
  'background',
  'logo',
  'caseImage',
  'photo',
  'popupPhoto',
  'talkImage',
  'ogImage',
];

function collectionIds(collection) {
  const dir = path.join(ROOT, 'src/content', collection);
  if (!existsSync(dir)) return new Set();
  return new Set(
    readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => f.slice(0, -3)),
  );
}

let cachedCases;
let cachedPeople;

function checkContent(file) {
  const rel = path.relative(ROOT, file);
  const fm = parseFrontMatter(readFileSync(file, 'utf8'));

  for (const field of IMAGE_FIELDS) {
    const val = fm[field];
    if (typeof val === 'string' && val.startsWith('/assets/images/') && !imageExists(val)) {
      fail(
        file,
        `front matter "${field}: ${val}" points to a missing image (expected in src/assets/images/ or public/assets/images/).`,
      );
    }
  }

  if (typeof fm.video === 'string' && fm.video.startsWith('/')) {
    const videoFile = path.join(ROOT, 'public', decodeURIComponent(fm.video));
    if (!existsSync(videoFile)) {
      fail(file, `front matter "video: ${fm.video}" points to a missing file in public/.`);
    }
  }

  if (rel.startsWith('src/content/client-cases/') && typeof fm.case === 'string') {
    cachedCases ??= collectionIds('cases');
    if (!cachedCases.has(fm.case)) {
      fail(file, `front matter "case: ${fm.case}" does not match any file in src/content/cases/.`);
    }
  }

  if (rel.startsWith('src/content/posts/') && Array.isArray(fm.authors)) {
    cachedPeople ??= collectionIds('people');
    for (const author of fm.authors) {
      if (!cachedPeople.has(author)) {
        fail(file, `front matter author "${author}" does not match any file in src/content/people/.`);
      }
    }
  }
}

function checkSize(file) {
  if (!existsSync(file)) return;
  const st = statSync(file);
  if (st.isFile() && st.size > MAX_FILE_BYTES) {
    const mb = (st.size / (1024 * 1024)).toFixed(1);
    fail(file, `file is ${mb} MB (limit is 20 MB). Ask the owner to compress it or host videos on YouTube.`);
  }
}

function checkFile(file) {
  if (!existsSync(file) || !statSync(file).isFile()) return;
  checkSize(file);
  const rel = path.relative(ROOT, file);
  if ((rel.startsWith('src/components/') || rel.startsWith('src/views/')) && rel.endsWith('.tsx')) {
    checkTsx(file);
  } else if (rel.startsWith('src/styles/') && rel.endsWith('.css')) {
    checkCss(file);
  } else if (rel.startsWith('src/content/') && rel.endsWith('.md')) {
    checkContent(file);
  }
}

const args = process.argv.slice(2);
const targets = args.length
  ? args.map((a) => path.resolve(ROOT, a))
  : [...walk(path.join(ROOT, 'src')), ...walk(path.join(ROOT, 'public'))];

for (const file of targets) checkFile(file);

if (errors.length) {
  process.stderr.write(`Architecture/content checks failed (${errors.length}):\n`);
  for (const err of errors) process.stderr.write(`  - ${err}\n`);
  process.exit(1);
}
