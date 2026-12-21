// Command groups for the universal registry: sources, skills, tools, agents, mcp, inventory,
// capabilities, knowledge, route, search, doctor. bin/one-click-ai-skills.mjs calls these.
import fs from 'node:fs';
import path from 'node:path';
import * as core from './core.mjs';
import { loadUniversal, findRecord, validateInventory, settings, identity } from './registry.mjs';
import * as snap from './snapshots.mjs';
import { route, searchAll, countRoute } from './router.mjs';
import { requirements, toolInstalled } from './deps.mjs';
import * as agents from './agents.mjs';
import { indexProject, queryProject, dependencyMap } from './knowledge.mjs';
import { redact } from './scan.mjs';

const { bold, dim, green, yellow, red, cyan, short } = core;
const print = (opts, data, text) => { if (opts.json) console.log(JSON.stringify(data, null, 2)); else text(); };
const table = (rows) => { const w = rows[0].map((_, i) => Math.max(...rows.map((r) => String(r[i]).length))); for (const r of rows) console.log(`  ${r.map((x, i) => (i === r.length - 1 ? x : String(x).padEnd(w[i]))).join('  ')}`); };
const usage = (text) => { throw new Error(`Usage: one-click-ai-skills ${text}`); };
const pick = (opts, args) => {
  const { records } = loadUniversal();
  const ids = [...args, ...(opts.only || [])];
  return ids.length ? ids.map(findRecord) : records;
};

// ---------- route / search ----------
export function cmdRoute(opts, curatedMatches = () => []) {
  const text = opts._.slice(1).join(' ');
  if (!text) usage('route "<what you want done>" [--json]');
  const r = route(text, { cwd: opts.project ? path.resolve(opts.project) : process.cwd(), capabilities: opts.capabilities });
  const extra = curatedMatches(text);
  countRoute(r);
  print(opts, { ...r, oneClickList: extra }, () => {
    if (r.project) console.log(dim(`Project: ${[...r.project.languages, ...r.project.frameworks, ...r.project.tests].join(', ')}`));
    if (r.matched) console.log(bold(`Plan`) + dim(` (confidence ${r.confidence})`));
    r.plan.forEach((p, i) => {
      console.log(`\n${i + 1}. ${bold(p.capability)} ${dim(`[${p.stage}]`)}: ${p.goal}`);
      console.log(`   Use ${cyan(p.source)} (${p.kind}, ${p.pricing})${p.why.length ? dim(`: ${p.why.join(', ')}`) : ''}`);
      for (const s of p.read) console.log(`   Read ${s.file}${s.review ? yellow(`  ! ${s.review}`) : ''}`);
      if (p.get && !p.installed) console.log(`   Get it: ${p.get.command}`);
      if (p.missing.length) console.log(yellow(`   Missing: ${p.missing.join(', ')}`));
      if (p.others.length) console.log(dim(`   Or: ${p.others.join(', ')}`));
      console.log(`   Check: ${p.verify}`);
    });
    if (r.alsoConsider?.length) { console.log(bold('\nAlso relevant skills')); for (const s of r.alsoConsider) console.log(`  ${s.skill} ${dim(`(${s.source})`)} ${s.about}\n    ${dim(s.file)}`); }
    if (extra.length) { console.log(bold('\nFrom the one-click list')); for (const e of extra) console.log(`  ${e.id}: ${e.how}`); }
    for (const c of r.confirmations) console.log(yellow(`\nAsk first: ${c}`));
    for (const n of r.notes) console.log(dim(`\nNote: ${n}`));
  });
}
export function cmdSearch(opts) {
  const text = opts._.slice(1).join(' ');
  if (!text) usage('search "<words>" [--json]');
  const r = searchAll(text);
  print(opts, r, () => {
    if (!r.capabilities.length && !r.sources.length) return console.log('Nothing in the registry matches.');
    for (const c of r.capabilities) {
      console.log(`${bold(c.id)} ${dim(`relevance ${c.relevance}`)}\n  ${c.purpose}`);
      for (const s of c.sources) console.log(`    ${cyan(s.id)} ${s.pricing}${s.installed ? green(' installed') : s.localCopy ? green(' local copy') : ''}${s.requirements.length ? yellow(` missing ${s.requirements.join(', ')}`) : ''}`);
    }
    if (r.sources.length) { console.log(bold('\nSources')); for (const s of r.sources) console.log(`  ${cyan(s.id)} ${s.purpose}\n    ${dim(`Limits: ${s.limits || 'none recorded'}`)}`); }
  });
}
export function cmdCapabilities(opts) {
  const sub = opts._[1];
  if (sub === 'explain') return cmdRoute({ ...opts, _: ['route', ...opts._.slice(2)] });
  const { capabilities, records } = loadUniversal();
  const data = capabilities.map((c) => ({ id: c.id, category: c.category, description: c.description, sources: records.filter((r) => r.provides[c.id]).map((r) => r.id) }));
  print(opts, data, () => { for (const cat of [...new Set(data.map((d) => d.category))].sort()) { console.log(cyan(bold(`\n${cat}`))); for (const d of data.filter((x) => x.category === cat)) console.log(`  ${d.id.padEnd(26)} ${dim(`${d.sources.length} source(s)`)}  ${d.description}`); } });
}

