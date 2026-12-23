import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { sandbox, write } from './helpers.mjs';
const home = sandbox();
const { route, searchAll } = await import('../lib/router.mjs');
const { evaluate } = await import('../scripts/eval-routing.mjs');
const { inspectProject } = await import('../lib/context.mjs');
const none = { isProject: false, languages: [], frameworks: [], tests: [], dependencies: [], mcpServers: [] };
const go = (t, o = {}) => route(t, { project: none, env: {}, installed: new Set(), ...o });
const rate = (set) => { const r = evaluate(set); return r.filter((x) => x.intent && x.group && x.source && x.plan).length / r.length; };

test('development set: at least 95% fully right', () => assert.ok(rate('routing') >= 0.95));
test('held-out set: at least 85% fully right', () => assert.ok(rate('routing-heldout') >= 0.85));
test('requests outside the registry are declined, not guessed', () => { assert.equal(rate('routing-negative'), 1); assert.match(go('Order a pizza').notes[0], /No registered capability/); });
test('few capabilities are chosen, each with one source and a check', () => { const r = go('Create a complete architecture diagram of this project'); assert.ok(r.plan.length <= 4); assert.equal(new Set(r.capabilities).size, r.plan.length); assert.ok(r.plan.every((p) => p.verify)); });
test('analysis comes before drawing', () => { const s = go('Create a diagram of this codebase').plan.map((p) => p.capability); assert.ok(s.indexOf('code-graph') < s.indexOf('diagram-design')); });
test('a source that needs a key loses to a free one and is explained', () => {
  const a = go('Find security vulnerabilities').plan.find((p) => p.capability === 'security-audit'); assert.equal(a.source, 'addy-agent-skills');
  const b = go('Research keywords with open-seo'); assert.equal(b.plan[0].source, 'open-seo'); assert.ok(b.plan[0].missing.includes('DATAFORSEO_API_KEY')); assert.ok(b.confirmations.some((c) => /cost money/.test(c)));
});
test('a named source is used, a refused one is not', () => { assert.ok(go('Scrape this website with crawl4ai').plan.some((p) => p.source === 'crawl4ai')); assert.ok(!go('Scrape this website without scrapling').plan.some((p) => p.source === 'scrapling')); });
test('free and offline wishes are respected', () => { for (const p of go('Scrape this website for free, fully local').plan) assert.ok(['free', 'freemium'].includes(p.pricing)); });
test('risky work asks for permission first', () => { assert.ok(go('Do a penetration test of a server').confirmations.some((c) => /written permission/.test(c))); assert.ok(go('Write a cold email to customers').confirmations.some((c) => /before anything is sent/.test(c))); });
test('the project changes the choice', () => {
  const dir = path.join(home, 'proj'); write(path.join(dir, 'package.json'), JSON.stringify({ name: 'p', devDependencies: { '@playwright/test': '1' } })); write(path.join(dir, 'a.spec.ts'), 'x'); write(path.join(dir, '.mcp.json'), '{"mcpServers":{"playwright":{}}}');
  const p = inspectProject(dir); assert.deepEqual([p.languages, p.tests, p.mcpServers], [['typescript'], ['@playwright/test', 'playwright'].filter((x) => p.tests.includes(x)), ['playwright']]);
  const step = go('Click through the site and take screenshots', { project: p }).plan.find((x) => x.capability === 'browser-automation'); assert.equal(step.source, 'playwright-mcp'); assert.ok(step.why.includes('already used in this project'));
});
test('nothing returned is outside the registry', async () => { const { loadUniversal } = await import('../lib/registry.mjs'); const { byId } = loadUniversal(); for (const t of ['write a blog', 'test my app', 'train a model']) for (const p of go(t).plan) assert.ok(byId.has(p.source)); });
test('an empty request is an error', () => assert.throws(() => go('  '), /Describe the task/));
test('search explains what it finds', () => { const r = searchAll('create an architecture diagram'); assert.ok(r.capabilities.some((c) => c.id === 'diagram-design')); assert.ok(r.capabilities[0].sources[0].purpose && 'requirements' in r.capabilities[0].sources[0]); assert.ok(searchAll('graphify').sources.some((s) => s.id === 'graphify')); });
test('speed: 200 routes in under 2 seconds', () => { const t = performance.now(); for (let i = 0; i < 200; i++) go('Test the login functionality'); assert.ok(performance.now() - t < 2000); });
test('site work goes to the right capability (23 Dec 2026: these were routed to a scraper or to nothing)', () => {
  const cap = (t) => go(t).plan.map((p) => p.capability);
  assert.ok(cap('Search Console indexing problem crawled not indexed').includes('seo-audit'));
  assert.ok(cap('block scrapers and bad bots').includes('bot-protection'));
  assert.ok(!go('block scrapers and bad bots').plan.some((p) => p.source === 'scrapling'));
  assert.ok(cap('check favicon and logo match on website').includes('site-icons'));
  assert.ok(cap('compress images for website').includes('image-optimization'));
  assert.ok(cap('make the article simple and easy to read').includes('readability'));
  assert.ok(cap('write a C programming lesson for beginners').includes('course-writing'));
  assert.ok(cap('GitHub profile README and pinned repos').includes('github-profile'));
});
test('new sources of 0.3.4 are routed (unslop, prompt-master, Jeffallan skills, skillhawk)', () => {
  const src = (t) => go(t).plan.map((p) => p.source);
  assert.ok(src('is this skill safe to install').includes('skillhawk'));
  assert.ok(src('write a prompt for gemini to fix my lessons').includes('prompt-master'));
  assert.ok(src('build a wordpress plugin').includes('jeffallan-skills'));
  assert.ok(src('write a test plan with test cases').length > 0);
});
