# flock.community

Source of [www.flock.community](https://www.flock.community): a static site built with
[Astro](https://astro.build/) and React components (TypeScript), Markdown content collections,
plain CSS and vanilla JS, hosted on GitHub Pages.

React is only used to render HTML at build time: no React code is shipped to the browser.
Interactivity (menu, carousels, pop-ups, …) is plain JS in `src/scripts`.

## Getting started

```sh
npm install
npm run dev      # dev server on http://localhost:4321
npm run build    # one-off build into _site (a preview build, see Deployment)
npm run build:production
npm run check    # type-check (.astro, .ts, .tsx)
```

## Where things live

| What | Where |
| --- | --- |
| Routes (meta tags, data loading) | `src/pages/*.astro`, `src/pages/cases/[id].astro` |
| Page markup | `src/views/*Page.tsx` (one React component per page) |
| Shared components (cards, nav, footer, …) | `src/components/*.tsx` |
| Layouts (`<head>`, nav, footer) | `src/layouts/Base.astro`, `src/layouts/Page.astro` |
| Content (cases, people, posts, videos, events, speakers, …) | `src/content/<collection>/*.md`, schemas in `src/content.config.ts` |
| Content queries (sorted lists, lookups by id) | `src/lib/content.ts` |
| Lookup tables | `src/data/*.json` (navigation, technologies, …), shared meta texts in `src/data/meta.ts` |
| CSS | `src/styles/*.css`, imported in order by `src/styles/site.css`; Astro bundles and minifies them into `/_astro/` |
| JS | `src/scripts/main.js` + `modules/` (nav, carousel, team shuffle, lightbox, pop-ups, load more, scroll reveal) |
| Images, fonts | photos and logos (png/jpg/webp) in `src/assets/images`; SVGs, favicons, og:images and CSS backgrounds in `public/assets/images`; fonts in `public/assets/fonts` |
| Hero videos | `public/assets/videos` (H.264 MP4, ~1.4–2.7 Mbit/s at 1920×1080); case pages choose theirs with `video:` |
| robots.txt, sitemap.xml, CNAME | `src/pages/robots.txt.ts`, `src/pages/[file].ts` |

### Content

- **Add a blog post, video, event, …**: copy an existing file in `src/content/<collection>/` and
  edit the front matter. The schema in `src/content.config.ts` lists the fields; the build fails
  on a missing or misspelled field. Lists are sorted by `date` (posts, videos) or `order`
  (events, cases, people, …).
- **Add a case**: add `src/content/cases/<id>.md`; it is published at `/cases/<id>`. The body is
  the case story in Markdown. Set `order` to position it on /cases.
- **Refer to an entry** (featured cases, authors, team lists): use its id, the file name without
  `.md`.
- **Images**: put photos and logos (png/jpg/webp) in `src/assets/images` and refer to them by
  their site path, `/assets/images/<file>`, in content and components alike. Astro's image
  pipeline (`src/lib/images.ts`) serves them as WebP in several widths (64–1920px) with a
  `srcset`; give every `<Img>` a `sizes` that says how wide it is shown, e.g.
  `sizes="(max-width: 991px) 80vw, 24vw"` or `sizes="152px"` (the a11y tests fail when a file
  is more than twice as wide as shown). Images in Markdown bodies are handled by
  `optimizeHtml()` in the page. Files that need a fixed public URL (SVGs, favicons, og:images,
  CSS backgrounds) stay in `public/assets/images`; convert large CSS backgrounds to WebP.
  Optimized images are cached in `.cache/astro` (also in CI).
- **Image sizes**: every local `<img>` has `width`/`height` attributes (from the pipeline, or for
  other images from the file, `src/integrations/image-dimensions.ts`), so its space is reserved
  while it loads; the CSS (`img { height: auto }`) keeps the rendered size the same.
- **Image alt text**: give images that are the only content of a link an `alt` (it is the link's
  name); decorative images get `alt=""`.

### Components

- Write components as React function components (`.tsx`) with `className`. They are rendered to
  static HTML; hooks and event handlers don't run in the browser.
- Use `<Img>` for content images, `<Button>` for the standard button link, `<Icon>` for the inline
  SVG icons in `src/icons`, `<YouTube>` for videos: it shows the thumbnail with a play button and
  loads YouTube's player only when clicked (`src/scripts/modules/youtube.js`).
- Google Analytics and Userback are set up in `src/layouts/Base.astro`; their scripts load on the
  visitor's first interaction (scroll, pointer, key, touch), not with the page.
- Markdown bodies are rendered by Astro (`entry.rendered.html`, smart quotes off in
  `astro.config.mjs`) and passed to components as an HTML string.
- React adds a `<link rel="preload">` for every image without `loading="lazy"`. The few eager
  images (the logo, the 404 image) are written as HTML strings to avoid that.

### CSS

The CSS follows the original site's class names and is written desktop-first. Each file can hold
`@media (max-width: 991px | 767px | 479px)` blocks; a PostCSS plugin (`postcss.config.mjs`) moves
all of them after the base rules (in that order), so the cascade works the same as the original
single stylesheet. Add a new file to the `@import` list in `src/styles/site.css`.

- **Headings**: keep the outline in order (h1 → h2 → h3, no skipped levels). When the design needs
  a different look than the level, use the look classes: `<h2 class="h4">`, `<div class="h1">`. A
  section without a visible heading can get `<h2 class="sr-only">`.
- The page content is wrapped in `<main>` (`src/layouts/Page.astro`); it has `display: contents`,
  so it doesn't affect the layout.

## Tests

The rebuild was developed test-first against a scrape of the original Webflow site (`scraped/`).
Playwright compares the built site (`_site`, port 8080) with the scrape (port 8081) for every page:

- **content**: headings, text, links, images and embeds must match
- **visual**: full-page screenshots at 1440/991/767/479px must differ by less than 0.5% of pixels.
  Photos are re-encoded (WebP, other sizes), so pixels inside a photo on both sites are not
  compared and photo heights are rounded the same way on both sites; videos, YouTube embeds and
  marquees are masked
- **behaviour**: menu, carousels, lightbox, pop-ups, load more, animations. Each test also runs
  against the original, so the test itself is checked.
- **a11y** (rebuild only): main landmark, heading order, link names, alt texts, image/video
  sizes, optimized and not oversized images. The intended differences from the original
  (accessibility fixes) are listed in `tests/support/a11y-fixes.mjs`.

```sh
npm test                           # everything (builds the production site first)
npm run test:visual                # one suite
PAGES_FILTER=netwerk npm test      # one page
SITE=candidate npm run test:behaviour
```

CI (`.github/workflows/test.yml`) runs the behaviour and a11y suites on every push and pull
request; `main` requires it to pass before a pull request can be merged. The content and visual
parity suites are local only: the site owner changes content on purpose, so they no longer match
the scrape. (The visual suite is also slow, and screenshots on CI runners vary too much.)

`tests/support/dead-content.mjs` lists markup in the original that is never visible (dead
Webflow leftovers). It is removed from the scrape before comparing.

Once the site has diverged on purpose (new content), the parity tests no longer apply as-is. Re-run
`npm run scrape` to compare against the live site, or retire the content and visual suites.

## Deployment

### Branch previews (current)

Every push to any branch builds the site and publishes it to

    https://<owner>.github.io/<repo>/preview/<branch>/

(`.github/workflows/preview.yml`). The build is committed into `preview/<branch>/` on the
`gh-pages` branch; deleting a branch removes its preview. `https://<owner>.github.io/<repo>/`
lists the published previews.

Previews are public but kept out of search engines: every page has
`<meta name="robots" content="noindex, nofollow">`. (A `robots.txt` in a sub folder has no effect;
crawlers only read it at the root of a host.)

One-time setup: **Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**. The branch
is created by the first workflow run.

### Builds

| | `npm run build` (default) | `npm run build:production` |
| --- | --- | --- |
| robots | `noindex` on every page, `robots.txt` disallows all | indexable, `robots.txt` points to the sitemap |
| `sitemap.xml`, `CNAME` | not written | written |

`PATH_PREFIX=/some/folder/` builds the site for a sub folder. After the build, root-relative URLs in
the HTML and CSS get the prefix (`src/integrations/path-prefix.ts`). Pages, components and CSS
just write root-relative URLs (`/contact`, `/assets/…`).

### Production (later)

When production moves here: build `main` with `SITE_ENV=production` (no prefix) into the root of
`gh-pages`, leaving `preview/` alone. Add `Disallow: /preview/` to the production `robots.txt`, set
the custom domain in Settings → Pages, and point DNS at GitHub Pages. Pages are written as
`name.html`, which GitHub Pages serves on the clean URLs (`/contact`).

## History

The site was first rebuilt with Eleventy and Nunjucks (up to commit `72c27ba`, formerly branch
`eleventy-rewrite`). That commit also holds the one-off scripts (`scripts/migrate/`) that turned the
scraped Webflow HTML into the content collections.

## Working with Claude Code

The site owner edits the site through Claude Code. `CLAUDE.md` defines her workflow (change → preview →
save → publish), `START-HERE.md` explains it to her, and `.claude/settings.json` wires up two hooks:

- `.claude/hooks/session-start.mjs` prints the current change, unsaved edits and preview links at
  the start of each session.
- `.claude/hooks/guard.mjs` blocks commits and pushes on `main`, force pushes, history rewrites,
  discarding work, and edits to `.github/` and `.claude/`.

Developers can switch the guard off for a session with `FLOCK_GUARDRAILS=off claude`.

### Annotating the local preview

[astro-agent-annotate](https://github.com/robertvanhoesel/astro-agent-annotate) adds a tag icon to
the Astro dev toolbar (`devToolbar` is enabled in `astro.config.mjs` for this). On
`npm run dev`, hold Alt/Option and click any element, type a note, and repeat across pages. Then
use **Copy N annotations** in the toolbar panel and paste the markdown into Claude. Notes are
kept in `localStorage` until copied. Owner-facing steps are in `START-HERE.md`.

Things to know:

- **Dev only.** The integration and the toolbar don't exist in `npm run build`, so `_site` and the
  tests are unaffected.
- **Source paths point to the layout.** Our markup is rendered by React components, and Astro only
  tags elements written in `.astro` files. So each note's path is `src/layouts/Page.astro:…`.
  Find the element from the page URL and the HTML snippet in each note instead (`CLAUDE.md` tells
  Claude this).
- **Peer dependency override.** Version 0.0.2 declares `astro: ^4 || ^5`. It works on Astro 7, so
  `package.json` has an `overrides` entry that lets it use our Astro version. Drop the override
  once upstream widens its peer range
  ([issue #8](https://github.com/robertvanhoesel/astro-agent-annotate/issues/8) asks for Astro 6).
