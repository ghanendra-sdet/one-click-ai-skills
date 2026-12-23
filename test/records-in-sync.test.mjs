import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// registry/repositories/*.json are built from inventory/ by scripts/build-records.mjs.
// A hand edit to a built file is lost on the next rebuild (happened 23 Dec 2026), so rebuild in a copy and compare.
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = 'registry/repositories';

test('built records match inventory/ (edit inventory/curation.json, then run npm run records)', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'records-'));
  try {
    for (const d of ['lib', 'scripts', 'inventory', 'registry', 'package.json', 'registry.json']) fs.cpSync(path.join(ROOT, d), path.join(tmp, d), { recursive: true });
    execFileSync(process.execPath, [path.join(tmp, 'scripts', 'build-records.mjs')], { cwd: tmp, stdio: 'pipe' });
    const built = fs.readdirSync(path.join(tmp, DIR)).sort();
    assert.deepEqual(built, fs.readdirSync(path.join(ROOT, DIR)).sort(), 'record files added or missing');
    const differ = built.filter((f) => fs.readFileSync(path.join(tmp, DIR, f), 'utf8') !== fs.readFileSync(path.join(ROOT, DIR, f), 'utf8'));
    assert.deepEqual(differ, [], `these files were edited by hand or not rebuilt: ${differ.join(', ')}`);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});
