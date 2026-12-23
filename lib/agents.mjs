// One adapter per AI agent. Paths and formats checked against each vendor's documentation (December 2026).
import fs from 'node:fs';
import path from 'node:path';
import { HOME, STATE_DIR, MARKER, readJSON, writeJSON, writeFileAtomic, which, run, hashDir, audit } from './core.mjs';

const jsonServer = (s, { httpKey = 'url', httpType, stdioType, tools, ref }) => {
  if (s.transport === 'stdio') return { ...(stdioType ? { type: stdioType } : {}), command: s.command, args: s.args, ...(tools ? { tools: ['*'] } : {}) };
  const headers = s.headers && Object.fromEntries(Object.entries(s.headers).map(([k, env]) => [k, ref(env)]));
  return { ...(httpType ? { type: httpType } : {}), [httpKey]: s.url, ...(headers ? { headers } : {}), ...(tools ? { tools: ['*'] } : {}) };
};
export const AGENTS = {
  claude: { label: 'Claude Code', homes: ['.claude'], bin: 'claude', skills: '.claude/skills', mcp: { kind: 'claude-cli', file: '.claude.json', key: 'mcpServers', make: (s) => jsonServer(s, { httpType: 'http', stdioType: 'stdio', ref: (e) => `\${${e}}` }) }, docs: 'https://code.claude.com/docs/en/skills' },
  codex: { label: 'OpenAI Codex', homes: ['.codex'], bin: 'codex', skills: '.codex/skills', mcp: { kind: 'toml', file: '.codex/config.toml' }, docs: 'https://developers.openai.com/codex/skills', note: 'Codex documents ~/.agents/skills as the user folder. ~/.codex/skills is what this installer has always used.' },
  gemini: { label: 'Gemini CLI', homes: ['.gemini'], bin: 'gemini', skills: '.gemini/skills', mcp: { kind: 'json', file: '.gemini/settings.json', key: 'mcpServers', make: (s) => jsonServer(s, { httpKey: 'httpUrl', ref: (e) => `$${e}` }), headerRefs: false }, docs: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md' },
  copilot: { label: 'GitHub Copilot CLI', homes: ['.copilot'], bin: 'copilot', skills: '.copilot/skills', mcp: { kind: 'json', file: '.copilot/mcp-config.json', key: 'mcpServers', make: (s) => jsonServer(s, { httpType: 'http', stdioType: 'local', tools: true, ref: (e) => `\${${e}}` }), headerRefs: false }, docs: 'https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-skills' },
  cursor: { label: 'Cursor', homes: ['.cursor'], bin: 'cursor', skills: '.cursor/skills', readsToo: ['claude', 'codex', 'agents'], mcp: { kind: 'json', file: '.cursor/mcp.json', key: 'mcpServers', make: (s) => jsonServer(s, { ref: (e) => `\${env:${e}}` }) }, docs: 'https://cursor.com/docs/skills' },
  windsurf: { label: 'Windsurf / Devin', homes: ['.config/devin', '.codeium/windsurf'], bin: 'windsurf', skills: '.config/devin/skills', readsToo: ['agents'], mcp: { kind: 'json', file: '.config/devin/mcp_config.json', key: 'mcpServers', make: (s) => jsonServer(s, {}), stdioOnly: true }, docs: 'https://docs.windsurf.com/windsurf/cascade/skills', note: 'Windsurf documentation now describes Devin and its new folders. Not tested here: the app is not installed on the development machine.' },
  // Both read ~/.claude/skills or ~/.agents/skills, so they get no second copy when one of those is installed.
  opencode: { label: 'OpenCode', homes: ['.config/opencode'], bin: 'opencode', skills: '.config/opencode/skills', readsToo: ['claude', 'agents'], mcp: null, docs: 'https://opencode.ai/docs/skills' },
  kiro: { label: 'Kiro CLI', homes: ['.kiro'], bin: 'kiro-cli', skills: '.kiro/skills', readsToo: ['agents'], mcp: null, docs: 'https://kiro.dev/docs/cli/skills/', note: 'Kiro reads ~/.agents/skills from version 3.7.1.' },
  agents: { label: 'Shared ~/.agents', homes: ['.agents'], bin: null, skills: '.agents/skills', mcp: null, docs: 'https://agentskills.io' },
};
const at = (rel) => path.join(HOME, rel);

export function detectAgents() {
  return Object.entries(AGENTS).map(([id, a]) => {
    const home = a.homes.find((h) => fs.existsSync(at(h)));
    const bin = a.bin && which(a.bin);
    const dir = at(a.skills);
    const count = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => fs.existsSync(path.join(dir, n, 'SKILL.md'))).length : 0;
    return { id, label: a.label, found: Boolean(home || bin), program: Boolean(bin), skillsDir: dir, skills: count, mcp: a.mcp ? at(a.mcp.file) : null, note: a.note, docs: a.docs };
  });
}
export const presentAgents = () => detectAgents().filter((a) => a.found).map((a) => a.id);

