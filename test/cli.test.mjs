import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const EXPECTED = JSON.parse(fs.readFileSync(new URL('../inventory/sources.json', import.meta.url), 'utf8')).expectedCount;
import { pathToFileURL } from 'node:url';
import { sandbox, cli, gitRepo, write, MIT } from './helpers.mjs';
const home = sandbox({ agents: ['.claude', '.codex'] });
const repo = gitRepo(path.join(home, 'up'));
const SK = (t) => `---\nname: demo\ndescription: ${t}\n---\n${t}\n`;
repo.commit({ LICENSE: MIT, 'skills/demo/SKILL.md': SK('one'), 'skills/bye/SKILL.md': SK('bye') });
const reg = path.join(home, 'reg.json');
write(reg, JSON.stringify({ types: { skill: '' }, entries: [{ id: 'demo', name: 'Demo', repo: pathToFileURL(repo.dir).href, type: 'skill', category: 'x', tags: ['x'], triggers: ['x'], skillPaths: ['skills/*'] }] }));
const install = (...a) => cli(['install', '--registry', reg, ...a]);
const skill = (n = 'demo', p = '.claude') => path.join(home, p, 'skills', n, 'SKILL.md');
const ok = (r) => { assert.equal(r.status, 0, r.stderr + r.stdout); return r.stdout; };

test('install, update, keep user edits, uninstall', () => {
  write(path.join(home, '.claude/CLAUDE.md'), '# my rules\n'); write(skill('own'), 'my own skill');
  ok(install()); assert.match(fs.readFileSync(skill(), 'utf8'), /one/); assert.ok(fs.existsSync(skill('one-click-router')) && fs.existsSync(skill('my-skills', '.codex')));
  assert.match(fs.readFileSync(path.join(home, '.claude/CLAUDE.md'), 'utf8'), /^# my rules[\s\S]*one-click-router/);
  fs.writeFileSync(skill(), 'MY EDIT'); repo.commit({ 'skills/demo/SKILL.md': SK('two') });
  assert.match(ok(install('--yes')), /edited by you/); assert.equal(fs.readFileSync(skill(), 'utf8'), 'MY EDIT'); assert.match(fs.readFileSync(skill('demo', '.codex'), 'utf8'), /two/);
});
test('edits to skills installed by the old version are kept too', () => {
  const m = path.join(home, '.codex/skills/demo/.one-click-ai-skills.json'); const j = JSON.parse(fs.readFileSync(m)); delete j.hash; fs.writeFileSync(m, JSON.stringify(j));
  fs.appendFileSync(skill('demo', '.codex'), 'EDIT'); repo.commit({ 'skills/demo/SKILL.md': SK('three') }); ok(install('--yes')); assert.match(fs.readFileSync(skill('demo', '.codex'), 'utf8'), /EDIT/);
});
test('without a terminal nothing is updated or installed silently', () => { repo.commit({ 'skills/demo/SKILL.md': SK('four') }); assert.match(ok(install()), /skipped/); assert.match(ok(cli(['tools', 'install', 'markitdown'])), /skipped|Skipped|missing/); assert.match(ok(cli(['mcp', 'configure', 'playwright-mcp', '--agents', 'codex'])), /Nothing changed/); });
test('piped installers are shown, never run', () => assert.match(ok(cli(['tools', 'install', 'hermes-agent', '--yes'])), /Run this yourself/));
test('the copy kept in the home folder works from any folder', () => { const r = cli(['version']); const app = path.join(home, '.one-click-ai-skills/app'); for (const f of ['lib', 'registry', 'inventory', 'package.json']) assert.ok(fs.existsSync(path.join(app, f)), f); assert.match(r.stdout, /^\d+\.\d+\.\d+/); });
test('main commands answer, also as JSON', () => {
  assert.match(ok(cli(['inventory', 'validate'])), new RegExp(`${EXPECTED} records`)); assert.equal(JSON.parse(ok(cli(['inventory', 'export']))).length, EXPECTED); assert.equal(JSON.parse(ok(cli(['sources', 'list', '--json']))).length, EXPECTED);
  const r = JSON.parse(ok(cli(['route', '--json', 'convert a pdf to markdown']))); assert.equal(r.plan[0].source, 'markitdown'); assert.ok(Array.isArray(r.oneClickList));
  assert.ok(JSON.parse(ok(cli(['route', '--json', 'extract audio with ffmpeg']))).oneClickList.some((e) => e.id === 'ffmpeg'));
  for (const c of [['search', 'seo'], ['capabilities'], ['tools', 'list'], ['agents', 'list'], ['mcp', 'list'], ['doctor'], ['status'], ['extras'], ['help']]) ok(cli(c));
  assert.equal(cli(['nonsense']).status, 1); assert.equal(cli(['sources', 'show', 'nope']).status, 1);
});
test('a disabled source is not chosen', () => { ok(cli(['sources', 'disable', 'markitdown'])); assert.notEqual(JSON.parse(ok(cli(['route', '--json', 'convert a pdf to markdown']))).plan[0]?.source, 'markitdown'); ok(cli(['sources', 'enable', 'markitdown'])); });
test('uninstall --all removes only what was added', () => {
  const out = ok(cli(['uninstall', '--all'])); assert.match(out, /removed/); assert.equal(fs.readFileSync(skill('own'), 'utf8'), 'my own skill'); assert.equal(fs.readFileSync(skill(), 'utf8'), 'MY EDIT');
  assert.equal(fs.existsSync(skill('one-click-router')), false); assert.equal(fs.readFileSync(path.join(home, '.claude/CLAUDE.md'), 'utf8').trim(), '# my rules');
});
