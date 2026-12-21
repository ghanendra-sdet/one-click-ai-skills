// The universal registry: 98 source records plus the capability vocabulary.
// Files in registry/ are the single source of truth; this module only reads and checks them.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, STATE_DIR, readJSON } from './core.mjs';

export const REGISTRY_DIR = path.join(ROOT, 'registry');
const RECORDS_DIR = path.join(REGISTRY_DIR, 'repositories');

export const identity = (url) => {
  const m = String(url).trim().match(/^(?:https?:\/\/github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i);
  return m ? `${m[1]}/${m[2]}`.toLowerCase() : null; // null: not a repository (for example an organisation page)
};

let cache;
export function loadUniversal({ fresh = false } = {}) {
  if (cache && !fresh) return cache;
  const records = fs.readdirSync(RECORDS_DIR).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(RECORDS_DIR, f), 'utf8')));
  const capabilities = readJSON(path.join(REGISTRY_DIR, 'capabilities.json'), null)?.capabilities;
  if (!capabilities) throw new Error('registry/capabilities.json is missing or broken');
  // The curated one-click list stays the installer's source; link the two by repository identity.
  const curated = new Map(readJSON(path.join(ROOT, 'registry.json'), { entries: [] }).entries.map((e) => [identity(e.repo), e]));
  for (const r of records) r.curatedId = curated.get(identity(r.url))?.id ?? null;
  cache = { records, capabilities, byId: new Map(records.map((r) => [r.id, r])), capById: new Map(capabilities.map((x) => [x.id, x])) };
  return cache;
}

export function findRecord(term) {
  const { records } = loadUniversal();
  const t = String(term).toLowerCase();
  const r = records.find((x) => x.id === t || identity(x.url) === identity(term) || x.url.toLowerCase().endsWith(`/${t}`) || String(x.number) === t);
  if (!r) throw new Error(`Unknown source "${term}". List them with: sources list`);
  return r;
}

// ---------- a small JSON Schema checker (only the keywords our schemas use) ----------
export function checkSchema(schema, value, at = '$', defs = schema.$defs || {}) {
  if (schema.$ref) return checkSchema(defs[schema.$ref.split('/').pop()], value, at, defs);
  const errs = [];
  const type = value === null ? 'null' : Array.isArray(value) ? 'array' : Number.isInteger(value) ? 'integer' : typeof value;
  if (schema.type) {
    const ok = [schema.type].flat().some((t) => t === type || (t === 'number' && type === 'integer'));
    if (!ok) return [`${at}: expected ${[schema.type].flat().join(' or ')}, got ${type}`];
  }
  if (schema.enum && !schema.enum.includes(value)) errs.push(`${at}: "${value}" is not one of ${schema.enum.join(', ')}`);
  if (type === 'string') {
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) errs.push(`${at}: "${value}" does not match ${schema.pattern}`);
    if (schema.minLength && value.length < schema.minLength) errs.push(`${at}: too short`);
  }
  if (type === 'array') {
    if (schema.minItems && value.length < schema.minItems) errs.push(`${at}: needs at least ${schema.minItems} item(s)`);
    if (schema.items) value.forEach((v, i) => errs.push(...checkSchema(schema.items, v, `${at}[${i}]`, defs)));
  }
  if (type === 'object') {
    for (const k of schema.required || []) if (!(k in value)) errs.push(`${at}: missing ${k}`);
    for (const [k, v] of Object.entries(value)) {
      if (schema.properties?.[k]) errs.push(...checkSchema(schema.properties[k], v, `${at}.${k}`, defs));
      else if (schema.additionalProperties === false) errs.push(`${at}: unexpected field ${k}`);
      else if (typeof schema.additionalProperties === 'object') errs.push(...checkSchema(schema.additionalProperties, v, `${at}.${k}`, defs));
    }
  }
  return errs;
}

export function validateInventory({ sources, records, capabilities, schemas } = {}) {
  sources ??= readJSON(path.join(ROOT, 'inventory', 'sources.json'), null);
  if (!records || !capabilities) { const u = loadUniversal({ fresh: true }); records ??= u.records; capabilities ??= u.capabilities; }
  schemas ??= { record: readJSON(path.join(REGISTRY_DIR, 'schemas', 'repository.schema.json')), capability: readJSON(path.join(REGISTRY_DIR, 'schemas', 'capability.schema.json')) };
  const errors = [];
  const want = sources.sources.map(identity);
  const have = records.map((r) => identity(r.url));
  const dup = (list) => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];
  if (want.length !== sources.expectedCount) errors.push(`manifest lists ${want.length} sources, expected ${sources.expectedCount}`);
  if (want.includes(null)) errors.push('manifest contains a URL that is not a repository');
  for (const d of dup(want)) errors.push(`duplicate source in manifest: ${d}`);
  for (const d of dup(have)) errors.push(`duplicate record: ${d}`);
  for (const d of dup(records.map((r) => r.id))) errors.push(`duplicate id: ${d}`);
  // A renamed repository must not sneak in twice under its new name.
  for (const d of dup(records.map((r) => (r.upstream.fullName || r.url).toLowerCase().replace('https://github.com/', '')))) errors.push(`two records point to the same upstream repository: ${d}`);
  for (const w of want) if (!have.includes(w)) errors.push(`no record for ${w}`);
  for (const h of have) if (!want.includes(h)) errors.push(`record not in the original inventory: ${h}`);
  const caps = new Set(capabilities.map((c) => c.id));
  for (const d of dup(capabilities.map((c) => c.id))) errors.push(`duplicate capability: ${d}`);
  for (const r of records) {
    errors.push(...checkSchema(schemas.record, r, r.id));
    if (sources.sources[r.number - 1] && identity(sources.sources[r.number - 1]) !== identity(r.url)) errors.push(`${r.id}: number ${r.number} belongs to another source`);
    for (const c of Object.keys(r.provides)) if (!caps.has(c)) errors.push(`${r.id}: unknown capability ${c}`);
  }
  const used = new Set(records.flatMap((r) => Object.keys(r.provides)));
  for (const c of capabilities) {
    errors.push(...checkSchema(schemas.capability, c, c.id));
    if (!used.has(c.id)) errors.push(`capability ${c.id} has no source`);
    for (const p of c.pairsWith || []) if (!caps.has(p)) errors.push(`${c.id}: pairs with unknown capability ${p}`);
  }
  return errors;
}

export const settings = () => readJSON(path.join(STATE_DIR, 'settings.json'), { disabled: [] });