export function installedSkillNames() {
  const names = new Set();
  for (const a of Object.values(AGENTS)) { try { for (const n of fs.readdirSync(at(a.skills))) names.add(n); } catch { /* not present */ } }
  return names;
}

// ---------- skills ----------
export const markerOf = (dir) => readJSON(path.join(dir, MARKER), null);
// ours | edited (ours, but the user changed it) | foreign (not ours) | free
export function ownership(dest, owner) {
  if (!fs.existsSync(dest)) return 'free';
  const m = markerOf(dest);
  if (!m || (owner && m.id !== owner)) return 'foreign';
  return m.hash && hashDir(dest) !== m.hash ? 'edited' : 'ours';
}
// Copy next to the target first, then swap, so an interrupted copy never leaves a broken skill.
export function placeSkill(src, dest, meta) {
  const tmp = `${dest}.tmp-${process.pid}`;
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, tmp, { recursive: true, filter: (s) => { const b = path.basename(s); return b !== '.git' && !fs.lstatSync(s).isSymbolicLink(); } });
  writeJSON(path.join(tmp, MARKER), { ...meta, hash: hashDir(tmp) });
  fs.rmSync(dest, { recursive: true, force: true });
  fs.renameSync(tmp, dest);
}
// Which agents need their own copy: Cursor and others already read some of the shared folders.
export function targets(ids) {
  return ids.filter((id) => !(AGENTS[id].readsToo || []).some((o) => ids.includes(o)));
}
export function syncSkill({ name, src, owner, sha, agents, replaceEdited = false }) {
  if (!/^[\w.-]+$/.test(name) || name.startsWith('.')) throw new Error(`Unsafe skill name "${name}"`);
  return agents.map((id) => {
    if (!targets(agents).includes(id)) return { agent: id, result: 'shared', detail: `reads the copy of ${AGENTS[id].readsToo.find((o) => agents.includes(o))}` };
    const dest = path.join(at(AGENTS[id].skills), name);
    const own = ownership(dest, owner);
    if (own === 'foreign') return { agent: id, result: 'conflict', detail: 'a skill with this name already exists and is not ours; left alone' };
    if (own === 'edited' && !replaceEdited) return { agent: id, result: 'conflict', detail: 'you edited this skill; left alone' };
    if (own === 'ours' && markerOf(dest).sha === sha && markerOf(dest).hash) return { agent: id, result: 'current' };
    try { placeSkill(src, dest, { id: owner, sha, installedAt: new Date().toISOString() }); } catch (err) { return { agent: id, result: 'failed', detail: err.code || err.message }; }
    // Report success only after reading the result back.
    const ok = fs.existsSync(path.join(dest, 'SKILL.md')) && ownership(dest, owner) === 'ours';
    return { agent: id, result: ok ? (own === 'free' ? 'installed' : 'updated') : 'failed' };
  });
}
export function removeSkill(name, owner) {
  if (!/^[\w.-]+$/.test(name) || name.startsWith('.')) throw new Error(`Unsafe skill name "${name}"`);
  return Object.keys(AGENTS).map((id) => {
    const dest = path.join(at(AGENTS[id].skills), name);
    const own = ownership(dest, owner);
    if (own === 'free') return null;
    if (own !== 'ours') return { agent: id, result: 'kept', detail: own === 'edited' ? 'you edited it' : 'not installed by this tool' };
    fs.rmSync(dest, { recursive: true, force: true });
    return { agent: id, result: 'removed' };
  }).filter(Boolean);
}

