---
name: add-event
description: Add an upcoming event to src/content/events/.
---

# Adding an event

1. Inspect an existing file in `src/content/events/` and the `events` schema in `src/content.config.ts` (`title`, `order`, `date`, `label`, `image`, `host`, `summary`, `link`, `platforms`).
2. Save any event photo in `src/assets/images/` (under 20 MB) and reference it as `/assets/images/<filename>`.
3. Pick `order` so upcoming events appear in the intended order on `/events`.
4. Create `src/content/events/<slug>.md`.
5. Preview on `http://localhost:4321/events`.
