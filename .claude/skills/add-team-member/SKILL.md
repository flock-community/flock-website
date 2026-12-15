---
name: add-team-member
description: Add or update a team member or blog author in src/content/people/.
---

# Adding a team member

1. Inspect an existing file in `src/content/people/` and the `people` schema in `src/content.config.ts` (`name`, `order`, `photo`, `team`).
2. Save the portrait photo in `src/assets/images/` (under 20 MB) and reference it as `/assets/images/<filename>`.
3. Pick the next `order` number (or the position the owner asked for) and set `team: true` if they should appear in the team faces section.
4. Create `src/content/people/<firstname-lastname>.md`.
5. Preview on `http://localhost:4321/over-ons` and `http://localhost:4321/werken-bij`.
