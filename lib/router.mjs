// Natural language -> the smallest set of capabilities and sources that covers the task.
// 1. rank capabilities by meaning   2. adjust for the project   3. pick one source each
// 4. list what is missing           5. return an ordered plan with checks
import fs from 'node:fs';
import path from 'node:path';
import { loadUniversal, settings } from './registry.mjs';
import { Index, tokens, words, queryTerms, commonness } from './search.mjs';
import { inspectProject } from './context.mjs';
import { requirements, toolInstalled } from './deps.mjs';
import { allLocalSkills, snapshotState } from './snapshots.mjs';
import { installedSkillNames } from './agents.mjs';
import { STATE_DIR, readJSON, writeJSON } from './core.mjs';

const MIN_SCORE = 5; // below this nothing in the registry really fits
const STAGES = [['understand', /^(code-graph|architecture-analysis|requirements|.*-research|literature-review|summarize|.*-discovery|.*-reference|free-services|learning-roadmap)$/],
  ['plan', /^(system-design|api-design|project-planning|test-strategy|product-management|project-management|marketing-strategy|design-system|pricing-strategy)$/],
  ['check', /^(code-review|design-review|security-audit|accessibility|visual-testing|content-quality|penetration-testing|humanize-text)$/]];
const stageOf = (id) => { const i = STAGES.findIndex(([, re]) => re.test(id)); return i === -1 ? 2 : i === 2 ? 3 : i; };
const STAGE_NAME = ['understand', 'plan', 'do', 'check'];

let capIndex;
function capabilityIndex() {
  const { capabilities, records } = loadUniversal();
  // The use cases of the main sources add everyday wording to each capability.
  const uses = (id) => records.filter((r) => r.provides[id]?.strength === 3 && Object.keys(r.provides).length <= 3).flatMap((r) => r.useCases).join(' ');
  capIndex ??= new Index(capabilities.map((c) => ({ id: c.id, fields: [[c.id.replace(/-/g, ' '), 3], [c.terms.join(' '), 1.5], [c.description, 1.5], [uses(c.id), 0.4]] })));
  return capIndex;
}

// Extra credit when a whole phrase of the vocabulary appears in the request, near enough together.
function phraseBonus(cap, qTokens, idx) {
  let best = 0;
  for (const term of [cap.id.replace(/-/g, ' '), ...cap.terms]) {
    const t = tokens(term);
    if (!t.length) continue;
    const at = t.map((x) => qTokens.indexOf(x));
    if (at.includes(-1)) continue;
    const span = Math.max(...at) - Math.min(...at) + 1;
    if (span > t.length + 2) continue;
    best = Math.max(best, t.reduce((s, x) => s + idx.idf(x) * commonness(x), 0) * (t.length > 1 ? 1.2 * (t.length / span) : 0.6));
  }
  return best;
}

export function rankCapabilities(request, project = null) {
  const { capabilities } = loadUniversal();
  const idx = capabilityIndex();
  const q = queryTerms(request).raw;
  const base = new Map(idx.search(request, { limit: 200 }).map((r) => [r.id, r.score]));
  const out = [];
  for (const c of capabilities) {
    let score = base.get(c.id) ?? 0;
    if (!score) continue;
    score += phraseBonus(c, q, idx);
    if (project?.mobile && c.id === 'mobile-testing') score *= 1.3;
    if (project?.isProject && project.tests.some((t) => /playwright|cypress|selenium/.test(t)) && c.id === 'e2e-testing') score *= 1.1;
    out.push({ id: c.id, score });
  }
  return out.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}