// ---------- inventory ----------
export function cmdInventory(opts) {
  const { records } = loadUniversal();
  const sub = opts._[1] || 'list';
  if (sub === 'validate') {
    const errors = validateInventory();
    print(opts, { ok: !errors.length, records: records.length, errors }, () => console.log(errors.length ? red(errors.join('\n')) : green(`inventory OK: ${records.length} records, all sources present, no duplicates`)));
    if (errors.length) process.exitCode = 1;
    return;
  }
  if (sub === 'export') { console.log(JSON.stringify(records, null, 2)); return; }
  if (sub !== 'list') usage('inventory [list | validate | export]');
  print(opts, records, () => table([['#', 'id', 'type', 'price', 'licence', 'purpose'], ...records.map((r) => [r.number, r.id, r.primary, r.pricing, r.license.spdx, r.purpose.slice(0, 90)])]));
}

// ---------- sources ----------
export async function cmdSources(opts, { confirm }) {
  const [, sub = 'list', ...args] = opts._;
  const recs = () => pick(opts, args);
  if (sub === 'list' || sub === 'status') {
    const data = recs().map((r) => { const s = snap.snapshotState(r.id); const m = s.current ? snap.currentManifest(r.id) : null; return { id: r.id, tier: r.preservation.tier, pinned: r.upstream.headSha, release: r.upstream.latestRelease?.tag ?? null, local: s.current, skills: m?.skillCount ?? 0, eligible: r.preservation.eligible, reason: r.preservation.reason, upstream: r.upstream.status, enabled: !settings().disabled.includes(r.id) }; });
    return print(opts, data, () => { table([['id', 'tier', 'pinned', 'local', 'skills', 'note'], ...data.map((d) => [d.id, d.tier, short(d.pinned), short(d.local), d.skills, `${d.enabled ? '' : 'disabled. '}${d.local ? '' : d.tier === 'D' ? d.reason : 'not copied yet'}`])]); const n = data.filter((d) => d.local).length; console.log(dim(`\n${n} of ${data.length} have a local copy. Tier A skills, B source, C definition and docs, D link only.`)); });
  }
  if (sub === 'sync') {
    if (!args.length && !opts.only && !opts.all) usage('sources sync <id..> | --only a,b | --all   [--latest] [--accept-licence]');
    const list = recs().filter((r) => r.preservation.mode !== 'metadata' || args.length || opts.only);
    const t = Date.now();
    const out = await core.pool(list, 6, async (r) => { const x = await snap.syncSnapshot(r, { latest: opts.latest, acceptLicence: opts.acceptLicence }); if (!opts.json) line(x); return x; });
    if (out.some((x) => x.result === 'failed' || x.result === 'refused')) process.exitCode = 1;
    return print(opts, out, () => { const c = {}; for (const x of out) c[x.result] = (c[x.result] || 0) + 1; console.log(dim(`\n${Object.entries(c).map(([k, v]) => `${v} ${k}`).join(', ')} in ${((Date.now() - t) / 1000).toFixed(0)}s`)); });
  }
  if (sub === 'check') {
    const list = recs();
    const out = await core.pool(list, 8, snap.checkSource);
    return print(opts, out, () => { for (const x of out) if (x.state !== 'current' || opts.verbose) console.log(`  ${x.state === 'current' ? '•' : x.state === 'new-commits' ? cyan('↑') : red('✗')} ${x.id} ${x.state} ${dim(`${short(x.local || x.pinned)} → ${short(x.upstream)}`)} ${(x.notes || []).join('; ')}`); console.log(dim(`\n${out.filter((x) => x.state === 'current').length} current, ${out.filter((x) => x.state === 'new-commits').length} with newer commits, ${out.filter((x) => /unreach/.test(x.state)).length} unreachable. Update copies with: sources sync --all --latest`)); });
  }
  if (sub === 'verify') {
    const list = recs().filter((r) => snap.snapshotState(r.id).current || args.length);
    const out = list.map((r) => ({ id: r.id, ...snap.verifySnapshot(r.id) }));
    if (out.some((x) => !x.ok)) process.exitCode = 1;
    return print(opts, out, () => { for (const x of out) if (!x.ok) console.log(`  ${red('✗')} ${x.id}: ${x.reason} ${dim(`missing ${x.missing.length}, changed ${x.changed.length}, extra ${x.extra.length}`)}`); console.log(`${out.filter((x) => x.ok).length} of ${out.length} snapshots verified`); });
  }
  if (sub === 'history') return print(opts, recs().map((r) => ({ id: r.id, ...snap.snapshotState(r.id) })), () => { for (const r of recs()) for (const h of snap.snapshotState(r.id).history) console.log(`  ${h.at.slice(0, 16)}  ${r.id.padEnd(28)} ${h.action.padEnd(12)} ${short(h.sha)}`); });
  if (sub === 'diff') {
    const r = findRecord(args[0] || opts.only?.[0] || usage('sources diff <id>'));
    const s = snap.snapshotState(r.id); const prev = [...new Set(s.history.map((h) => h.sha).reverse())].find((h) => h !== s.current && snap.availableSnapshots(r.id).includes(h));
    if (!prev) return console.log('Only one local version, nothing to compare.');
    const d = snap.diffSnapshots(r.id, prev, s.current);
    return print(opts, { from: prev, to: s.current, ...d }, () => { console.log(`${short(prev)} → ${short(s.current)}`); for (const k of ['added', 'removed', 'changed']) for (const f of d[k]) console.log(`  ${k.padEnd(8)} ${f}`); });
  }
  if (sub === 'rollback' || sub === 'restore') {
    const r = findRecord(args[0] || opts.only?.[0] || usage(`sources ${sub} <id> [commit]`));
    const v = snap.verifySnapshot(r.id);
    if (sub === 'restore' && snap.snapshotState(r.id).current && !v.ok) {
      if (!(await confirm(`${r.id}: move the changed copy to backups and restore the original?`, opts))) return console.log('Nothing changed.');
      const s = snap.snapshotState(r.id); const from = path.join(snap.SNAP_DIR, r.id, s.current); const to = path.join(core.STATE_DIR, 'backups', `${r.id}-${short(s.current)}-${Date.now()}`);
      fs.mkdirSync(path.dirname(to), { recursive: true }); fs.renameSync(from, to);
      const x = await snap.syncSnapshot(r);
      if (!['synced', 'updated', 'up-to-date'].includes(x.result)) { fs.renameSync(to, from); throw new Error(`Could not restore ${r.id}: ${x.reason}. Your copy was put back.`); }
      return console.log(`${green('✓')} ${r.id} restored; your version is in ${to}`);
    }
    if (sub === 'restore' && v.ok && !args[1]) return console.log(`${r.id} is intact. To go back a version: sources rollback ${r.id}`);
    const sha = snap.rollback(r.id, args[1]);
    return console.log(`${green('✓')} ${r.id} is now at ${short(sha)}`);
  }
  if (sub === 'backup') {
    const to = path.resolve(args[0] || usage('sources backup <folder>'));
    if (fs.existsSync(to) && fs.readdirSync(to).length) throw new Error(`${to} is not empty`);
    if (!fs.existsSync(snap.SNAP_DIR)) throw new Error('There are no local copies to back up yet');
    fs.cpSync(snap.SNAP_DIR, to, { recursive: true });
    return console.log(`${green('✓')} copied to ${to}`);
  }
  if (sub === 'enable' || sub === 'disable') {
    const s = settings(); const set = new Set(s.disabled);
    for (const a of args.length ? args : usage(`sources ${sub} <id>`)) set[sub === 'disable' ? 'add' : 'delete'](findRecord(a).id);
    core.writeJSON(path.join(core.STATE_DIR, 'settings.json'), { ...s, disabled: [...set] });
    return console.log(`${green('✓')} disabled: ${[...set].join(', ') || 'none'}`);
  }
  if (sub === 'show') return console.log(JSON.stringify(findRecord(args[0] || usage('sources show <id>')), null, 2));
  if (sub === 'doctor') return cmdDoctor(opts);
  usage('sources [list|status|check|sync|diff|history|verify|rollback|restore|backup|enable|disable|show|doctor]');
}
function line(x) {
  const m = { synced: green('✓'), updated: green('✓'), 'up-to-date': '•', kept: yellow('!'), refused: red('✗'), failed: red('✗'), 'not-copied': dim('-') }[x.result];
  console.log(`  ${m} ${x.id} ${x.result}${x.files ? dim(` ${x.files} files, ${x.skills} skills`) : ''}${x.high ? yellow(` ${x.high} security finding(s)`) : ''}${x.warnings?.length ? yellow(` ${x.warnings.join('; ')}`) : ''}${x.reason ? dim(` ${redact(x.reason)}`) : ''}`);
}