// ---------- MCP servers ----------
const MANAGED = path.join(STATE_DIR, 'mcp-managed.json');
const managed = () => readJSON(MANAGED, {});
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function backup(file) {
  if (!fs.existsSync(file)) return null;
  const dest = path.join(STATE_DIR, 'backups', `${path.basename(file)}.${Date.now()}`);
  fs.mkdirSync(path.dirname(dest), { recursive: true, mode: 0o700 });
  fs.copyFileSync(file, dest);
  fs.chmodSync(dest, 0o600);
  return dest;
}
const tomlStr = (s) => JSON.stringify(s);
export function tomlBlock(s) {
  const out = [`[mcp_servers.${s.name}]`];
  if (s.transport === 'stdio') out.push(`command = ${tomlStr(s.command)}`, `args = [${s.args.map(tomlStr).join(', ')}]`);
  else { out.push(`url = ${tomlStr(s.url)}`); if (s.headers) out.push('', `[mcp_servers.${s.name}.env_http_headers]`, ...Object.entries(s.headers).map(([k, v]) => `${tomlStr(k)} = ${tomlStr(v)}`)); }
  return out.join('\n');
}
const blockRe = (n) => new RegExp(`\\n*# one-click-ai-skills:${n} start\\n[\\s\\S]*?# one-click-ai-skills:${n} end\\n?`);

export function configureMcp(agentId, server, { remove = false, runner = run } = {}) {
  const a = AGENTS[agentId];
  const res = (result, detail) => ({ agent: agentId, server: server.name, result, ...(detail ? { detail } : {}) });
  if (!a.mcp) return res('unsupported', 'no MCP settings of its own');
  if (!/^[a-z0-9-]+$/.test(server.name)) return res('refused', 'unsafe server name');
  if (server.transport === 'http' && !/^https:\/\//.test(server.url)) return res('refused', 'only https servers are configured');
  if (!remove && a.mcp.stdioOnly && server.transport !== 'stdio') return res('manual', `add ${server.url} in the app's own MCP settings`);
  if (!remove && server.headers && a.mcp.headerRefs === false) return res('manual', `its documentation does not confirm variables in headers. Add ${server.url} yourself and keep the key out of shared files`);
  const file = at(a.mcp.file);
  const own = managed();
  const key = `${agentId}:${server.name}`;
  const done = (result, bak) => { if (remove) delete own[key]; else own[key] = { at: new Date().toISOString() }; writeJSON(MANAGED, own); audit(remove ? 'mcp-removed' : 'mcp-configured', { agent: agentId, server: server.name }); return res(result, bak ? `backup: ${bak}` : undefined); };

  if (a.mcp.kind === 'toml') {
    const cur = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    const ours = blockRe(server.name).test(cur);
    if (remove) { if (!ours) return res('kept', 'not added by this tool'); const b = backup(file); writeFileAtomic(file, cur.replace(blockRe(server.name), '\n')); return done('removed', b); }
    const clean = ours ? cur.replace(blockRe(server.name), '\n') : cur;
    if (new RegExp(`^\\s*\\[mcp_servers\\.["']?${server.name}["']?\\]`, 'm').test(clean)) return res('conflict', 'you already have a server with this name; left alone');
    const next = `${clean.replace(/\n*$/, clean.trim() ? '\n\n' : '')}# one-click-ai-skills:${server.name} start\n${tomlBlock(server)}\n# one-click-ai-skills:${server.name} end\n`;
    if (next === cur) return res('current');
    const b = backup(file); writeFileAtomic(file, next); return done('configured', b);
  }
  let conf = {};
  if (fs.existsSync(file)) { try { conf = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return res('conflict', `${file} is not plain JSON (comments?); left alone`); } }
  const cur = conf[a.mcp.key]?.[server.name];
  if (remove) {
    if (!cur || !own[key]) return res('kept', cur ? 'not added by this tool' : 'not present');
  } else {
    const want = a.mcp.make(server);
    if (cur && same(cur, want)) return res('current');
    if (cur && !own[key]) return res('conflict', 'you already have a server with this name; left alone');
  }
  if (a.mcp.kind === 'claude-cli') {
    // Claude Code rewrites its own settings file while running, so go through its command line.
    if (!which('claude')) return res('manual', 'the claude command was not found');
    if (cur) runner('claude', ['mcp', 'remove', '--scope', 'user', server.name]);
    if (!remove) { const r = runner('claude', ['mcp', 'add-json', '--scope', 'user', server.name, JSON.stringify(a.mcp.make(server))]); if (r.status !== 0) return res('failed', (r.stderr || r.stdout || '').trim().split('\n')[0]); }
    return done(remove ? 'removed' : 'configured');
  }
  const b = backup(file);
  const next = { ...conf, [a.mcp.key]: { ...conf[a.mcp.key] } };
  if (remove) delete next[a.mcp.key][server.name]; else next[a.mcp.key][server.name] = a.mcp.make(server);
  writeJSON(file, next);
  return done(remove ? 'removed' : 'configured', b);
}