function constraints(request) {
  const t = request.toLowerCase();
  return { freeOnly: /\b(free|no cost|without paying|don'?t pay|no paid)\b/.test(t), offline: /\b(offline|no internet|fully local|locally only)\b/.test(t),
    broad: /\b(complete|completely|thorough|thoroughly|full|entire|whole|end[- ]to[- ]end|comprehensive|production[- ]ready)\b/.test(t),
    thisProject: /\b(this|my|our|the|current)\s+(\w+\s+)?(project|repo|repository|codebase|code|app|application|service|services|system)\b/.test(t) };
}
const nameKey = (r) => words(`${r.name} ${r.id}`.replace(/-/g, ' '));
function mentioned(rec, text) {
  const t = ` ${words(text).join(' ')} `;
  const id = rec.id.replace(/-/g, ' ');
  return id.length > 4 && t.includes(` ${id} `) && !['rea', 'spider', 'fabric'].includes(rec.id);
}
const excluded = (rec, text) => new RegExp(`\\b(without|not|no|avoid|except)\\s+(using\\s+|use\\s+)?${rec.id.replace(/-/g, '[- ]')}\\b`, 'i').test(text);

function rankSources(capId, ctx) {
  const { records } = loadUniversal();
  return records.filter((r) => r.provides[capId] && !ctx.disabled.has(r.id) && !excluded(r, ctx.request)).map((r) => {
    const p = r.provides[capId];
    const req = requirements(r, ctx.env);
    const why = [];
    let s = p.strength * 10;
    if (r.primary === 'knowledge') s -= 1;
    const installed = toolInstalled(r) || (p.skills || []).some((n) => ctx.installed.has(n)) || (r.provides[capId] && ctx.installed.has(r.id));
    if (installed) { s += 5; why.push('already installed'); }
    else if (snapshotState(r.id).current) { s += 3; why.push('local copy ready'); }
    if (ctx.project?.isProject) {
      if ((r.id === 'playwright-mcp' && ctx.project.mcpServers.includes('playwright')) || ctx.project.dependencies.some((d) => d === r.id || d.endsWith(`/${r.id}`))) { s += 8; why.push('already used in this project'); }
      if (r.id === 'graphify' && ctx.project.knowledgeGraph) { s += 8; why.push('this project already has a graph'); }
      const jsOnly = ctx.project.languages.length && ctx.project.languages.every((l) => /script|vue|svelte/.test(l));
      if (jsOnly && r.primary === 'tool' && r.runtimes.includes('python') && !r.runtimes.includes('node') && !installed) s -= 2;
    }
    const missingKey = req.apis.some((a) => a.required && !a.set), missingRt = req.runtimes.some((x) => !x.ok);
    if (missingKey) { s -= 9; why.push('needs a key'); }
    if (missingRt) { s -= 6; why.push(`missing ${req.runtimes.filter((x) => !x.ok).map((x) => x.name).join(', ')}`); }
    if (r.pricing === 'paid-service') s -= 12;
    if (r.pricing === 'conditional') s -= 2;
    if (ctx.want.freeOnly && ['paid-service', 'conditional'].includes(r.pricing)) s -= 15;
    if (ctx.want.offline && r.offline !== 'yes') s -= 20;
    if (mentioned(r, ctx.request)) { s += 30; why.push('you named it'); }
    if (r.compatibility.skills !== 'none' && r.primary === 'skill') s += 1;
    s += Math.min(3, (ctx.textScore.get(r.id) ?? 0) / 4);
    return { record: r, score: s, strength: p.strength, why, requirements: req, installed };
  }).sort((a, b) => b.score - a.score || a.record.number - b.record.number);
}

let sourceIndex;
function sourceText(request) {
  sourceIndex ??= new Index(loadUniversal().records.map((r) => ({ id: r.id, fields: [[r.name, 2], [r.purpose, 1], [r.useCases.join(' '), 1.5]] })));
  return new Map(sourceIndex.search(request, { limit: 98 }).map((x) => [x.id, x.score]));
}

let skillCache;
function localSkillIndex() {
  if (skillCache) return skillCache;
  const skills = allLocalSkills();
  return (skillCache = { skills, index: new Index(skills.map((s, i) => ({ id: i, fields: [[s.name.replace(/[-_]/g, ' '), 3], [s.description, 1]] }))) });
}
export const resetCaches = () => { skillCache = undefined; capIndex = undefined; sourceIndex = undefined; };

// The SKILL.md files worth reading for one chosen source.
function skillFiles(rec, capId, request) {
  const { skills } = localSkillIndex();
  const mine = skills.filter((s) => s.source === rec.id);
  if (!mine.length) return [];
  const named = rec.provides[capId]?.skills;
  if (named) { const hit = named.map((n) => mine.find((s) => s.name === n || s.folder.endsWith(`/${n}`) || s.folder === n)).filter(Boolean); if (hit.length) return hit.slice(0, 2); }
  if (mine.length === 1) return mine;
  const cap = loadUniversal().capById.get(capId);
  const idx = new Index(mine.map((s, i) => ({ id: i, fields: [[s.name.replace(/[-_]/g, ' '), 3], [s.description, 1]] })));
  // The user's own words decide; the capability's words only break ties and fill gaps.
  const total = new Map(idx.search(request, { limit: 200 }).map((r) => [r.id, r.score]));
  for (const r of idx.search(`${cap.id.replace(/-/g, ' ')} ${cap.terms.slice(0, 4).join(' ')}`, { limit: 200 })) total.set(r.id, (total.get(r.id) ?? 0) + r.score * 0.35);
  return [...total].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([i]) => mine[i]);
}

