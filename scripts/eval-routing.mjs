#!/usr/bin/env node
// Score the router on evals/*.json. Uses no project, no keys and no installed skills, so results repeat.
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ocas-eval-'));
process.env.ONE_CLICK_AI_SKILLS_HOME ||= tmp;
const { ROOT } = await import('../lib/core.mjs');
const { route } = await import('../lib/router.mjs');
const { requirements } = await import('../lib/deps.mjs');
const { loadUniversal } = await import('../lib/registry.mjs');
const show = process.argv.includes('--failures');
const project = { isProject: false, languages: [], frameworks: [], tests: [], dependencies: [], mcpServers: [] };
export function evaluate(set) {
  const cases = JSON.parse(fs.readFileSync(path.join(ROOT, 'evals', `${set}.json`), 'utf8')).cases;
  return cases.map((c) => {
    const r = route(c.request, { project, env: {}, installed: new Set() });
    if (set === 'routing-negative') return { c, r, intent: !r.matched, source: true, group: true, plan: true };
    const picked = r.plan.map((p) => p.source), offered = [...picked, ...r.plan.flatMap((p) => p.others)];
    const first = [...r.capabilities][0];
    return { c, r, intent: c.expectedIntent.includes(first), any: c.expectedIntent.some((x) => r.capabilities.includes(x)), group: c.mustInclude.every((g) => g.some((x) => r.capabilities.includes(x))),
      source: c.expectedSources.some((s) => offered.includes(s)), picked: c.expectedSources.some((s) => picked.includes(s)),
      plan: r.plan.length > 0 && r.plan.length <= 4 && r.plan.every((p) => p.verify && p.stage && JSON.stringify(p.missing) === JSON.stringify(requirements(loadUniversal().byId.get(p.source), {}).missing)) };
  });
}
if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  for (const set of ['routing', 'routing-casual', 'routing-negative', ...(process.argv.includes('--final') ? ['routing-heldout', 'routing-blind'] : [])]) {
    const res = evaluate(set), n = res.length, pc = (k) => `${res.filter((x) => x[k]).length}/${n}`;
    const pass = res.filter((x) => x.intent && x.group && x.source && x.plan).length;
    console.log(`${set}: all checks ${pass}/${n} | first intent ${pc('intent')} | intent anywhere ${pc('any')} | must-include ${pc('group')} | source offered ${pc('source')} | source picked ${pc('picked')} | plan ${pc('plan')}`);
    if (show && !/heldout|blind/.test(set)) for (const x of res) if (!(x.intent && x.group && x.source && x.plan)) console.log(`  ✗ ${x.c.id} "${x.c.request}"\n      got ${x.r.capabilities.join(', ') || 'nothing'} via ${x.r.plan.map((p) => p.source).join(', ')} | wanted ${x.c.expectedIntent?.join('/') ?? 'no match'} ${JSON.stringify(x.c.mustInclude ?? '')} | next ${x.r.alternatives.map((a) => `${a.capability}:${a.score}`).join(' ')}`);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}
