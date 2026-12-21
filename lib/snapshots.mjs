// Local, verified copies of eligible sources.
//   snapshots/<id>/<sha>/files/...      the preserved files
//   snapshots/<id>/<sha>/manifest.json  commit, licence, sha256 of every file, scan findings
//   snapshots/<id>/<sha>/skills.json    searchable index of the skills inside
//   snapshots/<id>/state.json           which snapshot is current, and the history
// A snapshot is built in a temporary folder and only becomes current after it has been verified.
import fs from 'node:fs';
import path from 'node:path';
import { STATE_DIR, readJSON, writeJSON, sha256, isSafeRelative, walk, execP, audit, frontmatter, short } from './core.mjs';
import { licenceGate, identifyLicence } from './licence.mjs';
import { scanText, isText } from './scan.mjs';

export const SNAP_DIR = path.join(STATE_DIR, 'snapshots');
const KEEP = 3;
const MAX_FILE = 1024 * 1024;
const SKIP_EXT = /\.(png|jpe?g|gif|webp|avif|ico|bmp|tiff?|psd|mp4|mov|webm|avi|mkv|mp3|wav|ogg|flac|m4a|woff2?|ttf|otf|eot|zip|gz|tgz|bz2|xz|7z|rar|jar|war|exe|dll|so|dylib|bin|dat|wasm|onnx|pt|pth|h5|safetensors|parquet|sqlite3?|db|pdf|pptx?|docx?|xlsx?|glb|gltf|hdr|exr|lockb|map|min\.js|pyc)$/i;
const ALWAYS = /^(readme(\.[a-z-]+)?\.(md|rst|txt)|readme|licen[cs]e[^/]*|copying[^/]*|notice[^/]*|package\.json|pyproject\.toml|requirements\.txt|cargo\.toml|go\.mod|server\.json|gemini-extension\.json|\.mcp\.json|\.env\.example|docker-compose\.ya?ml|\.claude-plugin\/(plugin|marketplace)\.json|(install|setup|agents)\.md)$/i;
const LICENCE_FILE = /^(licen[cs]e|copying)([-.][^/]*)?$/i;
const NEVER = /(^|\/)(node_modules|\.git|\.next|__pycache__|\.venv|venv)\//;
const GENERATED = /(^|\/)(dist|build|target)\//; // skipped, unless a skill lives there

export const remoteOf = (rec) => process.env.OCAS_REMOTE_BASE ? `${process.env.OCAS_REMOTE_BASE}/${rec.id}` : `${rec.url}.git`;
const dirOf = (id, sha = '') => path.join(SNAP_DIR, id, sha);
const stateFile = (id) => path.join(SNAP_DIR, id, 'state.json');
export const snapshotState = (id) => readJSON(stateFile(id), { current: null, history: [] });
export const currentManifest = (id) => { const s = snapshotState(id); return s.current ? readJSON(path.join(dirOf(id, s.current), 'manifest.json'), null) : null; };
export const filesDir = (id, sha = snapshotState(id).current) => path.join(dirOf(id, sha), 'files');