export function route(request, { cwd = process.cwd(), env = process.env, project = inspectProject(cwd), installed = installedSkillNames(), capabilities: forced = null } = {}) {
  if (!String(request).trim()) throw new Error('Describe the task in a sentence, for example: route "test the login page"');
  const { capById, records } = loadUniversal();
  const want = constraints(request);
  for (const id of forced ?? []) if (!capById.has(id)) throw new Error(`Unknown capability "${id}". List them with: capabilities`);
  // An agent that understands the request better than word matching can name the capabilities itself.
  const ranked = forced ? forced.map((id) => ({ id, score: 100 })) : rankCapabilities(request, project);
  const named = records.filter((r) => mentioned(r, request) && !excluded(r, request));
  const strong = ranked.filter((r) => r.score >= MIN_SCORE);
  const result = { request, project: project.isProject ? { languages: project.languages, frameworks: project.frameworks, tests: project.tests } : null, matched: false, confidence: 0, capabilities: [], plan: [], alternatives: [], confirmations: [], notes: [] };
  if (!strong.length && !named.length) {
    result.notes.push('No registered capability clearly fits this request. Do it with your own abilities, or pick from "capabilities --json" and run route again with --capabilities id,id.');
    result.alternatives = ranked.slice(0, 3).map((r) => ({ capability: r.id, score: +r.score.toFixed(1) }));
    return result;
  }
  // Keep the leader and only those close to it.
  const top = strong[0]?.score ?? 0;
  const chosen = strong.filter((r, i) => i === 0 || (i < 3 && r.score >= top * 0.72)).map((r) => ({ ...r }));
  const add = (id, reason) => { if (chosen.length < 4 && !chosen.some((c) => c.id === id)) chosen.push({ id, score: ranked.find((r) => r.id === id)?.score ?? 0, reason }); };
  if (named.length) { const n = named[0]; const own = Object.entries(n.provides).sort((a, b) => b[1].strength - a[1].strength)[0][0]; if (!chosen.some((c) => n.provides[c.id])) chosen.unshift({ id: own, score: top, reason: `you named ${n.name}` }); }
  for (const p of (chosen[0] && capById.get(chosen[0].id).pairsWith) || []) {
    const s = ranked.find((r) => r.id === p)?.score ?? 0;
    if (want.broad || s >= top * 0.35 || (want.thisProject && p === 'code-graph')) add(p, `supports ${chosen[0].id}`);
  }
  const ctx = { request, want, env, project, installed, disabled: new Set(settings().disabled), textScore: sourceText(request) };
  const used = new Map();
  for (const c of chosen) {
    const cands = rankSources(c.id, ctx);
    if (!cands.length) { result.notes.push(`${c.id}: every source for it is disabled or excluded`); continue; }
    // Prefer a source that is already part of the plan when it is about as good.
    let pick = cands[0];
    const again = cands.find((x) => used.has(x.record.id));
    if (again && again.score >= pick.score - 4) pick = again;
    used.set(pick.record.id, true);
    const cap = capById.get(c.id), r = pick.record;
    const skills = skillFiles(r, c.id, request);
    result.capabilities.push(c.id);
    result.plan.push({
      stage: STAGE_NAME[stageOf(c.id)], capability: c.id, goal: cap.description, ...(c.reason ? { reason: c.reason } : {}),
      source: r.id, kind: r.primary, why: pick.why, pricing: r.pricing,
      read: skills.map((s) => ({ skill: s.name, file: s.file, ...(s.high ? { review: `${s.high} security finding(s): read before following` } : {}) })),
      ...(skills.length ? {} : { get: r.preservation.mode === 'metadata' || !/SKILL/.test(r.compatibility.skills) ? r.install : { kind: 'local-copy', command: `one-click-ai-skills sources sync --only ${r.id}` } }),
      installed: pick.installed, missing: pick.requirements.missing, limits: r.limitations, verify: cap.verify,
      others: cands.filter((x) => x !== pick).slice(0, 2).map((x) => x.record.id),
    });
    if (pick.requirements.missing.length) result.notes.push(`${r.name} is missing: ${pick.requirements.missing.join(', ')}. Offer the user this or another source: ${cands.filter((x) => x !== pick && !x.requirements.missing.length).slice(0, 2).map((x) => x.record.id).join(', ') || 'none is ready'}`);
    if (r.pricing === 'paid-service' || pick.requirements.apis.some((a) => a.required)) result.confirmations.push(`${r.name} can cost money (${r.apis.filter((a) => a.required).map((a) => a.provider).join(', ') || 'hosted service'}). Ask before using it.`);
    if (/penetration|reverse-eng|web-scraping/.test(c.id)) result.confirmations.push(c.id === 'penetration-testing' ? 'Confirm written permission and scope for the target before any test.' : 'Check that the terms of the site or software allow this.');
    if (/outreach|social-media|email-marketing|^ads$|content-operations/.test(c.id)) result.confirmations.push('Show the text and get a yes before anything is sent, posted or paid for.');
  }
  result.plan.sort((a, b) => STAGE_NAME.indexOf(a.stage) - STAGE_NAME.indexOf(b.stage));
  // Specific skills from any local copy that match the wording well (helps with niche tasks).
  const inPlan = new Set(result.plan.flatMap((p) => p.read.map((x) => x.file)));
  const { skills, index } = localSkillIndex();
  const seen = new Set();
  result.alsoConsider = index.search(request, { limit: 12 }).map((r) => skills[r.id]).filter((s) => !inPlan.has(s.file) && !s.high && !ctx.disabled.has(s.source) && !seen.has(s.name) && seen.add(s.name)).slice(0, 3).map((s) => ({ skill: s.name, source: s.source, file: s.file, about: s.description.slice(0, 140) }));
  result.alternatives = ranked.filter((r) => !result.capabilities.includes(r.id)).slice(0, 3).map((r) => ({ capability: r.id, score: +r.score.toFixed(1) }));
  result.confirmations = [...new Set(result.confirmations)];
  result.matched = result.plan.length > 0;
  result.confidence = +Math.min(1, (top / 30) * (strong[1] ? Math.min(1, 0.75 + (top - strong[1].score) / (top * 2)) : 1)).toFixed(2);
  result.chosenBy = forced ? 'caller' : 'wording';
  if (forced) result.confidence = 1;
  if (result.confidence < 0.5) result.notes.push('Low confidence: the wording matched weakly. If the plan looks off, choose from "capabilities --json" and run route again with --capabilities id,id.');
  return result;
}