// ---------- skills ----------
function parseSkill(spec) {
  const [src, name] = String(spec).split(':');
  const rec = findRecord(src);
  const all = snap.allLocalSkills().filter((s) => s.source === rec.id);
  if (!all.length) throw new Error(`No local copy of ${rec.id} yet. Run: one-click-ai-skills sources sync --only ${rec.id}`);
  if (!name) { if (all.length === 1) return { rec, skill: all[0] }; throw new Error(`${rec.id} has ${all.length} skills. Name one, for example ${rec.id}:${path.posix.basename(all[0].folder)}. List them with: skills list ${rec.id}`); }
  const skill = all.find((s) => s.name === name || path.posix.basename(s.folder) === name);
  if (!skill) throw new Error(`${rec.id} has no skill "${name}"`);
  return { rec, skill };
}
const skillName = (rec, s) => (s.folder === '.' ? rec.id : path.posix.basename(s.folder));
export async function cmdSkills(opts, { confirm, listInstalled }) {
  const [, sub = 'list', ...args] = opts._;
  if (sub === 'list') {
    if (!args.length) return listInstalled(opts);
    const rec = findRecord(args[0]);
    const list = snap.allLocalSkills().filter((s) => s.source === rec.id);
    return print(opts, list, () => { for (const s of list) console.log(`  ${s.name.padEnd(34)} ${dim(s.description.slice(0, 110))}${s.high ? yellow(' ! review') : ''}`); console.log(dim(`${list.length} skills in ${rec.id}`)); });
  }
  if (sub === 'search') {
    const { Index } = await import('./search.mjs');
    const all = snap.allLocalSkills(); const q = args.join(' ') || usage('skills search "<words>"');
    const idx = new Index(all.map((s, i) => ({ id: i, fields: [[s.name.replace(/[-_]/g, ' '), 3], [s.description, 1]] })));
    const hits = idx.search(q, { limit: 40 }).map((r) => all[r.id]).filter((s, i, a) => a.findIndex((x) => x.name === s.name) === i).slice(0, 12);
    return print(opts, hits, () => { if (!hits.length) console.log(all.length ? 'No local skill matches.' : 'No local copies yet. Run: one-click-ai-skills sources sync --all'); for (const s of hits) console.log(`  ${cyan(`${s.source}:${path.posix.basename(s.folder)}`)} ${s.description.slice(0, 120)}`); });
  }
  if (sub === 'install') {
    if (!args.length) usage('skills install <source>:<skill> [--agents claude,codex]');
    const ids = agentIds(opts);
    const out = [];
    for (const a of args) {
      const { rec, skill } = parseSkill(a);
      if (!snap.verifySnapshot(rec.id).ok && !(await confirm(`${rec.id}: the local copy was changed since download. Install it anyway?`, opts))) continue;
      if (skill.high && !opts.acceptRisk) { console.log(`${red('✗')} ${a}: ${skill.high} security finding(s). Read ${skill.file}, then repeat with --accept-risk`); for (const f of snap.currentManifest(rec.id).findings.filter((x) => x.severity === 'high' && x.file.startsWith(skill.folder === '.' ? '' : `${skill.folder}/`)).slice(0, 5)) console.log(dim(`    ${f.file}:${f.line} ${f.rule}: ${f.why}`)); process.exitCode = 1; continue; }
      const res = agents.syncSkill({ name: skillName(rec, skill), src: path.dirname(skill.file), owner: `src:${rec.id}`, sha: skill.sha, agents: ids });
      core.audit('skill-installed', { source: rec.id, skill: skill.name, results: res.map((r) => `${r.agent}:${r.result}`) });
      remember(`${rec.id}:${path.posix.basename(skill.folder)}`, true);
      out.push({ skill: a, results: res });
    }
    return print(opts, out, () => { for (const o of out) for (const r of o.results) console.log(`  ${['installed', 'updated', 'current', 'shared'].includes(r.result) ? green('✓') : yellow('!')} ${o.skill} → ${r.agent}: ${r.result}${r.detail ? dim(` (${r.detail})`) : ''}`); });
  }
  if (sub === 'sync') {
    const ids = agentIds(opts), list = readChosen(), out = [];
    for (const a of list) { try { const { rec, skill } = parseSkill(a); if (skill.high && !opts.acceptRisk) { out.push({ skill: a, results: [{ agent: '-', result: 'skipped', detail: 'security findings' }] }); continue; } out.push({ skill: a, results: agents.syncSkill({ name: skillName(rec, skill), src: path.dirname(skill.file), owner: `src:${rec.id}`, sha: skill.sha, agents: ids }) }); } catch (err) { out.push({ skill: a, results: [{ agent: '-', result: 'failed', detail: err.message }] }); } }
    return print(opts, out, () => { for (const o of out) console.log(`  ${o.skill}: ${o.results.map((r) => `${r.agent} ${r.result}`).join(', ')}`); console.log(dim(`${out.length} skill(s) chosen with "skills install"`)); });
  }
  if (sub === 'remove') {
    for (const a of args.length ? args : usage('skills remove <source>:<skill>')) {
      const [src, name] = a.split(':'); const rec = findRecord(src);
      const res = agents.removeSkill(name || rec.id, `src:${rec.id}`);
      if (!res.some((r) => r.result === 'kept')) remember(a, false);
      console.log(`  ${a}: ${res.map((r) => `${r.agent} ${r.result}${r.detail ? ` (${r.detail})` : ''}`).join(', ') || 'was not installed'}`);
    }
    return;
  }
  usage('skills [list [source] | search | install | sync | remove]');
}
const CHOSEN = () => path.join(core.STATE_DIR, 'chosen-skills.json');
const readChosen = () => core.readJSON(CHOSEN(), []);
const remember = (id, on) => { const s = new Set(readChosen()); s[on ? 'add' : 'delete'](id); core.writeJSON(CHOSEN(), [...s]); };
function agentIds(opts) {
  const want = opts.agents || opts.providers || agents.presentAgents();
  for (const a of want) if (!agents.AGENTS[a]) throw new Error(`Unknown agent "${a}". Known: ${Object.keys(agents.AGENTS).join(', ')}`);
  return want.length ? want : ['agents'];
}

