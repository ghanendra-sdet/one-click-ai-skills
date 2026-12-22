import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { sandbox, cli, gitRepo, write, MIT } from './helpers.mjs';

const home = sandbox({ agents: ['.claude', '.codex'] });
const SK = (n) => `---\nname: ${n}\ndescription: ${n}\n---\n${n}\n`;
const a = gitRepo(path.join(home, 'up-a')); a.commit({ LICENSE: MIT, 'skills/alpha/SKILL.md': SK('alpha') });
const b = gitRepo(path.join(home, 'up-b')); b.commit({ LICENSE: MIT, 'skills/beta/SKILL.md': SK('beta') });
const entry = (id, repo) => ({ id, name: id, repo: pathToFileURL(repo.dir).href, type: 'skill', category: 'x', tags: ['x'], triggers: ['x'], skillPaths: ['skills/*'] });
const reg = path.join(home, 'reg.json');
write(reg, JSON.stringify({
  types: { skill: '', app: '' },
  roles: [
    { id: 'developer', label: 'Developer', description: 'code', entries: ['a', 'tool'] },
    { id: 'blogger', label: 'Blogger', description: 'write', entries: ['b'] },
  ],
  entries: [entry('a', a), entry('b', b), { id: 'tool', name: 'Tool', repo: 'x/tool', type: 'app', category: 'x', tags: ['x'], triggers: ['x'] }],
}));
const run = (...x) => cli([...x, '--registry', reg]);
const ok = (r) => { assert.equal(r.status, 0, r.stderr + r.stdout); return r.stdout; };
const has = (n, p = '.claude') => fs.existsSync(path.join(home, p, 'skills', n, 'SKILL.md'));

test('roles lists every role with its skills and extras', () => {
  const out = ok(run('roles'));
  assert.match(out, /Developer[\s\S]*skills: a[\s\S]*tool \(app\)[\s\S]*Blogger[\s\S]*skills: b/);
});

test('install without a choice and without a terminal shows the roles and installs nothing', () => {
  const out = ok(run('install'));
  assert.match(out, /Nothing installed yet/); assert.ok(!has('alpha') && !has('beta'));
});

test('install --role installs only that role, for every agent', () => {
  const out = ok(run('install', '--role', 'blogger'));
  assert.ok(has('beta') && has('beta', '.codex')); assert.ok(!has('alpha'));
  assert.doesNotMatch(out, /Also useful/);
  assert.match(ok(run('install', '--role', 'developer')), /Also useful for your role\(s\), not installed: tool/);
  assert.ok(has('alpha', '.codex'));
});

test('an unknown role is refused with a hint', () => {
  const r = run('install', '--role', 'chef');
  assert.notEqual(r.status, 0); assert.match(r.stderr + r.stdout, /Unknown role\(s\): chef[\s\S]*roles/);
});

test('validate catches a role that names a missing entry', () => {
  const bad = path.join(home, 'bad.json');
  write(bad, JSON.stringify({ types: { skill: '' }, roles: [{ id: 'x', label: 'X', description: 'x', entries: ['nope'] }], entries: [entry('a', a)] }));
  const r = cli(['validate', '--registry', bad]);
  assert.notEqual(r.status, 0); assert.match(r.stdout + r.stderr, /unknown entry "nope"/);
});
