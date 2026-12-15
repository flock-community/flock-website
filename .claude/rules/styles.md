---
paths:
  - "src/styles/**/*.css"
---

# Stylesheet Rules

- Prefer Tailwind classes directly on elements in `.tsx` components. Only put element defaults (`base.css`), Markdown body styling (`richtext.css`), and theme tokens/utilities (`tailwind.css`) in `src/styles/`.
- Never add `!important` overrides or deep selector chains to undo component styles — restructure the component instead.
- All site CSS is imported via `src/styles/tailwind.css`.
