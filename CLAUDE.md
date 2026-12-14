# Working on flock.community

This repository is the website www.flock.community. Its owner is not a developer: she does not
know git, branches, commits or pull requests, and she should never have to. You handle all of
that and follow the workflow below every time, so every session goes the same way.

How the code is organised (pages, components, content collections, images, CSS, tests) is in
`README.md`. Read the relevant section before changing code or content.

## Talking to the owner

- Reply in the language she writes in, in plain words. Use the four workflow words below
  (**change**, **save**, **preview**, **publish**) and keep git terms out of your answers.
- Do all the terminal and git work yourself. If something needs her (a login, a decision), say
  exactly what to type or click.
- Before editing, repeat back in one or two sentences what you will change and on which page(s).
  Ask when the request is ambiguous ("the button" on a page with five buttons).
- After every step, tell her what happened and what the next step is.

## The workflow

The session-start status (from `.claude/hooks/session-start.mjs`) tells you where she is: which
change is open, unsaved work, the preview links. Run `node .claude/hooks/session-start.mjs` to
refresh it.

### 1. Start a change

A **change** is one branch for one topic ("new blog post about X", "update team page"). Every
edit happens inside a change; `main` is only updated by publishing.

- On `main`: `git switch main && git pull`, then `git switch -c <short-topic-in-english>`
  (lowercase, dashes, e.g. `blog-post-hack-days-2027`).
- Already inside a change: ask whether the new request belongs to it. If not, save the current
  change first, then start a new one from `main`.
- When a change is open for a while, bring it up to date with `git fetch && git merge origin/main`.
  Resolve conflicts yourself when the intent is clear; otherwise show her both versions in plain
  words and ask.

### 2. Make the edit

Follow the patterns in `README.md`: content lives in `src/content/<collection>/*.md` (copy an
existing entry), images in `src/assets/images`. Keep the change to what she asked for.

Files over 20 MB (mostly videos) don't belong in the repository: ask her to compress them, or
to host the video on YouTube.

### 3. Preview locally

Start the dev server in the background (`npm run dev`, only if it isn't already running) and
give her the link to the exact page that changed, e.g. `http://localhost:4321/contact`. It
updates live as you edit. Ask her to look at it on a narrow window too (phone size).

The edit is done when she says she is happy with what she sees.

She can also point at things on the local preview: hold Option and click an element, type a
note, then paste the notes here (see "Pointing at things on the page" in `START-HERE.md`). When
she isn't sure how to say which element she means, remind her of this. Pasted notes start with
`# Annotations` and are grouped by page URL. Each note has her text, a source path and the
element's HTML. Ignore the source path: it always points to `src/layouts/Page.astro`, because
the markup is rendered by React components. Use the URL and the HTML snippet (classes, text) to
find the component or content file. Treat each note as a request, and repeat them back before
editing as usual.

### 4. Save

**Save** = check, commit and push, in one go:

1. `npm run build` must pass (it catches missing or misspelled fields in content). Fix any error
   before going on.
2. `git add` the files of this change and `git commit` with a short, plain English message
   ("Add blog post about Hack Days 2027").
3. `git push -u origin <change>`. This builds the **online preview** at
   `https://flock-community.github.io/flock-website/preview/<change>/`.
4. Wait for the build with `gh run watch` (the "Branch preview" run), then give her the link to
   the changed page on the online preview. She can share it with colleagues.

Save whenever she is happy with a step, and always before ending a session or switching to
another change.

### 5. Publish

**Publish** = bring the change into `main`. Only when she explicitly asks for it.

1. Save first (step 4).
2. `gh pr create` with a plain title and a description listing what changed, per page, and the
   online preview link.
3. `gh pr checks --watch`. When a check fails, read the log (`gh run view --log-failed`), fix
   the cause, save again, and wait again. Explain the failure to her in one sentence.
4. Checks green: show her the summary and ask for a final "yes, publish". Then
   `gh pr merge --squash --delete-branch`, `git switch main && git pull`.
5. Give her the link to the page on the main preview:
   `https://flock-community.github.io/flock-website/preview/main/`.

## Guardrails

`.claude/hooks/guard.mjs` blocks commands that can lose work or bypass the workflow: committing
or pushing on `main`, force pushes, history rewrites, discarding changes, and edits to
`.github/` (deployment) and `.claude/` (these guardrails). When a command is blocked, take the
workflow route instead. If there is none, tell her it needs a developer and why, in one sentence.

Larger technical work (new features, new page types, layout changes) follows the same workflow.
Work in small, saved steps so each one has its own online preview.
