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
npm run lint     # Biome lint + architecture/content checks (scripts/lint-arch.mjs)
npm run format   # format code with Biome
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
| CSS | Tailwind classes in the markup; theme (colours, fonts, animations) and the few CSS files in `src/styles/`, all imported by `src/styles/tailwind.css` |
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

### Styling

Styling is done with [Tailwind](https://tailwindcss.com) classes on the elements themselves.
`src/styles/tailwind.css` holds the theme: colours (`bg-page`, `bg-surface`, `text-cyan`,
`border-line`, …), fonts (`font-display`, `font-body`), animations, and two site utilities:
`text-body` (paragraph text, smaller on phones) and `bg-pattern`.

- **Desktop first.** The design was made for desktop and adjusted for smaller screens, so the
  breakpoints are `max-lg:` (≤ 991px), `max-md:` (≤ 767px) and `max-sm:` (≤ 479px). A class
  without a prefix is the desktop style.
- **Components share the layout.** When two cards or sections should look alike, they use one
  component (`ContentCard`, `CaseCard`, `Section`, `Container`, `Carousel`, …) and differ by
  props, not by copied class lists.
- **Overridable components** take a `className` and merge it with `cn()` (`src/lib/cn.ts`), so a
  class passed in replaces the component's own class for the same property.
- **Scripts** find their elements by `data-` attributes (`data-reveal`, `data-carousel`,
  `data-popup`, …), never by class, so classes can change freely. Script state is a class the
  script adds (`is-open`, `is-in`) and is styled with a variant (`[&.is-open]:flex`,
  `nav-open:`, `popup-open:`).
- **Plain CSS** is left for what has no element to put classes on: `src/styles/base.css`
  (element defaults: headings, paragraphs, lists; Tailwind's own reset is not used) and
  `src/styles/richtext.css` (Markdown content, see `.richtext`).
- **Headings**: keep the outline in order (h1 → h2 → h3, no skipped levels) and change the look
  with classes. A section without a visible heading can get `<h2 className="sr-only">`. In
  Markdown, `<h2 class="h4">` gives an h2 the look of an h4.
- The page content is wrapped in `<main>` (`src/layouts/Page.astro`); it has `display: contents`,
  so it doesn't affect the layout.

## Tests

Playwright builds the production site, serves `_site` on port 8080 and runs these suites on it:

- **behaviour**: menu, carousels, lightbox, pop-ups, load more, animations, analytics loading,
  click-to-play YouTube videos.
- **a11y**: on every page (the `.astro` pages plus one per case, `tests/support/pages.mjs`): main
  landmark, heading order, link names, alt texts, image/video sizes, optimized and not oversized
  images.

- **visual** (local only): compares full-page screenshots at four widths with a build of
  `main`. Use it for changes that should not change how the site looks (refactors, cleanups):
  `npm run baseline` builds `main` into `.baseline/`, then `npm run test:visual`. A failing page
  writes the baseline, the current page and the difference to `test-results/`. Pages that are
  meant to change are listed in `INTENDED` in `tests/visual.spec.mjs`, with the reason; empty
  that list once the change is published.

External requests (analytics, YouTube, …) are blocked, so the tests run offline.

```sh
npm test                           # everything (builds the production site first)
npm run test:a11y                  # one suite
npm run baseline && npm run test:visual   # does the site still look the same as main?
PAGES_FILTER=netwerk npm test      # one page
SKIP_BUILD=1 npm test              # reuse the current _site
```

CI (`.github/workflows/test.yml`) runs both suites on every push and pull request; `main` requires
it to pass before a pull request can be merged.

`scripts/probe.mjs <url> [width]` opens a page the way the tests do, prints console errors and
failed requests and saves a full-page screenshot.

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

The rebuild was developed test-first against a scrape of the original Webflow site: content and
visual (screenshot) parity suites, behaviour tests that also ran against the original, and dev
helpers for comparing the two. They were removed once the rebuild was done; the last commit that
has them (and `scraped/`) is `1d050ad`.

## Working with Claude Code

The site owner edits the site through Claude Code. `CLAUDE.md` defines her workflow (change → preview →
save → publish), `START-HERE.md` explains it to her, and `.claude/` wires up the guardrails and
guidance:

- `.claude/hooks/session-start.mjs` prints the current change, unsaved edits and preview links at
  the start of each session, and enables `.githooks/` (`core.hooksPath`).
- `.claude/hooks/guard.mjs` blocks commits and pushes on `main`, force pushes, history rewrites,
  discarding work, and edits to `.github/` and `.claude/`.
- `.claude/hooks/post-edit.mjs` auto-formats touched files with Biome and runs fast lint +
  architecture checks (`scripts/lint-arch.mjs`) after every edit.
- `.githooks/pre-commit` enforces `npm run lint`, `npm run check`, and the 20 MB file-size limit.
- `.claude/rules/` loads path-scoped rules automatically when editing components, content, scripts,
  or styles, and `.claude/skills/` provides step-by-step playbooks for common content tasks.
- `.claude/agents/code-reviewer.md` is a fresh-context, read-only reviewer subagent run before
  publishing code changes.
- `.github/CODEOWNERS` leaves content-only changes self-publishable while flagging structural code,
  style, script, test, and config changes for developer review.

Developers can switch the guard off for a session with `FLOCK_GUARDRAILS=off claude`.
