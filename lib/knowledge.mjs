// A small per-project index: files, symbols, imports and headings, with line numbers.
// Each project has its own folder; only changed files are read again; stale answers are dropped.
import fs from 'node:fs';
import path from 'node:path';
import { STATE_DIR, readJSON, writeJSON, sha256, which } from './core.mjs';
import { Index } from './search.mjs';

const CODE = /\.(m?[jt]sx?|cjs|py|go|rs|java|kt|php|rb|cs|swift|vue|svelte)$/i, DOCS = /\.(md|mdx|rst|txt)$/i;
const SKIP = new Set(['node_modules', 'dist', 'build', 'target', 'vendor', 'venv', '__pycache__', 'coverage', 'graphify-out']);
const SECRET_FILE = /(^|\/)(\.env|.*\.pem|.*\.key|id_rsa|credentials)/i;
const SYMBOL = /^\s*(?:export\s+)?(?:default\s+)?(?:pub\s+)?(?:(?:public|private|protected|static|abstract|async)\s+)*(?:function\*?|class|interface|type|enum|def|func|fn|struct|trait|const|let)\s+(?:\([^)]*\)\s*)?([A-Za-z_$][\w$]*)/;
const IMPORT = /(?:from\s+|require\(\s*|import\s+|import\(\s*)["']([^"']+)["']|^\s*(?:from\s+([\w.]+)\s+import|import\s+([\w.]+)\s*$)/;

export const projectKey = (cwd) => `${path.basename(cwd).replace(/[^\w.-]/g, '_')}-${sha256(fs.realpathSync(cwd)).slice(0, 12)}`;
const fileOf = (cwd) => path.join(STATE_DIR, 'knowledge', `${projectKey(cwd)}.json`);

function* sourceFiles(cwd, max = 20_000) {
  const queue = [''];
  let n = 0;
  while (queue.length) {
    const rel = queue.shift();
    let list;
    try { list = fs.readdirSync(path.join(cwd, rel), { withFileTypes: true }); } catch { continue; }
    for (const d of list) {
      const r = rel ? `${rel}/${d.name}` : d.name;
      if (d.isDirectory()) { if (!SKIP.has(d.name) && !d.name.startsWith('.')) queue.push(r); } else if (d.isFile() && (CODE.test(r) || DOCS.test(r)) && !SECRET_FILE.test(r)) { if (++n > max) return; yield r; }
    }
  }
}
function parse(rel, text) {
  const symbols = [], imports = [];
  text.split('\n').forEach((line, i) => {
    if (line.length > 400) return;
    if (DOCS.test(rel)) { const h = line.match(/^#{1,4}\s+(.+)/); if (h) symbols.push([h[1].slice(0, 120), i + 1]); return; }
    const s = line.match(SYMBOL); if (s && !/^\s{8,}/.test(line)) symbols.push([s[1], i + 1]);
    const m = line.match(IMPORT); if (m) imports.push(m[1] || m[2] || m[3]);
  });
  return { symbols: symbols.slice(0, 400), imports: [...new Set(imports)].slice(0, 200) };
}
export function indexProject(cwd = process.cwd()) {
  const prev = readJSON(fileOf(cwd), { files: {} }).files;
  const files = {};
  const stats = { files: 0, read: 0, reused: 0, removed: 0 };
  for (const rel of sourceFiles(cwd)) {
    const st = fs.statSync(path.join(cwd, rel));
    if (st.size > 512 * 1024) continue;
    stats.files++;
    const old = prev[rel];
    if (old && old.size === st.size && old.mtime === st.mtimeMs) { files[rel] = old; stats.reused++; continue; }
    files[rel] = { size: st.size, mtime: st.mtimeMs, ...parse(rel, fs.readFileSync(path.join(cwd, rel), 'utf8')) };
    stats.read++;
  }
  stats.removed = Object.keys(prev).filter((k) => !files[k]).length;
  writeJSON(fileOf(cwd), { project: cwd, indexedAt: new Date().toISOString(), files });
  return { ...stats, graphify: Boolean(which('graphify')), graph: fs.existsSync(path.join(cwd, 'graphify-out')) };
}
export function queryProject(text, cwd = process.cwd(), { limit = 8 } = {}) {
  const refreshed = indexProject(cwd); // cheap: unchanged files are not read again
  const { files } = readJSON(fileOf(cwd), { files: {} });
  const split = (s) => s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_/.-]/g, ' ');
  const idx = new Index(Object.entries(files).map(([rel, f]) => ({ id: rel, fields: [[split(rel), 3], [f.symbols.map((s) => split(s[0])).join(' '), 1], [f.imports.map(split).join(' '), 0.3]] })));
  const want = text.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
  return { refreshed, results: idx.search(text, { limit }).map((r) => ({ file: r.id, score: +r.score.toFixed(1), symbols: files[r.id].symbols.filter(([s]) => want.some((w) => s.toLowerCase().includes(w))).slice(0, 5).map(([name, line]) => ({ name, line })), imports: files[r.id].imports.slice(0, 8) })) };
}
export function dependencyMap(cwd = process.cwd()) {
  indexProject(cwd);
  const { files } = readJSON(fileOf(cwd), { files: {} });
  const names = new Set(Object.keys(files));
  const resolve = (from, imp) => {
    if (!imp.startsWith('.')) return null;
    const base = path.posix.normalize(path.posix.join(path.posix.dirname(from), imp));
    return [base, ...['.ts', '.tsx', '.js', '.jsx', '.mjs', '.vue', '/index.ts', '/index.js'].map((e) => base + e), base.replace(/\.js$/, '.ts')].find((c) => names.has(c)) ?? null;
  };
  const edges = [], external = {};
  for (const [f, d] of Object.entries(files)) for (const i of d.imports) { const t = resolve(f, i); if (t) edges.push([f, t]); else if (!i.startsWith('.')) external[i] = (external[i] || 0) + 1; }
  return { files: names.size, edges, external, note: 'Relative imports only. Edges are read from import lines, not inferred.' };
}