// Which files of the tree are preserved. Pure, so it can be tested on hostile input.
export function selectFiles(entries, rec) {
  const { mode, include, perFolderLicence } = rec.preservation;
  if (mode === 'metadata') return [];
  const clean = entries.filter((e) => e.mode !== '120000' && e.mode !== '160000' && isSafeRelative(e.path) && !NEVER.test(e.path) && !SKIP_EXT.test(e.path) && !/^\.env(\.local|\.production)?$/.test(e.path));
  const inside = (p, inc) => inc === '*' || p === inc || p.startsWith(`${inc}/`);
  const skillDirs = new Set(clean.filter((e) => /(^|\/)SKILL\.md$/.test(e.path)).map((e) => path.posix.dirname(e.path)));
  const licensed = new Set(clean.filter((e) => LICENCE_FILE.test(path.posix.basename(e.path))).map((e) => path.posix.dirname(e.path)));
  const under = (p, set) => { for (let d = path.posix.dirname(p); ; d = path.posix.dirname(d)) { if (set.has(d)) return true; if (d === '.' || d === '/') return false; } };
  const generated = (p) => GENERATED.test(p) && !under(p, skillDirs);
  const seen = new Set(); // macOS and Windows treat "A" and "a" as the same file
  return clean.filter((e) => {
    if (generated(e.path)) return false;
    let keep = ALWAYS.test(e.path);
    if (!keep) {
      if (/(^|\/)ee\//.test(e.path)) return false; // enterprise folders carry their own licence
      if (mode === 'source' && !include.length) keep = true;
      else if (include.some((i) => inside(e.path, i))) keep = mode === 'skills' && include.includes('*') ? under(e.path, skillDirs) : true;
    }
    if (keep && perFolderLicence && !ALWAYS.test(e.path)) { licensed.delete('.'); keep = under(e.path, licensed); }
    const low = e.path.toLowerCase();
    if (!keep || seen.has(low)) return false;
    seen.add(low);
    return true;
  }).map((e) => e.path);
}

const GIT_ENV = { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_LFS_SKIP_SMUDGE: '1' };
// Hooks and symlinks are switched off: checking out untrusted files must not run or redirect anything.
const SAFE = ['-c', 'core.hooksPath=/dev/null', '-c', 'core.symlinks=false', '-c', 'core.autocrlf=false', '-c', 'core.protectNTFS=true', '-c', 'gc.auto=0'];
async function git(args, { input, timeout = 240_000, cwd } = {}) {
  const p = execP('git', [...SAFE, ...args], { env: GIT_ENV, maxBuffer: 1 << 28, timeout, cwd });
  if (input !== undefined) p.child.stdin.end(input);
  return (await p).stdout;
}

// Newest commit and default branch upstream. null = could not be reached.
export async function remoteInfo(rec, attempts = 2) {
  try {
    const out = await git(['ls-remote', '--symref', remoteOf(rec), 'HEAD'], { timeout: 45_000 });
    return { sha: out.match(/^([0-9a-f]{40})\s+HEAD$/m)?.[1] ?? null, branch: out.match(/^ref: refs\/heads\/(\S+)\s+HEAD$/m)?.[1] ?? null };
  } catch { return attempts > 1 ? remoteInfo(rec, attempts - 1) : null; }
}

function indexSkills(filesRoot, files, findings) {
  return files.filter((f) => /(^|\/)SKILL\.md$/.test(f)).map((f) => {
    const fm = frontmatter(fs.readFileSync(path.join(filesRoot, f), 'utf8'));
    const dir = path.posix.dirname(f);
    const mine = findings.filter((x) => dir === '.' || x.file.startsWith(`${dir}/`));
    return { name: fm.name || path.posix.basename(dir), folder: dir, path: f, description: (fm.description || '').slice(0, 600), high: mine.filter((x) => x.severity === 'high').length, warn: mine.filter((x) => x.severity === 'warn').length };
  });
}

export function verifySnapshot(id, sha = snapshotState(id).current) {
  if (!sha) return { ok: false, missing: [], changed: [], extra: [], reason: 'no local snapshot' };
  const man = readJSON(path.join(dirOf(id, sha), 'manifest.json'), null);
  if (!man) return { ok: false, missing: [], changed: [], extra: [], reason: 'manifest is missing or broken' };
  const root = filesDir(id, sha);
  const res = { missing: [], changed: [], extra: [] };
  const known = new Map(man.files.map((f) => [f.path, f]));
  for (const f of man.files) {
    try { if (sha256(fs.readFileSync(path.join(root, f.path))) !== f.sha256) res.changed.push(f.path); } catch { res.missing.push(f.path); }
  }
  if (fs.existsSync(root)) for (const rel of walk(root)) if (!known.has(rel) && !rel.endsWith('.DS_Store')) res.extra.push(rel);
  const ok = !res.missing.length && !res.changed.length && !res.extra.length;
  return { ok, ...res, files: man.files.length, reason: ok ? 'verified' : 'files differ from the recorded checksums' };
}

export async function syncSnapshot(rec, { latest = false, acceptLicence = false } = {}) {
  const gate = licenceGate(rec.license);
  if (!gate.eligible || rec.preservation.mode === 'metadata') return { id: rec.id, result: 'not-copied', reason: rec.preservation.reason };
  const state = snapshotState(rec.id);
  let sha = rec.upstream.headSha;
  if (latest) {
    const remote = await remoteInfo(rec);
    if (!remote?.sha) return { id: rec.id, result: state.current ? 'kept' : 'failed', reason: 'Upstream cannot be reached', current: state.current };
    sha = remote.sha;
  } else if (state.current) sha = state.current; // a plain sync never moves an existing snapshot
  if (state.current === sha) {
    const v = verifySnapshot(rec.id);
    if (v.ok) return { id: rec.id, result: 'up-to-date', current: sha };
    if (v.changed.length || v.extra.length) return { id: rec.id, result: 'kept', reason: `You changed ${v.changed.length + v.extra.length} file(s) in this snapshot; they were left alone`, current: sha };
  }
  const base = path.join(SNAP_DIR, rec.id);
  fs.mkdirSync(base, { recursive: true });
  // Clear what an interrupted run left behind (older than an hour, so a parallel run is safe).
  for (const d of fs.readdirSync(base)) if (d.startsWith('.tmp-') && Date.now() - fs.statSync(path.join(base, d)).mtimeMs > 3_600_000) fs.rmSync(path.join(base, d), { recursive: true, force: true });
  const tmp = fs.mkdtempSync(path.join(base, '.tmp-'));
  try {
    const repo = path.join(tmp, 'files');
    await git(['init', '-q', repo]);
    await git(['-C', repo, 'remote', 'add', 'origin', remoteOf(rec)]);
    await git(['-C', repo, 'config', 'remote.origin.promisor', 'true']);
    await git(['-C', repo, 'config', 'remote.origin.partialclonefilter', 'blob:none']);
    await git(['-C', repo, 'fetch', '-q', '--depth', '1', '--no-tags', '--filter=blob:none', 'origin', sha]);
    const entries = (await git(['-C', repo, 'ls-tree', '-r', '-z', sha])).split('\0').filter(Boolean).map((l) => { const [meta, p] = [l.slice(0, l.indexOf('\t')), l.slice(l.indexOf('\t') + 1)]; return { mode: meta.split(' ')[0], oid: meta.split(' ')[2], path: p }; });
    const wanted = selectFiles(entries, rec);
    if (!wanted.length) throw new Error('nothing to preserve was found upstream');
    // Ask for all needed files in one request; otherwise git downloads them one at a time.
    const chosen = new Set(wanted);
    const oids = [...new Set(entries.filter((e) => chosen.has(e.path)).map((e) => e.oid))];
    await git(['-C', repo, '-c', 'fetch.negotiationAlgorithm=noop', 'fetch', '-q', '--no-tags', '--no-write-fetch-head', '--filter=blob:none', '--stdin', 'origin'], { input: `${oids.join('\n')}\n` });
    await git(['-C', repo, '--literal-pathspecs', 'checkout', '-q', sha, '--pathspec-from-file=-', '--pathspec-file-nul'], { input: wanted.join('\0') });
    fs.rmSync(path.join(repo, '.git'), { recursive: true, force: true });

    const files = [], findings = [], tooBig = [];
    for (const rel of wanted) {
      const p = path.join(repo, rel);
      const st = fs.lstatSync(p, { throwIfNoEntry: false });
      if (!st?.isFile()) throw new Error(`incomplete download: ${rel}`);
      if (st.size > MAX_FILE) { fs.rmSync(p); tooBig.push(rel); continue; }
      const buf = fs.readFileSync(p);
      files.push({ path: rel, sha256: sha256(buf), bytes: buf.length });
      if (isText(rel)) findings.push(...scanText(rel, buf.toString('utf8')));
    }
    const licences = files.filter((f) => LICENCE_FILE.test(path.posix.basename(f.path)) && !f.path.includes('/'));
    if (!licences.length && !rec.preservation.perFolderLicence) return { id: rec.id, result: 'refused', reason: 'The licence file is missing upstream; kept what was there', current: state.current };
    const found = licences.map((f) => identifyLicence(fs.readFileSync(path.join(repo, f.path), 'utf8')));
    const expected = rec.license.spdx.split(' AND ');
    if (licences.length && !found.includes('MULTIPLE') && !found.some((x) => expected.includes(x)) && !acceptLicence) {
      return { id: rec.id, result: 'refused', reason: `Licence changed or not recognised: expected ${rec.license.spdx}, found ${found.join(', ')}. Review it, then use --accept-licence`, current: state.current };
    }
    const skills = indexSkills(repo, files.map((f) => f.path), findings);
    const prev = currentManifest(rec.id);
    const warnings = [];
    if (prev?.skillCount && skills.length < prev.skillCount / 2) warnings.push(`skills dropped from ${prev.skillCount} to ${skills.length}`);
    writeJSON(path.join(tmp, 'manifest.json'), { id: rec.id, source: rec.url, sha, tier: rec.preservation.tier, license: rec.license.spdx, licenceFiles: licences.map((f) => f.path), syncedAt: new Date().toISOString(), skillCount: skills.length, skippedLarge: tooBig, findings: findings.slice(0, 500), warnings, files });
    writeJSON(path.join(tmp, 'skills.json'), skills);
    const dest = dirOf(rec.id, sha);
    if (fs.existsSync(dest)) fs.rmSync(dest, { recursive: true, force: true }); // only reached when it failed verification without user edits
    fs.renameSync(tmp, dest);
    const v = verifySnapshot(rec.id, sha);
    if (!v.ok) { fs.rmSync(dest, { recursive: true, force: true }); throw new Error('checksum verification failed after download'); }
    promote(rec.id, sha, 'synced');
    return { id: rec.id, result: state.current && state.current !== sha ? 'updated' : 'synced', from: state.current, current: sha, files: files.length, skills: skills.length, high: findings.filter((f) => f.severity === 'high').length, warnings };
  } catch (err) {
    const reason = String(err.stderr || err.message).trim().split('\n').pop().slice(0, 200);
    audit('snapshot-failed', { id: rec.id, sha, reason });
    return { id: rec.id, result: state.current ? 'kept' : 'failed', reason, current: state.current };
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

function promote(id, sha, action) {
  const s = snapshotState(id);
  s.current = sha;
  s.history.push({ sha, at: new Date().toISOString(), action });
  writeJSON(stateFile(id), s);
  audit(`snapshot-${action}`, { id, sha });
  // Keep the newest few. A snapshot the user edited is never removed.
  const order = [...new Set(s.history.map((h) => h.sha).reverse())];
  for (const old of order.slice(KEEP)) if (old !== s.current && fs.existsSync(dirOf(id, old)) && verifySnapshot(id, old).ok) fs.rmSync(dirOf(id, old), { recursive: true, force: true });
}

export function availableSnapshots(id) {
  const base = path.join(SNAP_DIR, id);
  return fs.existsSync(base) ? fs.readdirSync(base).filter((d) => /^[0-9a-f]{40}$/.test(d)) : [];
}

export function rollback(id, to) {
  const s = snapshotState(id);
  const have = availableSnapshots(id);
  const target = to ? have.find((h) => h.startsWith(to)) : [...new Set(s.history.map((h) => h.sha).reverse())].find((h) => h !== s.current && have.includes(h));
  if (!target) throw new Error(`No earlier snapshot of ${id} to go back to`);
  const v = verifySnapshot(id, target);
  if (!v.ok) throw new Error(`Snapshot ${short(target)} of ${id} is damaged (${v.reason}); it was not restored`);
  promote(id, target, 'rolled-back');
  return target;
}

export function diffSnapshots(id, a, b) {
  const load = (sha) => new Map((readJSON(path.join(dirOf(id, sha), 'manifest.json'), null)?.files ?? []).map((f) => [f.path, f.sha256]));
  const [x, y] = [load(a), load(b)];
  return { added: [...y.keys()].filter((k) => !x.has(k)), removed: [...x.keys()].filter((k) => !y.has(k)), changed: [...y.keys()].filter((k) => x.has(k) && x.get(k) !== y.get(k)) };
}

// Compare recorded, local and upstream versions without changing anything.
export async function checkSource(rec) {
  const local = snapshotState(rec.id).current;
  const remote = await remoteInfo(rec);
  const base = { id: rec.id, pinned: rec.upstream.headSha, release: rec.upstream.latestRelease?.tag ?? null, local, upstream: remote?.sha ?? null };
  if (!remote?.sha) return { ...base, state: local ? 'unreachable-using-local' : 'unreachable' };
  const notes = [];
  if (remote.branch && rec.upstream.defaultBranch && remote.branch !== rec.upstream.defaultBranch) notes.push(`default branch is now ${remote.branch}`);
  const ref = local || rec.upstream.headSha;
  return { ...base, state: remote.sha === ref ? 'current' : 'new-commits', notes };
}

export function allLocalSkills() {
  if (!fs.existsSync(SNAP_DIR)) return [];
  const out = [];
  for (const id of fs.readdirSync(SNAP_DIR)) {
    const sha = snapshotState(id).current;
    if (!sha) continue;
    for (const s of readJSON(path.join(dirOf(id, sha), 'skills.json'), [])) out.push({ ...s, source: id, sha, file: path.join(filesDir(id, sha), s.path) });
  }
  return out;
}
