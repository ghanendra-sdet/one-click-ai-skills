// Shared paths, file helpers, process helpers and the audit log. No dependencies.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync, execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HOME = os.homedir();
export const STATE_DIR = process.env.ONE_CLICK_AI_SKILLS_HOME || path.join(HOME, '.one-click-ai-skills');
export const MARKER = '.one-click-ai-skills.json';

export function readJSON(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}
// Write to a temporary file and rename it, so a crash never leaves half a file.
export function writeFileAtomic(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${crypto.randomBytes(3).toString('hex')}.tmp`;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
}
export const writeJSON = (file, data) => writeFileAtomic(file, JSON.stringify(data, null, 2) + '\n');

export const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

// True when rel stays inside a base folder: no absolute path, no "..", no control characters.
export function isSafeRelative(rel) {
  if (typeof rel !== 'string' || !rel || rel.length > 1024) return false;
  if (/[\0-\x1f\\]/.test(rel) || path.posix.isAbsolute(rel) || /^[A-Za-z]:/.test(rel)) return false;
  return !rel.split('/').some((s) => s === '' || s === '.' || s === '..' || s.toLowerCase() === '.git');
}

export function* walk(dir, base = dir) {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) yield* walk(p, base);
    else yield path.relative(base, p).split(path.sep).join('/');
  }
}
// One hash for a whole folder; our own marker file is left out.
export function hashDir(dir) {
  const h = crypto.createHash('sha256');
  for (const rel of [...walk(dir)].filter((r) => r !== MARKER && !r.endsWith('.DS_Store')).sort()) {
    const p = path.join(dir, rel);
    const st = fs.lstatSync(p);
    h.update(`${rel}\0`).update(st.isSymbolicLink() ? fs.readlinkSync(p) : fs.readFileSync(p)).update('\0');
  }
  return h.digest('hex');
}

export function which(cmd) {
  if (!/^[\w.+-]+$/.test(cmd)) return null;
  const exts = process.platform === 'win32' ? ['.exe', '.cmd', '.bat', ''] : [''];
  for (const dir of (process.env.PATH || '').split(path.delimiter)) for (const e of exts) {
    const p = path.join(dir, cmd + e);
    try { if (fs.statSync(p).isFile()) { fs.accessSync(p, fs.constants.X_OK); return p; } } catch { /* next */ }
  }
  return null;
}
export const run = (cmd, args, opts = {}) => spawnSync(cmd, args, { encoding: 'utf8', timeout: 60_000, ...opts });
export const execP = promisify(execFile);

// Append-only record of everything that changed local state. Never contains secrets.
export function audit(action, detail = {}) {
  fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.appendFileSync(path.join(STATE_DIR, 'audit.log'), JSON.stringify({ at: new Date().toISOString(), action, ...detail }) + '\n');
}

export async function pool(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) { const i = next++; out[i] = await fn(items[i], i); }
  }));
  return out;
}

export function frontmatter(text) {
  const m = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const out = {};
  const lines = m[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if (/^[>|][-+]?$/.test(val) || val === '') {
      const parts = [];
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) parts.push(lines[++i].trim());
      val = parts.join(' ');
    }
    out[kv[1]] = val.replace(/^["']|["']$/g, '').replace(/\s+/g, ' ');
  }
  return out;
}

const c = (code) => (s) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : String(s));
export const bold = c(1), dim = c(2), green = c(32), yellow = c(33), red = c(31), cyan = c(36);
export const short = (sha) => (sha ? sha.slice(0, 7) : '-------');
