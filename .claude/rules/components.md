---
paths:
  - "src/components/**/*.tsx"
  - "src/views/**/*.tsx"
---

# Component & View Rules

- **Static HTML only**: React components render to static HTML at build time; no React runtime ships to the browser. Never use React hooks (`useState`, `useEffect`, etc.) or event handlers (`onClick`, `onChange`, etc.). Put browser interactivity in `src/scripts/modules/` and bind via `data-*` attributes.
- **Desktop-first Tailwind**: Unprefixed classes are the desktop design. Use `max-lg:` (≤ 991px), `max-md:` (≤ 767px), and `max-sm:` (≤ 479px) for smaller screens.
- **Reuse shared components**: Use `<Img>` (with an accurate `sizes` attribute) for local raster photos/logos, `<Button>` for standard buttons, `<Icon>` for SVGs in `src/icons/`, `<YouTube>` for videos, and shared layout/card components (`Section`, `Container`, `ContentCard`, `CaseCard`, `Carousel`) instead of duplicating markup or class lists.
- **Overridable classes**: Accept `className` and merge with `cn()` from `src/lib/cn.ts`. Never use `!important` or Tailwind `!` modifiers to override styles; fix the component structure instead.
- **Accessibility**: Keep heading levels in order (`h1 → h2 → h3`, no skipped levels); use `<h2 className="sr-only">` when a section has no visible heading. Give link-only images meaningful `alt` text and decorative images `alt=""`.