export function searchAll(text, { limit = 8 } = {}) {
  const { capById, records } = loadUniversal();
  const caps = rankCapabilities(text).filter((c) => c.score >= 2.5).slice(0, limit);
  const top = caps[0]?.score || 1;
  const installed = installedSkillNames();
  const byText = [...sourceText(text)].slice(0, limit).map(([id]) => id);
  const direct = records.filter((r) => nameKey(r).some((w) => w.length > 3 && words(text).includes(w))).map((r) => r.id);
  return {
    capabilities: caps.map((c) => ({ id: c.id, relevance: +(c.score / top).toFixed(2), purpose: capById.get(c.id).description,
      sources: records.filter((r) => r.provides[c.id]).sort((a, b) => b.provides[c.id].strength - a.provides[c.id].strength).slice(0, 4).map((r) => describe(r, installed)) })),
    sources: [...new Set([...direct, ...byText])].slice(0, limit).map((id) => describe(loadUniversal().byId.get(id), installed)),
  };
}
function describe(r, installed) {
  return { id: r.id, name: r.name, purpose: r.purpose, pricing: r.pricing, requirements: requirements(r).missing, localCopy: Boolean(snapshotState(r.id).current), installed: toolInstalled(r) || installed.has(r.id), agents: r.compatibility, limits: r.limitations };
}

// Small file kept per user so "status" can show what was routed. Holds no request text.
export function countRoute(result) {
  const f = path.join(STATE_DIR, 'usage.json');
  const u = readJSON(f, { routes: 0, capabilities: {} });
  u.routes++;
  for (const c of result.capabilities) u.capabilities[c] = (u.capabilities[c] || 0) + 1;
  if (fs.existsSync(STATE_DIR)) writeJSON(f, u);
}
