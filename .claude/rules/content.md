---
paths:
  - "src/content/**/*.md"
---

# Content Collection Rules

- **Follow the schema**: Every collection uses `z.strictObject` in `src/content.config.ts`. Copy an existing file in the same collection so all required fields and types match; unknown or misspelled fields fail the build.
- **IDs and references**: Entry IDs are the filename without `.md`. Cross-references (`case:`, `authors:`) must match existing filenames in their target collections (`src/content/cases/`, `src/content/people/`).
- **Images**: Put photos and logos (png/jpg/webp) in `src/assets/images/` and reference them as `/assets/images/<filename>`. Keep SVGs, og:images, and CSS backgrounds in `public/assets/images/`.
- **Large media**: Never commit files over 20 MB. Ask the owner to compress large assets or host videos on YouTube.
- **Sorting**: Posts and videos sort by `date` (`YYYY-MM-DD`); cases, people, events, editions, gallery, and organisations sort by `order`.
