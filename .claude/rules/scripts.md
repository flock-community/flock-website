---
paths:
  - "src/scripts/**/*.js"
---

# Client Script Rules

- Keep scripts vanilla JS modules registered from `src/scripts/main.js`.
- Select elements by `data-*` attributes (`data-reveal`, `data-carousel`, `data-popup`, etc.), never by styling classes, so Tailwind classes can change freely.
- Represent interactive state with `is-*` classes (`is-open`, `is-in`, `is-visible`) styled via Tailwind variants (`[&.is-open]:flex`, `nav-open:`, `popup-open:`).
