// Read-only look at the current project: languages, frameworks, test tools, MCP servers.
import fs from 'node:fs';
import path from 'node:path';
import { readJSON } from './core.mjs';

const LANG = { ts: 'typescript', tsx: 'typescript', js: 'javascript', jsx: 'javascript', mjs: 'javascript', py: 'python', go: 'go', rs: 'rust', java: 'java', kt: 'kotlin', swift: 'swift', php: 'php', rb: 'ruby', cs: 'csharp', cpp: 'cpp', c: 'c', dart: 'dart', vue: 'vue', svelte: 'svelte' };
const SKIP = new Set(['node_modules', 'dist', 'build', 'target', 'vendor', 'venv', '__pycache__', 'coverage']);
const DEPS = { frameworks: ['react', 'next', 'vue', 'nuxt', 'svelte', '@angular/core', 'express', 'fastify', '@nestjs/core', 'astro', 'react-native', 'expo', 'electron', 'django', 'flask', 'fastapi', 'streamlit', 'laravel/framework', 'spring-boot', 'gin-gonic/gin'],
  tests: ['@playwright/test', 'playwright', 'cypress', 'jest', 'vitest', 'mocha', 'pytest', 'selenium', 'appium', 'webdriverio', 'testng', 'junit', 'k6', 'pytest-playwright'] };

export function inspectProject(cwd = process.cwd(), { maxFiles = 4000 } = {}) {
  const counts = {}, found = new Set();
  let files = 0;
  const queue = [[cwd, 0]];
  while (queue.length && files < maxFiles) {
    const [dir, depth] = queue.shift();
    let list;
    try { list = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
    for (const d of list) {
      if (d.isDirectory()) { if (depth < 6 && !SKIP.has(d.name) && !d.name.startsWith('.')) queue.push([path.join(dir, d.name), depth + 1]); if (d.name === 'android' || d.name === 'ios') found.add(d.name); continue; }
      if (++files > maxFiles) break;
      const l = LANG[d.name.split('.').pop().toLowerCase()];
      if (l) counts[l] = (counts[l] || 0) + 1;
    }
  }
  const text = (f) => { try { return fs.readFileSync(path.join(cwd, f), 'utf8'); } catch { return ''; } };
  const pkg = readJSON(path.join(cwd, 'package.json'), {});
  const js = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
  const other = (text('requirements.txt') + text('pyproject.toml') + text('pom.xml') + text('build.gradle') + text('go.mod') + text('composer.json')).toLowerCase();
  const has = (d) => js.includes(d) || (other && new RegExp(`(^|[^a-z0-9-])${d.replace(/[/@.-]/g, '\\$&')}([^a-z0-9-]|$)`, 'm').test(other));
  const languages = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([l]) => l).slice(0, 4);
  const frameworks = DEPS.frameworks.filter(has), tests = DEPS.tests.filter(has);
  const mobile = found.has('android') || found.has('ios') || frameworks.some((f) => ['react-native', 'expo'].includes(f)) || fs.existsSync(path.join(cwd, 'pubspec.yaml'));
  return { cwd, isProject: files > 0 && (languages.length > 0 || Boolean(pkg.name)), files, truncated: files >= maxFiles, languages, frameworks, tests, mobile, dependencies: js,
    mcpServers: Object.keys(readJSON(path.join(cwd, '.mcp.json'), {}).mcpServers ?? {}), git: fs.existsSync(path.join(cwd, '.git')), knowledgeGraph: fs.existsSync(path.join(cwd, 'graphify-out')) };
}
