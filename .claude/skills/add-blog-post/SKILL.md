---
name: add-blog-post
description: Add a new blog post entry to src/content/posts/ following flock.community conventions.
---

# Adding a blog post

1. Inspect an existing post in `src/content/posts/` to match the exact front-matter format and `src/content.config.ts` schema (`title`, `date`, `category`: `'persoonlijk'` | `'technisch'`, `image`, `imageAlt`, `summary`, `excerpt`, `url`, `platforms`, `authors`).
2. Confirm with the owner if any required field is missing (especially `category`, `url`, `date`, and author name).
3. If the owner provided an image:
   - Check it is under 20 MB.
   - Save it in `src/assets/images/` with a clean lowercase filename and reference it as `/assets/images/<filename>`.
4. Check `authors` IDs against filenames in `src/content/people/` (without `.md`). If the author does not exist yet, ask if they should be added to `src/content/people/` first.
5. Create `src/content/posts/<YYYY-MM-DD-slug>.md`.
6. Preview on `http://localhost:4321/blog` (and `/blog-technisch` or `/blog-persoonlijk` matching the category).
