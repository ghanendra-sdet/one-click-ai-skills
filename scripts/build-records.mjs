#!/usr/bin/env node
// Merge inspected facts (inventory/curation.json) with audited upstream data (inventory/upstream.json)
// into one record per repository in registry/repositories/. Run after audit-sources.mjs or an edit.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, writeFileAtomic } from '../lib/core.mjs';
import { licenceGate } from '../lib/licence.mjs';

const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'inventory', f), 'utf8'));
const { sources } = read('sources.json');
const { records: curation } = read('curation.json');
const upstream = new Map(read('upstream.json').repositories.map((r) => [r.n, r]));
const dir = path.join(ROOT, 'registry', 'repositories');
fs.mkdirSync(dir, { recursive: true });

const wanted = new Set();
sources.forEach((url, i) => {
  const number = i + 1;
  const c = curation[number];
  const u = upstream.get(number);
  if (!c || !u) throw new Error(`No data for source ${number} ${url}`);
  const license = c.license ?? { spdx: u.licenseDetected || 'NONE', basis: u.licenseDetected ? 'ok' : 'none' };
  const gate = licenceGate(license);
  const mode = gate.eligible ? c.preservation.mode : 'metadata';
  const tier = { skills: 'A', source: 'B', definition: 'C', metadata: 'D' }[mode];
  const required = c.apis.filter((a) => a.required);
  const record = {
    id: c.id, number, name: c.name, url,
    primary: c.primary, secondary: c.secondary,
    purpose: c.purpose, useCases: c.useCases, provides: c.provides,
    install: c.install, runtimes: c.runtimes, apis: c.apis, mcpServers: c.mcpServers ?? [],
    pricing: c.pricing, offline: c.pricing === 'paid-service' || (c.apis.length && required.length) || ['context7'].includes(c.id) ? 'no' : mode === 'metadata' ? 'link-only' : 'yes',
    license: { ...license, files: u.licenseFiles ?? [] },
    preservation: { tier, mode, eligible: gate.eligible, reason: mode === 'metadata' && gate.eligible ? 'Not copied by choice' : gate.reason, include: c.preservation.include, ...(gate.perFolder ? { perFolderLicence: true } : {}) },
    compatibility: { skills: u.skillFiles > 0 ? 'SKILL.md' : 'none', mcp: Boolean(c.mcpServers?.length), claudePlugin: (u.manifests ?? []).some((m) => m.startsWith('.claude-plugin/')), geminiExtension: (u.manifests ?? []).includes('gemini-extension.json') },
    upstream: { status: u.status, fullName: u.fullName ?? null, renamed: Boolean(u.renamedFrom), defaultBranch: u.defaultBranch ?? null, headSha: u.headSha ?? null, headDate: u.headDate ?? null, latestRelease: u.latestRelease ?? null, language: u.language ?? null, checkedAt: u.checkedAt },
    evidence: { files: u.tree?.files ?? 0, treeTruncated: u.tree?.truncated ?? false, skillFiles: u.skillFiles ?? 0, skillFolders: u.skillRoots ?? {}, commandFiles: u.commandFiles ?? 0, agentFiles: u.agentFiles ?? 0, manifests: u.manifests ?? [] },
    limitations: c.limitations,
  };
  const file = `${String(number).padStart(4, '0')}-${c.id}.json`;
  wanted.add(file);
  writeFileAtomic(path.join(dir, file), JSON.stringify(record, null, 2) + '\n');
});
for (const f of fs.readdirSync(dir)) if (f.endsWith('.json') && !wanted.has(f)) fs.rmSync(path.join(dir, f));
console.log(`${wanted.size} records written`);
