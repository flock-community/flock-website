#!/usr/bin/env node
// PostToolUse hook for Edit|Write|MultiEdit.
// Auto-formats the touched file with Biome and runs fast lint + architecture checks (~40ms).
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

let input = '';
for await (const chunk of process.stdin) input += chunk;
const { tool_input: args = {}, cwd = process.cwd() } = JSON.parse(input || '{}');

const filePath = args.file_path;
if (!filePath) process.exit(0);

const root = (() => {
  try {
    return execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd, encoding: 'utf8' }).trim();
  } catch {
    return cwd;
  }
})();

const abs = path.resolve(cwd, filePath);
if (!existsSync(abs)) process.exit(0);

const rel = path.relative(root, abs);
if (rel.startsWith('..')) process.exit(0);

const issues = [];
const biomeExts = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.json']);
const biomeDirs = ['src/', 'scripts/', 'tests/', '.claude/hooks/'];
const ext = path.extname(rel).toLowerCase();

if (biomeExts.has(ext) && biomeDirs.some((d) => rel.startsWith(d))) {
  const biomeBin = path.join(root, 'node_modules', '.bin', 'biome');
  if (existsSync(biomeBin)) {
    try {
      execFileSync(biomeBin, ['format', '--write', abs], { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] });
    } catch {
      // Ignore format errors on partially valid syntax; lint below will report details.
    }
    try {
      execFileSync(biomeBin, ['lint', abs], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (err) {
      const out = `${err.stdout || ''}${err.stderr || ''}`.trim();
      if (out) issues.push(out);
    }
  }
}

try {
  execFileSync(process.execPath, [path.join(root, 'scripts', 'lint-arch.mjs'), abs], {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
} catch (err) {
  const out = `${err.stderr || ''}${err.stdout || ''}`.trim();
  if (out) issues.push(out);
}

if (issues.length) {
  process.stderr.write(`Post-edit quality checks found issues in ${rel}:\n${issues.join('\n')}\n`);
  process.exit(2);
}
process.exit(0);
