---
name: add-case-study
description: Add a new client case study to src/content/cases/ (and optionally feature it on /netwerk).
---

# Adding a case study

1. Inspect an existing file in `src/content/cases/` and the `cases` schema in `src/content.config.ts` (`title`, `order`, `intro`, `summary`, `color`, `thumbnail`, `background`, `technologies`, `video`, `metaTitle`, `metaDescription`, `ogImage`).
2. Check existing `order` values in `src/content/cases/` so the new case appears in the right spot on `/cases`.
3. Save new raster images (thumbnail, background, in-article photos) in `src/assets/images/` (under 20 MB each) and reference them as `/assets/images/<filename>`.
4. Create `src/content/cases/<slug>.md` with the case story in the Markdown body. Keep heading levels inside the body starting at `##` (never `#`, since the page already has an `<h1>`).
5. If the owner also wants it featured on `/netwerk`, add a matching entry in `src/content/client-cases/` with `case: <slug>`.
6. Preview on `http://localhost:4321/cases/<slug>` and `http://localhost:4321/cases`.
