// Every test file gets its own empty home folder, so nothing on the real machine is read or changed.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export function sandbox({ agents = [] } = {}) {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ocas-test-')));
  process.env.HOME = home; process.env.USERPROFILE = home;
  delete process.env.ONE_CLICK_AI_SKILLS_HOME;
  for (const a of agents) fs.mkdirSync(path.join(home, a), { recursive: true });
  process.on('exit', () => fs.rmSync(home, { recursive: true, force: true }));
  return home;
}
export const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };
export const cli = (args, { cwd = ROOT, env = {}, input = '' } = {}) => spawnSync(process.execPath, [path.join(ROOT, 'bin', 'one-click-ai-skills.mjs'), ...args], { cwd, encoding: 'utf8', input, env: { ...process.env, ...env } });
export const MIT = 'MIT License\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software\n';
export function gitRepo(dir) {
  const git = (...a) => { const r = spawnSync('git', ['-C', dir, '-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...a], { encoding: 'utf8' }); if (r.status) throw new Error(r.stderr); return r.stdout.trim(); };
  fs.mkdirSync(dir, { recursive: true });
  git('init', '-q', '-b', 'main'); git('config', 'uploadpack.allowFilter', 'true'); git('config', 'uploadpack.allowAnySHA1InWant', 'true');
  return { dir, git, commit(files, remove = []) { for (const [f, t] of Object.entries(files)) write(path.join(dir, f), t); for (const f of remove) fs.rmSync(path.join(dir, f)); git('add', '-A'); git('commit', '-q', '-m', 'c'); return git('rev-parse', 'HEAD'); } };
}
