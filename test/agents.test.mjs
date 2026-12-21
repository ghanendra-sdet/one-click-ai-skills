import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { sandbox, write } from './helpers.mjs';
const home = sandbox({ agents: ['.claude', '.codex', '.gemini', '.copilot', '.cursor'] });
const A = await import('../lib/agents.mjs');
const src = path.join(home, 'src'); write(path.join(src, 'SKILL.md'), '---\nname: s\ndescription: d\n---\n'); write(path.join(src, 'x/y.md'), 'y');
const by = (r) => Object.fromEntries(r.map((x) => [x.agent, x.result]));
const all = ['claude', 'codex', 'copilot', 'cursor'];
const stdio = { name: 'demo', transport: 'stdio', command: 'npx', args: ['-y', 'demo'] };
const http = { name: 'web', transport: 'http', url: 'https://example.com/mcp', headers: { 'X-Key': 'DEMO_KEY' } };
const read = (f) => fs.readFileSync(path.join(home, f), 'utf8');

test('agents are found by their folders', () => { const f = A.detectAgents().filter((a) => a.found).map((a) => a.id); for (const a of ['claude', 'codex', 'gemini', 'copilot', 'cursor']) assert.ok(f.includes(a)); });
test('one skill reaches every agent, without a second copy where folders are shared', () => {
  assert.deepEqual(by(A.syncSkill({ name: 's', src, owner: 'o', sha: '1', agents: all })), { claude: 'installed', codex: 'installed', copilot: 'installed', cursor: 'shared' });
  assert.deepEqual(by(A.syncSkill({ name: 's', src, owner: 'o', sha: '1', agents: all })), { claude: 'current', codex: 'current', copilot: 'current', cursor: 'shared' });
  assert.equal(read('.claude/skills/s/x/y.md'), read('.codex/skills/s/x/y.md'));
  assert.equal(by(A.syncSkill({ name: 's', src, owner: 'o', sha: '1', agents: ['cursor'] })).cursor, 'installed');
});
test('edited and foreign skills are left alone', () => {
  write(path.join(home, '.claude/skills/s/SKILL.md'), 'mine'); write(path.join(home, '.claude/skills/other/SKILL.md'), 'theirs');
  assert.equal(by(A.syncSkill({ name: 's', src, owner: 'o', sha: '2', agents: ['claude', 'codex'] })).claude, 'conflict'); assert.equal(read('.claude/skills/s/SKILL.md'), 'mine');
  assert.equal(by(A.syncSkill({ name: 'other', src, owner: 'o', sha: '1', agents: ['claude'] })).claude, 'conflict');
  assert.deepEqual(by(A.removeSkill('s', 'o')).claude, 'kept'); assert.equal(fs.existsSync(path.join(home, '.codex/skills/s')), false);
});
test('unsafe skill names are refused', () => { for (const n of ['../x', 'a/b', '.hidden']) { assert.throws(() => A.syncSkill({ name: n, src, owner: 'o', sha: '1', agents: ['claude'] })); assert.throws(() => A.removeSkill(n, 'o')); } });
test('a failing copy is reported as failed', () => assert.equal(by(A.syncSkill({ name: 'z', src: path.join(home, 'nope'), owner: 'o', sha: '1', agents: ['codex'] })).codex, 'failed'));
test('MCP: existing settings survive, repeats change nothing, removal takes out only ours', () => {
  write(path.join(home, '.cursor/mcp.json'), '{"mcpServers":{"mine":{"command":"a"}},"other":1}'); write(path.join(home, '.codex/config.toml'), 'model = "x"\n\n[mcp_servers.mine]\ncommand = "a"\n');
  for (const a of ['cursor', 'codex', 'copilot', 'gemini']) { assert.equal(A.configureMcp(a, stdio).result, 'configured', a); assert.equal(A.configureMcp(a, stdio).result, 'current', a); }
  const j = JSON.parse(read('.cursor/mcp.json')); assert.deepEqual(j.mcpServers, { mine: { command: 'a' }, demo: { command: 'npx', args: ['-y', 'demo'] } }); assert.equal(j.other, 1);
  assert.match(read('.codex/config.toml'), /model = "x"[\s\S]*\[mcp_servers\.mine\][\s\S]*\[mcp_servers\.demo\]\ncommand = "npx"\nargs = \["-y", "demo"\]/);
  assert.deepEqual(JSON.parse(read('.copilot/mcp-config.json')).mcpServers.demo, { type: 'local', command: 'npx', args: ['-y', 'demo'], tools: ['*'] });
  for (const a of ['cursor', 'codex']) assert.equal(A.configureMcp(a, stdio, { remove: true }).result, 'removed');
  assert.deepEqual(Object.keys(JSON.parse(read('.cursor/mcp.json')).mcpServers), ['mine']); assert.doesNotMatch(read('.codex/config.toml'), /demo/); assert.match(read('.codex/config.toml'), /mcp_servers\.mine/);
});
test('MCP: a server with the same name, or a file that is not plain JSON, is left alone', () => {
  assert.equal(A.configureMcp('cursor', { ...stdio, name: 'mine' }).result, 'conflict'); assert.equal(A.configureMcp('codex', { ...stdio, name: 'mine' }).result, 'conflict'); assert.equal(A.configureMcp('cursor', { ...stdio, name: 'mine' }, { remove: true }).result, 'kept');
  write(path.join(home, '.gemini/settings.json'), '{ // comment\n "a": 1 }'); assert.equal(A.configureMcp('gemini', { ...stdio, name: 'n2' }).result, 'conflict'); assert.match(read('.gemini/settings.json'), /comment/);
});
test('MCP: keys are written as variable names only; unclear support is reported as manual', () => {
  process.env.DEMO_KEY = 'super-secret-value'; A.configureMcp('cursor', http); A.configureMcp('codex', http);
  assert.match(read('.cursor/mcp.json'), /\$\{env:DEMO_KEY\}/); assert.match(read('.codex/config.toml'), /env_http_headers\]\n"X-Key" = "DEMO_KEY"/); assert.doesNotMatch(read('.cursor/mcp.json') + read('.codex/config.toml'), /super-secret/);
  assert.equal(A.configureMcp('copilot', http).result, 'manual'); assert.equal(A.configureMcp('windsurf', http).result, 'manual'); assert.equal(A.configureMcp('agents', stdio).result, 'unsupported');
});
test('MCP: unsafe servers are refused', () => { assert.equal(A.configureMcp('cursor', { ...stdio, name: 'a"]\nx' }).result, 'refused'); assert.equal(A.configureMcp('cursor', { name: 'h', transport: 'http', url: 'http://example.com' }).result, 'refused'); });
test('Claude Code is configured through its own command', () => {
  const bin = path.join(home, 'bin'); write(path.join(bin, 'claude'), '#!/bin/sh\n'); fs.chmodSync(path.join(bin, 'claude'), 0o755); const old = process.env.PATH; process.env.PATH = `${bin}${path.delimiter}${old}`;
  const calls = []; assert.equal(A.configureMcp('claude', stdio, { runner: (c, a) => { calls.push(a); return { status: 0 }; } }).result, 'configured'); assert.deepEqual(calls[0].slice(0, 5), ['mcp', 'add-json', '--scope', 'user', 'demo']);
  assert.equal(A.configureMcp('claude', { ...stdio, name: 'f' }, { runner: () => ({ status: 1, stderr: 'no' }) }).result, 'failed'); process.env.PATH = old;
});
