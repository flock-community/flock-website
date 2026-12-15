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
existing entry), images in `src/assets/images`. Change only what she asked for, and leave the
code it touches cleaner than you found it.

Layout and styling changes are made in the component's markup, with Tailwind classes on the
elements themselves (see "Styling" in `README.md`). When a change seems to need an override
(a rule that undoes another rule, a selector reaching through several wrappers, a fixed offset
like `bottom: 26px`, `!important`), the structure is wrong: restructure the component instead
(move the element where it belongs, drop the wrapper, use a grid). When cards or columns
should line up, make them share one component and one layout.

Files over 20 MB (mostly videos) don't belong in the repository: ask her to compress them, or
to host the video on YouTube.

### 3. Preview locally

Start the dev server in the background (`npm run dev`, only if it isn't already running) and
give her the link to the exact page that changed, e.g. `http://localhost:4321/contact`. It
updates live as you edit. Ask her to look at it on a narrow window too (phone size).

The edit is done when she says she is happy with what she sees.

### 4. Save

**Save** = check, commit and push, in one go:

1. `npm run lint`, `npm run check`, and `npm run build` must pass (they catch type errors, missing
   or misspelled fields in content, broken image references, and layout anti-patterns). Fix any
   error before going on.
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

1. If the change touches code, styling, scripts, tests, or config (anything outside `src/content/`
   and `src/assets/images/`), run the `code-reviewer` subagent on the branch diff and fix any
   `NEEDS FIXES` items first.
2. Save first (step 4).
3. `gh pr create` with a plain title and a description listing what changed, per page, and the
   online preview link.
4. `gh pr checks --watch`. When a check fails, read the log (`gh run view --log-failed`), fix
   the cause, save again, and wait again. Explain the failure to her in one sentence.
5. Checks green: show her the summary and ask for a final "yes, publish". Then
   `gh pr merge --squash --delete-branch`, `git switch main && git pull`. If GitHub requires a
   developer approval (because technical code files changed), tell her in plain words that the
   change is saved and waiting for a quick OK from a developer at Flock, and give her the link.
6. Give her the link to the page on the main preview:
   `https://flock-community.github.io/flock-website/preview/main/`.

## Guardrails

`.claude/hooks/guard.mjs` blocks commands that can lose work or bypass the workflow: committing
or pushing on `main`, force pushes, history rewrites, discarding changes, and edits to
`.github/` (deployment) and `.claude/` (these guardrails). `.claude/hooks/post-edit.mjs`
auto-formats and lints each edited file immediately, and `.githooks/pre-commit` enforces lint,
type-checking, and the 20 MB file-size limit before committing. When a command is blocked, take
the workflow route instead. If there is none, tell her it needs a developer and why, in one
sentence.

Larger technical work (new features, new page types, layout changes) follows the same workflow.
Work in small, saved steps so each one has its own online preview.
