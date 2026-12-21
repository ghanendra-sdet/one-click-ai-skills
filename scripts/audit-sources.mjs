#!/usr/bin/env node
// Maintainer tool: read every repo in inventory/sources.json through the GitHub API and
// write what was actually found to inventory/upstream.json. Raw READMEs/manifests go to
// .audit-cache/ (gitignored) so a person or agent can inspect them.
// Usage: node scripts/audit-sources.mjs [--only owner/repo]   Needs `gh` logged in.
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const exec = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = path.join(ROOT, '.audit-cache');
const OUT = path.join(ROOT, 'inventory', 'upstream.json');
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].toLowerCase() : null;

async function api(route, { raw = false } = {}) {
  for (let i = 1; ; i++) {
    try {
      const args = ['api', route, ...(raw ? ['-H', 'Accept: application/vnd.github.raw'] : [])];
      const { stdout } = await exec('gh', args, { maxBuffer: 1 << 28, timeout: 90_000 });
      return raw ? stdout : JSON.parse(stdout);
    } catch (err) {
      const text = `${err.stderr || ''}${err.stdout || ''}`;
      const m = text.match(/HTTP (\d+)/);
      if (m && ['404', '409', '451'].includes(m[1])) return { httpError: Number(m[1]) };
      if (i >= 4) throw new Error(`${route}: ${text.slice(0, 200) || err.message}`);
      await new Promise((r) => setTimeout(r, 1500 * i));
    }
  }
}

const MANIFESTS = ['package.json', 'pyproject.toml', 'requirements.txt', 'Cargo.toml', 'go.mod', 'Dockerfile', 'docker-compose.yml', 'docker-compose.yaml', '.mcp.json', 'gemini-extension.json', '.claude-plugin/plugin.json', '.claude-plugin/marketplace.json', '.env.example', '.env.template', 'server.json'];
const ENV_RE = /\b[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*_(?:API_KEY|API_TOKEN|TOKEN|SECRET|SECRET_KEY|ACCESS_KEY|PROJECT_ID|LOGIN|PASSWORD)\b/g;

async function audit(url, n) {
  const slug = url.replace('https://github.com/', '');
  const base = { n, url, checkedAt: new Date().toISOString() };
  const meta = await api(`repos/${slug}`);
  if (meta.httpError) return { ...base, status: 'unavailable', httpError: meta.httpError };
  const dir = path.join(CACHE, String(n).padStart(4, '0'));
  fs.mkdirSync(dir, { recursive: true });
  const full = meta.full_name;
  const [release, commit, tree, readme, lic] = await Promise.all([
    api(`repos/${full}/releases/latest`), api(`repos/${full}/commits/${encodeURIComponent(meta.default_branch)}`),
    api(`repos/${full}/git/trees/${encodeURIComponent(meta.default_branch)}?recursive=1`),
    api(`repos/${full}/readme`, { raw: true }), api(`repos/${full}/license`),
  ]);
  const files = (tree.tree || []).filter((f) => f.type === 'blob');
  const paths = files.map((f) => f.path);
  if (typeof readme === 'string') fs.writeFileSync(path.join(dir, 'README.md'), readme);
  fs.writeFileSync(path.join(dir, 'tree.txt'), paths.join('\n'));
  const licFiles = paths.filter((p) => /^(licen[cs]e|copying|notice)[^/]*$/i.test(p));
  for (const l of licFiles) {
    const t = await api(`repos/${full}/contents/${encodeURIComponent(l)}`, { raw: true });
    if (typeof t === 'string') fs.writeFileSync(path.join(dir, l), t);
  }
  let envText = typeof readme === 'string' ? readme : '';
  const manifests = MANIFESTS.filter((m) => paths.includes(m));
  for (const m of manifests) {
    const t = await api(`repos/${full}/contents/${m}`, { raw: true });
    if (typeof t === 'string') { fs.writeFileSync(path.join(dir, m.replaceAll('/', '__')), t); envText += `\n${t}`; }
  }
  const skillFiles = paths.filter((p) => /(^|\/)SKILL\.md$/.test(p));
  return {
    ...base,
    status: meta.archived ? 'archived' : 'active',
    fullName: full,
    renamedFrom: full.toLowerCase() === slug.toLowerCase() ? null : slug,
    fork: meta.fork, parent: meta.parent?.full_name ?? null,
    githubDescription: meta.description, topics: meta.topics, language: meta.language, homepage: meta.homepage || null,
    stars: meta.stargazers_count, pushedAt: meta.pushed_at, sizeKB: meta.size,
    defaultBranch: meta.default_branch, headSha: commit.sha ?? null, headDate: commit.commit?.committer?.date ?? null,
    latestRelease: release.httpError ? null : { tag: release.tag_name, publishedAt: release.published_at },
    licenseDetected: lic.httpError ? null : lic.license?.spdx_id ?? null,
    licenseFiles: licFiles,
    tree: { files: files.length, bytes: files.reduce((s, f) => s + (f.size || 0), 0), truncated: Boolean(tree.truncated), topLevel: [...new Set((tree.tree || []).map((f) => f.path.split('/')[0]))].slice(0, 60) },
    skillFiles: skillFiles.length, skillSample: skillFiles.slice(0, 12), skillRoots: rootsOf(skillFiles),
    commandFiles: paths.filter((p) => /(^|\/)commands\/.+\.(md|toml)$/.test(p)).length,
    agentFiles: paths.filter((p) => /(^|\/)agents\/[^/]+\.md$/.test(p)).length,
    manifests, envVars: [...new Set(envText.match(ENV_RE) || [])].slice(0, 40),
  };
}
function rootsOf(files) {
  const m = {};
  for (const f of files) { const k = f.split('/').slice(0, -2).join('/') || '.'; m[k] = (m[k] || 0) + 1; }
  return Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 12));
}

const sources = JSON.parse(fs.readFileSync(path.join(ROOT, 'inventory', 'sources.json'), 'utf8')).sources;
const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')).repositories : [];
const results = new Map(prev.map((r) => [r.n, r]));
const jobs = sources.map((url, i) => ({ url, n: i + 1 })).filter((j) => !only || j.url.toLowerCase().endsWith(only));
let failed = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let j; (j = jobs.shift());) {
    try { const r = await audit(j.url, j.n); results.set(j.n, r); console.log(`${String(j.n).padStart(2)} ${r.status} ${j.url}`); }
    catch (err) { failed++; console.error(`${j.n} FAILED ${j.url}: ${err.message}`); }
  }
}));
fs.writeFileSync(OUT, JSON.stringify({ generatedBy: 'scripts/audit-sources.mjs', repositories: [...results.values()].sort((a, b) => a.n - b.n) }, null, 1) + '\n');
console.log(`${results.size}/${sources.length} recorded, ${failed} failed`);
if (failed) process.exitCode = 1;
