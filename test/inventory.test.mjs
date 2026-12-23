import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { sandbox, ROOT } from './helpers.mjs';
sandbox();
const { loadUniversal, validateInventory, identity, checkSchema } = await import('../lib/registry.mjs');
const { licenceGate, identifyLicence } = await import('../lib/licence.mjs');
const sources = JSON.parse(fs.readFileSync(path.join(ROOT, 'inventory', 'sources.json'), 'utf8'));
const { records, capabilities } = loadUniversal();
const copy = () => structuredClone(records);

test('the inventory is complete and consistent', () => assert.deepEqual(validateInventory(), []));
test('there are exactly expectedCount unique repositories and every original URL is kept as written', () => {
  assert.equal(new Set(records.map((r) => identity(r.url))).size, sources.expectedCount);
  assert.deepEqual(records.map((r) => r.url), sources.sources);
});
test('owner names are compared without case, and an organisation page is not a repository', () => {
  assert.equal(identity('https://github.com/d4vinci/Scrapling'), identity('https://github.com/D4Vinci/Scrapling.git'));
  assert.equal(identity('https://github.com/Graphify-Labs'), null);
});
test('a duplicate under another case is reported', () => { const s = { ...sources, sources: [...sources.sources.slice(0, 97), 'https://github.com/d4vinci/scrapling'] }; assert.ok(validateInventory({ sources: s, records, capabilities }).some((e) => /duplicate source/.test(e))); });
test('a missing record is reported', () => assert.ok(validateInventory({ sources, records: copy().slice(1), capabilities }).some((e) => /no record for/.test(e))));
test('a repository added on the side is reported', () => { const r = copy(); r.push({ ...r[0], id: 'extra', number: 99, url: 'https://github.com/some/extra' }); assert.ok(validateInventory({ sources, records: r, capabilities }).some((e) => /not in the original inventory/.test(e))); });
test('a reference to an unknown capability is reported', () => { const r = copy(); r[0].provides = { 'no-such-thing': { strength: 1 } }; assert.ok(validateInventory({ sources, records: r, capabilities }).some((e) => /unknown capability/.test(e))); });
test('a record that breaks the schema is reported', () => { const r = copy(); r[0].pricing = 'cheap'; delete r[1].license; const e = validateInventory({ sources, records: r, capabilities }).join('\n'); assert.match(e, /"cheap" is not one of/); assert.match(e, /missing license/); });
test('an unavailable upstream is a valid state', () => { const r = copy(); r[0].upstream = { ...r[0].upstream, status: 'unavailable', headSha: null, fullName: null }; assert.deepEqual(validateInventory({ sources, records: r, capabilities }), []); });
test('every description is specific to one repository', () => { assert.equal(new Set(records.map((r) => r.purpose)).size, sources.expectedCount); for (const r of records) assert.ok(r.limitations || r.primary === 'knowledge' || r.pricing === 'free', `${r.id} needs limits`); });
test('sources without a usable licence are never copied', () => {
  for (const basis of ['none', 'none-at-root', 'claimed-only', 'restricted']) assert.equal(licenceGate({ spdx: 'MIT', basis }).eligible, false);
  assert.equal(licenceGate({ spdx: 'Proprietary', basis: 'ok' }).eligible, false);
  for (const r of records) if (!r.preservation.eligible) assert.equal(r.preservation.mode, 'metadata', r.id);
});
test('licences are recognised from their text', () => { assert.equal(identifyLicence('GNU AFFERO GENERAL PUBLIC LICENSE Version 3'), 'AGPL-3.0'); assert.equal(identifyLicence('All rights reserved'), 'UNKNOWN'); });
test('the schema checker rejects wrong types', () => assert.equal(checkSchema({ type: 'object', required: ['a'], properties: { a: { type: 'integer' } } }, { a: 'x' }).length, 1));
test('no credential is stored in the registry', async () => { const { scanText } = await import('../lib/scan.mjs'); for (const f of ['sources.json', 'curation.json', 'upstream.json']) assert.deepEqual(scanText(f, fs.readFileSync(path.join(ROOT, 'inventory', f), 'utf8')).filter((x) => x.rule.startsWith('secret:')), []); });
