import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { sandbox, cli, gitRepo, write, MIT } from './helpers.mjs';

// OpenCode and Kiro read ~/.claude/skills or ~/.agents/skills: no second copy, but they still get the skill map.
const home = sandbox({ agents: ['.claude', '.copilot', '.config/opencode', '.kiro'] });
const up = gitRepo(path.join(home, 'up')); up.commit({ LICENSE: MIT, 'skills/alpha/SKILL.md': '---\nname: alpha\ndescription: alpha\n---\nalpha\n' });
const reg = path.join(home, 'reg.json');
write(reg, JSON.stringify({ types: { skill: '' }, entries: [{ id: 'a', name: 'a', repo: pathToFileURL(up.dir).href, type: 'skill', category: 'x', tags: ['x'], triggers: ['x'], skillPaths: ['skills/*'] }] }));

test('every AI tool found gets the skill map; tools that share a folder get no second copy', () => {
  const r = cli(['install', '--all', '--registry', reg]);
  assert.equal(r.status, 0, r.stderr + r.stdout);
  for (const f of ['.claude/CLAUDE.md', '.copilot/copilot-instructions.md', '.config/opencode/AGENTS.md', '.kiro/steering/AGENTS.md'])
    assert.match(fs.readFileSync(path.join(home, f), 'utf8'), /one-click-ai-skills:start[\s\S]*`a`/, f);
  assert.ok(fs.existsSync(path.join(home, '.claude/skills/alpha/SKILL.md')));
  assert.ok(!fs.existsSync(path.join(home, '.config/opencode/skills/alpha')));
});
