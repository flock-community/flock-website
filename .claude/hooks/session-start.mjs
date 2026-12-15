#!/usr/bin/env node
// SessionStart hook: prints where the owner is in the workflow (see CLAUDE.md).
// Its output is added to Claude's context; run it by hand to refresh.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const run = (cmd, args, timeout = 8000) => {
  try {
    return execFileSync(cmd, args, { encoding: 'utf8', timeout, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
};
const PREVIEW = 'https://flock-community.github.io/flock-website/preview';
const slug = (b) =>
  b
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^[-.]+|-+$/g, '');

const lines = ['## Workflow status (from .claude/hooks/session-start.mjs)'];
const setup = [];

if (!existsSync('node_modules')) setup.push('Dependencies are missing: run `npm install` first.');
if (existsSync('.githooks') && run('git', ['config', '--local', '--get', 'core.hooksPath']) !== '.githooks') {
  run('git', ['config', '--local', 'core.hooksPath', '.githooks']);
}
if (run('gh', ['auth', 'status']) === null) {
  setup.push(
    'GitHub CLI is not logged in. Ask her to type `! gh auth login` in the prompt and to choose ' +
      'GitHub.com, HTTPS, "Login with a web browser". Then run `gh auth setup-git`.',
  );
}

run('git', ['fetch', '--quiet', '--prune', 'origin'], 15000);
const branch = run('git', ['branch', '--show-current']) || '(none)';
const changed = (run('git', ['status', '--porcelain']) || '').split('\n').filter(Boolean);

if (branch === 'main') {
  const behind = run('git', ['rev-list', '--count', 'main..origin/main']);
  lines.push('- Current change: none (on main). Start a change before editing.');
  if (behind && behind !== '0')
    lines.push(`- main is ${behind} update(s) behind GitHub: \`git pull\` before starting.`);
} else {
  const upstream = run('git', ['rev-parse', '--abbrev-ref', '@{upstream}']);
  const unpushed = upstream ? run('git', ['rev-list', '--count', '@{upstream}..HEAD']) : null;
  const behindMain = run('git', ['rev-list', '--count', 'HEAD..origin/main']);
  lines.push(`- Current change: \`${branch}\``);
  lines.push(
    upstream
      ? `- Online preview: ${PREVIEW}/${slug(branch)}/` +
          (unpushed !== '0' ? ` (${unpushed} saved step(s) not pushed yet)` : '')
      : '- Not pushed yet, so no online preview.',
  );
  if (behindMain && behindMain !== '0')
    lines.push(`- main has ${behindMain} newer update(s): bring the change up to date.`);
  const pr = run('gh', ['pr', 'view', '--json', 'url,state', '--jq', '.state + " " + .url']);
  if (pr) lines.push(`- Pull request: ${pr}`);
}
if (changed.length) {
  lines.push(`- Unsaved edits in ${changed.length} file(s):`);
  for (const l of changed.slice(0, 10)) lines.push(`  - ${l.slice(3)}`);
}

const others = (run('git', ['branch', '--format=%(refname:short)']) || '')
  .split('\n')
  .filter((b) => b && b !== 'main' && b !== branch);
if (others.length) lines.push(`- Other unpublished changes on this computer: ${others.join(', ')}`);
lines.push(`- Main preview: ${PREVIEW}/main/`);

if (setup.length) lines.push('', '### Setup needed', ...setup.map((s) => `- ${s}`));
console.log(lines.join('\n'));
