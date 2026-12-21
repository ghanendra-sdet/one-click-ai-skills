import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { sandbox, gitRepo, write, MIT } from './helpers.mjs';
const home = sandbox();
const base = path.join(home, 'remotes');
process.env.OCAS_REMOTE_BASE = pathToFileURL(base).href;
const S = await import('../lib/snapshots.mjs');
const SKILL = (n) => `---\nname: ${n}\ndescription: Does ${n} things\n---\n# ${n}\n`;
const rec = (id, sha, extra = {}) => ({ id, url: `https://github.com/x/${id}`, license: { spdx: 'MIT', basis: 'ok' }, preservation: { tier: 'A', mode: 'skills', eligible: true, reason: '', include: ['skills'] }, upstream: { headSha: sha, defaultBranch: 'main', latestRelease: null }, ...extra });
const make = (id, files = {}) => { const r = gitRepo(path.join(base, id)); return { r, sha: r.commit({ LICENSE: MIT, 'README.md': '# x\n', 'skills/one/SKILL.md': SKILL('one'), 'skills/two/SKILL.md': SKILL('two'), 'src/big.js': 'x', ...files }) }; };
const file = (id, rel) => path.join(S.filesDir(id), rel);

test('a snapshot keeps the selected files, the commit, checksums and a skill index', async () => {
  const { sha } = make('good');
  const out = await S.syncSnapshot(rec('good', sha));
  assert.equal(out.result, 'synced');
  const m = S.currentManifest('good');
  assert.equal(m.sha, sha);
  assert.deepEqual(m.files.map((f) => f.path).sort(), ['LICENSE', 'README.md', 'skills/one/SKILL.md', 'skills/two/SKILL.md']);
  assert.equal(S.verifySnapshot('good').ok, true);
  assert.deepEqual(S.allLocalSkills().filter((s) => s.source === 'good').map((s) => s.name).sort(), ['one', 'two']);
  assert.equal((await S.syncSnapshot(rec('good', sha))).result, 'up-to-date');
});
test('a newer commit is found, taken only on request, compared and rolled back', async () => {
  const { r, sha } = make('moves'); const x = rec('moves', sha);
  await S.syncSnapshot(x);
  const next = r.commit({ 'skills/three/SKILL.md': SKILL('three'), 'README.md': '# changed\n' }, ['skills/two/SKILL.md']);
  assert.equal((await S.checkSource(x)).state, 'new-commits');
  assert.equal((await S.syncSnapshot(x)).result, 'up-to-date');
  assert.equal((await S.syncSnapshot(x, { latest: true })).result, 'updated');
  assert.equal(S.snapshotState('moves').current, next);
  assert.deepEqual(S.diffSnapshots('moves', sha, next), { added: ['skills/three/SKILL.md'], removed: ['skills/two/SKILL.md'], changed: ['README.md'] });
  assert.equal(S.rollback('moves'), sha);
  assert.ok(fs.existsSync(file('moves', 'skills/two/SKILL.md')));
  assert.deepEqual(S.snapshotState('moves').history.map((h) => h.action), ['synced', 'synced', 'rolled-back']);
});
test('when upstream disappears the local copy keeps working', async () => {
  const { sha } = make('gone'); await S.syncSnapshot(rec('gone', sha));
  fs.rmSync(path.join(base, 'gone'), { recursive: true });
  assert.equal((await S.checkSource(rec('gone', sha))).state, 'unreachable-using-local');
  assert.equal((await S.syncSnapshot(rec('gone', sha), { latest: true })).result, 'kept');
  assert.equal(S.verifySnapshot('gone').ok, true);
  assert.ok(S.allLocalSkills().some((s) => s.source === 'gone'));
  assert.equal((await S.syncSnapshot(rec('never-there', sha))).result, 'failed');
});
test('a failed download leaves the last good copy and no half files', async () => {
  const { sha } = make('broken'); await S.syncSnapshot(rec('broken', sha));
  const state = S.snapshotState('broken');
  const out = await S.syncSnapshot({ ...rec('broken', 'f'.repeat(40)) }, {}); // current copy is used, not the bad commit
  assert.equal(out.result, 'up-to-date');
  fs.rmSync(path.join(base, 'broken', '.git', 'objects'), { recursive: true }); // upstream answers but cannot deliver
  assert.equal((await S.syncSnapshot(rec('broken', sha), { latest: true })).current, state.current);
  assert.equal(S.verifySnapshot('broken').ok, true);
  assert.deepEqual(fs.readdirSync(path.join(S.SNAP_DIR, 'broken')).filter((f) => f.startsWith('.tmp')), []);
});
test('changed, added and missing files are detected; user edits are not overwritten; a lost file is fetched again', async () => {
  const { sha } = make('edited'); const x = rec('edited', sha); await S.syncSnapshot(x);
  write(file('edited', 'skills/one/SKILL.md'), 'my own version');
  assert.deepEqual(S.verifySnapshot('edited').changed, ['skills/one/SKILL.md']);
  assert.equal((await S.syncSnapshot(x)).result, 'kept');
  assert.equal(fs.readFileSync(file('edited', 'skills/one/SKILL.md'), 'utf8'), 'my own version');
  const { sha: s2 } = make('lost'); await S.syncSnapshot(rec('lost', s2));
  fs.rmSync(file('lost', 'README.md'));
  assert.deepEqual(S.verifySnapshot('lost').missing, ['README.md']);
  assert.equal((await S.syncSnapshot(rec('lost', s2))).result, 'synced');
  assert.equal(S.verifySnapshot('lost').ok, true);
});
test('a damaged older snapshot is not restored', async () => {
  const { r, sha } = make('dmg'); await S.syncSnapshot(rec('dmg', sha)); r.commit({ 'README.md': 'v2' }); await S.syncSnapshot(rec('dmg', sha), { latest: true });
  write(path.join(S.SNAP_DIR, 'dmg', sha, 'files', 'README.md'), 'tampered');
  assert.throws(() => S.rollback('dmg'), /damaged/);
});
test('a changed or removed licence stops the update', async () => {
  const { r, sha } = make('relic'); await S.syncSnapshot(rec('relic', sha));
  r.commit({ LICENSE: 'Business Source License 1.1' });
  const a = await S.syncSnapshot(rec('relic', sha), { latest: true });
  assert.equal(a.result, 'refused'); assert.match(a.reason, /expected MIT, found BUSL-1.1/);
  r.commit({}, ['LICENSE']);
  assert.match((await S.syncSnapshot(rec('relic', sha), { latest: true })).reason, /licence file is missing/);
  assert.equal(S.snapshotState('relic').current, sha);
});
test('a source without permission to copy is never downloaded', async () => { const { sha } = make('nolic'); assert.equal((await S.syncSnapshot(rec('nolic', sha, { license: { spdx: 'NONE', basis: 'none' } }))).result, 'not-copied'); assert.equal(fs.existsSync(path.join(S.SNAP_DIR, 'nolic')), false); });
test('hooks and symbolic links from upstream have no effect', async () => {
  const { r } = make('links'); fs.symlinkSync('/etc/passwd', path.join(r.dir, 'skills/one/link.md')); const sha = r.commit({ '.gitattributes': '* filter=evil' });
  await S.syncSnapshot(rec('links', sha)); assert.equal(fs.existsSync(file('links', 'skills/one/link.md')), false);
});
test('hostile paths are dropped before anything is written', () => {
  const e = (p, mode = '100644') => ({ mode, path: p });
  const r = rec('x', 'a', { preservation: { mode: 'source', include: [] } });
  assert.deepEqual(S.selectFiles([e('../up.md'), e('/abs.md'), e('a/../../b.md'), e('a\\..\\b.md'), e('C:evil.md'), e('.git/config'), e('a/.GIT/hooks/x'), e('l.md', '120000'), e('sub', '160000'), e('bad\nname.md'), e('.env'), e('ok.md'), e('OK.md')], r), ['ok.md']);
});
test('only folders with their own licence are kept when there is none at the root', () => {
  const r = rec('x', 'a', { preservation: { mode: 'skills', include: ['*'], perFolderLicence: true } });
  assert.deepEqual(S.selectFiles(['a/SKILL.md', 'a/LICENSE.txt', 'b/SKILL.md', 'README.md'].map((p) => ({ mode: '100644', path: p })), r).sort(), ['README.md', 'a/LICENSE.txt', 'a/SKILL.md']);
});