// ---------- tools ----------
// Only plain package-manager commands are ever run. Piped scripts, clones and placeholders are shown, not run.
const RUNNABLE = /^(npm|npx|pip|pip3|uv|brew|cargo|pipx)$/;
export function parseInstall(command) {
  if (/[|;&`$<>\n\\]/.test(command.replace(/"[^"]*"/g, (m) => m.replace(/[\[\]]/g, '')))) return null;
  const args = [...command.matchAll(/"([^"]*)"|(\S+)/g)].map((m) => m[1] ?? m[2]);
  return RUNNABLE.test(args[0]) ? args : null;
}
export async function cmdTools(opts, { confirm }) {
  const [, sub = 'list', ...args] = opts._;
  const tools = loadUniversal().records.filter((r) => ['tool', 'agent', 'mcp', 'api'].includes(r.primary) || r.secondary.includes('tool'));
  const row = (r) => { const q = requirements(r); return { id: r.id, type: r.primary, pricing: r.pricing, installed: toolInstalled(r), missing: q.missing, command: r.install.command, purpose: r.purpose }; };
  if (sub === 'list' || sub === 'search') {
    const ids = sub === 'search' ? new Set(searchAll(args.join(' ') || usage('tools search "<words>"')).capabilities.flatMap((c) => c.sources.map((s) => s.id))) : null;
    const data = tools.filter((r) => !ids || ids.has(r.id)).map(row);
    return print(opts, data, () => table([['id', 'type', 'price', 'state', 'install'], ...data.map((d) => [d.id, d.type, d.pricing, d.installed ? 'installed' : d.missing.length ? `needs ${d.missing.join('+')}` : 'ready to install', d.command.slice(0, 80)])]));
  }
  if (sub === 'install') {
    for (const a of args.length ? args : usage('tools install <id>')) {
      const r = findRecord(a); const q = requirements(r);
      console.log(`${bold(r.name)}: ${r.purpose}\n  Price: ${r.pricing}. ${r.limitations}`);
      for (const x of q.runtimes) console.log(`  ${x.ok ? green('✓') : red('✗')} ${x.name}${x.ok ? '' : dim(` ${x.hint}`)}`);
      for (const x of q.apis) console.log(`  ${x.set ? green('✓') : x.required ? red('✗') : dim('○')} ${x.env} (${x.provider}, ${x.required ? 'required' : 'optional'})${x.set ? ' is set' : ''}`);
      const cmd = parseInstall(r.install.command);
      if (!cmd || !['tool', 'mcp'].includes(r.install.kind)) { console.log(`  Run this yourself after reading it: ${bold(r.install.command)}`); continue; }
      if (q.runtimes.some((x) => !x.ok)) { console.log(red('  Not installed: a required program is missing.')); process.exitCode = 1; continue; }
      if (!(await confirm(`  Run ${bold(cmd.join(' '))}?`, opts))) { console.log('  Skipped.'); continue; }
      const res = core.run(cmd[0], cmd.slice(1), { stdio: 'inherit', timeout: 900_000 });
      core.audit('tool-install', { id: r.id, command: cmd.join(' '), exit: res.status });
      if (res.status !== 0) { console.log(red(`  Failed with exit code ${res.status}`)); process.exitCode = 1; } else console.log(green('  Installed.'));
    }
    return;
  }
  usage('tools [list | search | install]');
}

// ---------- agents ----------
export function cmdAgents(opts, { installRouter }) {
  const sub = opts._[1] || 'list';
  if (sub === 'list' || sub === 'detect') {
    const data = agents.detectAgents().filter((a) => sub === 'list' || a.found);
    return print(opts, data, () => { table([['agent', 'found', 'program', 'skills', 'folder'], ...data.map((a) => [a.label, a.found ? 'yes' : 'no', a.program ? 'yes' : 'no', a.skills, a.skillsDir.replace(core.HOME, '~')])]); for (const a of data) if (a.note && a.found) console.log(dim(`  ${a.label}: ${a.note}`)); });
  }
  if (sub === 'sync') { const ids = agentIds(opts); const res = installRouter(ids); return print(opts, res, () => { for (const r of res) console.log(`  ${['conflict', 'failed'].includes(r.result) ? yellow('!') : green('✓')} ${r.agent}: ${r.result}${r.detail ? dim(` (${r.detail})`) : ''}`); }); }
  usage('agents [list | detect | sync]');
}

// ---------- mcp ----------
export async function cmdMcp(opts, { confirm }) {
  const [, sub = 'list', ...args] = opts._;
  const all = loadUniversal().records.flatMap((r) => r.mcpServers.map((s) => ({ rec: r, s })));
  if (sub === 'list') return print(opts, all.map(({ rec, s }) => ({ source: rec.id, ...s })), () => table([['source', 'server', 'runs', 'needs'], ...all.map(({ rec, s }) => [rec.id, s.name, s.transport === 'stdio' ? `${s.command} ${s.args.join(' ')}` : s.url, [s.auth === 'oauth' ? 'sign-in' : '', s.paid ? 'account or plan' : '', ...Object.values(s.headers || {})].filter(Boolean).join(', ') || 'nothing'])]));
  if (sub === 'configure' || sub === 'remove') {
    const hit = all.find(({ rec, s }) => rec.id === args[0] || s.name === args[0]) || usage(`mcp ${sub} <source> [--agents a,b]   (see: mcp list)`);
    const ids = agentIds(opts).filter((i) => agents.AGENTS[i].mcp);
    const { s, rec } = hit;
    if (sub === 'configure') {
      console.log(`${bold(s.name)} from ${rec.url}\n  ${s.transport === 'stdio' ? `Runs on this computer: ${s.command} ${s.args.join(' ')}` : `Sends requests to: ${s.url}`}\n  ${rec.limitations}`);
      for (const env of Object.values(s.headers || {})) console.log(`  Uses the variable ${env} (${process.env[env] ? 'set' : 'not set'}); its value is not written to any file.`);
      if (!(await confirm(`  Add it to ${ids.join(', ')}?`, opts))) return console.log('  Nothing changed.');
    }
    const res = ids.map((i) => agents.configureMcp(i, s, { remove: sub === 'remove' }));
    return print(opts, res, () => { for (const r of res) console.log(`  ${['configured', 'current', 'removed'].includes(r.result) ? green('✓') : yellow('!')} ${r.agent}: ${r.result}${r.detail ? dim(` (${r.detail})`) : ''}`); });
  }
  usage('mcp [list | configure | remove]');
}

// ---------- knowledge ----------
export function cmdKnowledge(opts) {
  const [, sub, ...args] = opts._; const cwd = opts.project ? path.resolve(opts.project) : process.cwd();
  if (sub === 'index') { const r = indexProject(cwd); return print(opts, r, () => console.log(`${r.files} files indexed: ${r.read} read, ${r.reused} unchanged, ${r.removed} removed${r.graphify && !r.graph ? dim('\nGraphify is installed; it gives a deeper graph: graphify .') : ''}`)); }
  if (sub === 'query') { const r = queryProject(args.join(' ') || usage('knowledge query "<question>"'), cwd); return print(opts, r, () => { for (const x of r.results) console.log(`  ${cyan(x.file)}${x.symbols.length ? `  ${x.symbols.map((s) => `${s.name}:${s.line}`).join(', ')}` : ''}`); if (!r.results.length) console.log('Nothing found.'); }); }
  if (sub === 'map') { const r = dependencyMap(cwd); return print(opts, r, () => { console.log(`${r.files} files, ${r.edges.length} internal links`); for (const [a, b] of r.edges.slice(0, 200)) console.log(`  ${a} → ${b}`); console.log(dim(r.note)); }); }
  usage('knowledge [index | query "<question>" | map] [--project <folder>]');
}

// ---------- doctor ----------
export function cmdDoctor(opts) {
  const { records } = loadUniversal();
  const errors = validateInventory();
  const local = records.filter((r) => snap.snapshotState(r.id).current);
  const bad = local.map((r) => ({ id: r.id, ...snap.verifySnapshot(r.id) })).filter((x) => !x.ok);
  const names = [...new Set(records.flatMap((r) => r.runtimes))].filter((n) => n !== 'linux').sort();
  const runtimes = names.map((n) => ({ name: n, ok: requirements({ runtimes: [n], apis: [] }).runtimes[0].ok }));
  const git = core.run('git', ['--version']);
  const [maj, min] = (git.stdout?.match(/(\d+)\.(\d+)/) || []).slice(1).map(Number);
  const gitOk = maj > 2 || (maj === 2 && min >= 29);
  const data = { ok: !errors.length && !bad.length && gitOk, node: process.version, git: git.stdout?.trim() || 'missing', registryErrors: errors, snapshots: local.length, damaged: bad.map((b) => ({ id: b.id, reason: b.reason })), agents: agents.presentAgents(), runtimes };
  if (!data.ok) process.exitCode = 1;
  print(opts, data, () => {
    const l = (ok, t) => console.log(`  ${ok ? green('✓') : red('✗')} ${t}`);
    l(!errors.length, `registry: ${records.length} sources${errors.length ? `, ${errors.length} error(s): ${errors[0]}` : ''}`);
    l(gitOk, `${data.git}${gitOk ? '' : ' (2.29 or newer is needed for local copies)'}`); l(true, `node ${data.node}`);
    l(!bad.length, `local copies: ${local.length}${bad.length ? `, changed or damaged: ${bad.map((b) => b.id).join(', ')}` : local.length ? ', all verified' : ' (get them with: sources sync --all)'}`);
    l(data.agents.length > 0, `agents: ${data.agents.join(', ') || 'none found'}`);
    console.log(dim(`  programs: ${runtimes.map((r) => `${r.name} ${r.ok ? 'yes' : 'no'}`).join(', ')}`));
  });
}
export { identity };
