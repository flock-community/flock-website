#!/usr/bin/env node
// PreToolUse guardrails for the site owner's workflow (see CLAUDE.md).
// Blocks commands that lose work or bypass the change → save → publish workflow.
// Developers can switch it off for a session: FLOCK_GUARDRAILS=off claude
import { execFileSync } from 'node:child_process';
import path from 'node:path';

if (process.env.FLOCK_GUARDRAILS === 'off') process.exit(0);

let input = '';
for await (const chunk of process.stdin) input += chunk;
const { tool_name: tool, tool_input: args = {}, cwd = process.cwd() } = JSON.parse(input || '{}');

const root = (() => {
  try {
    return execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd, encoding: 'utf8' }).trim();
  } catch {
    return cwd;
  }
})();

function block(reason) {
  process.stderr.write(
    `Blocked by the project guardrails (.claude/hooks/guard.mjs): ${reason}\n` +
      'Follow the workflow in CLAUDE.md instead. If there is no workflow route, tell the owner ' +
      'in one plain sentence that this needs a developer.\n',
  );
  process.exit(2);
}

const PROTECTED = ['.github', '.claude'];
const isProtected = (file) => {
  const rel = path.relative(root, path.resolve(cwd, file));
  return PROTECTED.some((dir) => rel === dir || rel.startsWith(dir + path.sep));
};

if (['Edit', 'Write', 'MultiEdit', 'NotebookEdit'].includes(tool)) {
  const file = args.file_path || args.notebook_path;
  if (file && isProtected(file)) {
    block(`${file} is part of the deployment setup or the guardrails; only developers change it.`);
  }
  process.exit(0);
}

if (tool !== 'Bash') process.exit(0);

// Judge the command itself, not the text it carries: a commit message or PR description that
// mentions "--no-verify" or "git push --force" must not trip the rules. Only text that is never
// executed is removed; anything with command substitution ($(...), `...`) is kept.
const MESSAGE_CMD = /\bcat\b|\bgit\s+(commit|tag|merge|notes)\b|\bgh\s+(pr|issue|release)\b/;
const stripMessages = (text) =>
  text
    // Heredoc bodies fed to cat, git commit -F -, gh ... --body-file -, etc.
    .replace(/^(.*?)<<-?\s*(['"]?)(\w+)\2([^\n]*\n)([\s\S]*?)^\s*\3\s*$/gm, (all, before, quote, tag, rest, body) =>
      MESSAGE_CMD.test(before) && (quote || !/\$\(|`/.test(body)) ? `${before}<<${tag}${rest}${tag}` : all,
    )
    // Values of message flags: -m, -am, --message, --title/-t, --body/-b, --notes/-n, --subject.
    .replace(
      /(\s(?:-[a-zA-Z]*m|--message|--title|-t|--body|-b|--notes|-n|--subject))(=|\s+)('[^']*'|"(?:[^"\\]|\\.)*")/g,
      (all, flag, sep, value) => (/\$\(|`/.test(value) && value[0] === '"' ? all : `${flag}${sep}''`),
    )
    // Quoted flags ("--force") are still flags.
    .replace(/(['"])(-[\w-]+)\1/g, '$2');

const cmd = stripMessages(String(args.command || ''));
const branch = (() => {
  try {
    return execFileSync('git', ['branch', '--show-current'], { cwd, encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
})();
// A command that switches branches first ("git switch -c x && git commit") is judged by its target.
const switchesBranch = /\bgit\s+(switch|checkout)\b/.test(cmd);
const onMain = branch === 'main' && !switchesBranch;

const rules = [
  [
    /\bgit\s+push\b[^;&|]*(\s--force\b|\s--force-with-lease\b|\s-f\b|\s--mirror\b|\s--delete\b|\s-d\b|\s\+)/,
    'force pushes and remote deletes overwrite or remove work on GitHub.',
  ],
  [/\bgit\s+push\b[^;&|]*\bmain\b/, 'main is only updated by publishing (a pull request).'],
  [/\bgit\s+push\b/, onMain && 'main is only updated by publishing; start a change first.'],
  [/\bgit\s+(commit|merge)\b/, onMain && 'every edit happens inside a change; start a change first.'],
  [/\bgit\s+reset\b[^;&|]*--hard\b/, 'this throws away work.'],
  [/\bgit\s+clean\b[^;&|]*\s-\w*f/, 'this deletes files that are not saved.'],
  [/\bgit\s+checkout\b[^;&|]*(\s--\s|\s\.(\s|$))/, 'this throws away unsaved edits.'],
  [/\bgit\s+restore\b(?![^;&|]*--staged)|\bgit\s+restore\b[^;&|]*--worktree/, 'this throws away unsaved edits.'],
  [/\bgit\s+stash\s+(drop|clear)\b/, 'this throws away stashed work.'],
  [/\bgit\s+branch\b[^;&|]*\s-D\b/, 'this deletes a change that may not be published.'],
  [
    /\bgit\s+(rebase|filter-branch|filter-repo|replace)\b/,
    'history rewrites need a developer; use git merge to update a change.',
  ],
  [/\bgit\s+config\b[^;&|]*\s(--global|--system)?\s*\S+\s+\S/, 'git settings are set up by a developer.'],
  [/--no-verify\b/, 'checks may not be skipped.'],
  [/\bgh\s+pr\s+merge\b[^;&|]*--admin\b/, 'publishing waits for the checks.'],
  [
    /\bgh\s+(repo\s+(delete|edit|rename|archive)|secret|variable|ruleset|workflow\s+disable)\b/,
    'repository settings are managed by a developer.',
  ],
  [
    /\bgh\s+api\b[^;&|]*(-X\s*|--method[\s=]+)(DELETE|PUT|PATCH|POST)\b/i,
    'changing GitHub settings through the API needs a developer.',
  ],
  [/\brm\b[^;&|]*\s(\S*\/)?\.git(\/|\s|$)/, 'this deletes the repository history.'],
  [
    /(sed\s+-i|>|\btee\b|\brm\b|\bmv\b|\bcp\b)[^;&|]*(^|[\s/'"])\.(github|claude)\//,
    'deployment and guardrail files are changed by developers only.',
  ],
];

for (const [pattern, reason] of rules) {
  if (reason && pattern.test(cmd)) block(reason);
}
process.exit(0);
