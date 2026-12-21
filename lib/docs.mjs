// Inventory pages generated from the registry, so they cannot drift from it.
import path from 'node:path';
import { ROOT, writeFileAtomic } from './core.mjs';
import { loadUniversal } from './registry.mjs';

const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/</g, '&lt;').replace(/\n/g, ' ');
const PRICE = { free: 'Free', freemium: 'Free, paid extras', conditional: 'Needs a model or data provider', 'paid-service': 'Paid service' };
const TIER = { A: 'Skills and instructions kept locally', B: 'Source kept locally', C: 'Definition, licence and documentation kept locally', D: 'Link only' };
const link = (r) => `[${esc(r.name)}](${r.url})`;
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(esc).join(' | ')} |`), ''];
const HEAD = '_Generated from `registry/` by `npm run docs`. Do not edit by hand._';

export function agentsFor(r) {
  const out = [];
  if (r.compatibility.skills === 'SKILL.md') out.push('any agent that reads SKILL.md');
  if (r.compatibility.mcp) out.push('any agent with MCP');
  if (r.compatibility.claudePlugin) out.push('Claude Code plugin');
  if (r.compatibility.geminiExtension) out.push('Gemini extension');
  return out.join('; ') || 'not agent-specific';
}
export function writeDocs() {
  const { records, capabilities } = loadUniversal({ fresh: true });
  const done = [];
  const page = (file, title, intro, body) => { const f = path.join('docs', 'inventory', file); writeFileAtomic(path.join(ROOT, f), [`# ${title}`, '', HEAD, '', intro, '', ...body].join('\n').replace(/\n+$/, '\n')); done.push(f); };
  const count = (f) => records.filter(f).length;
  const kinds = ['skill', 'tool', 'agent', 'mcp', 'api', 'knowledge', 'plugin'];

  page('all-98-repositories.md', `All ${records.length} repositories`, 'What each source is, what it needs and what is kept on your computer. "Checked" is the date the repository was last read through the GitHub API.', [
    ...table(['Type', 'Main type', 'Also counts as'], kinds.map((k) => [k, count((r) => r.primary === k), count((r) => r.secondary.includes(k))])),
    'Each repository has exactly one main type, so the first number column adds up to the total. "Also counts as" may name a repository more than once.', '',
    ...records.flatMap((r) => [`## ${r.number}. ${r.name}`, '', `${r.url}`, '', r.purpose, '',
      `- **Use it for:** ${r.useCases.join('; ')}`, `- **Type:** ${r.primary}${r.secondary.length ? ` (also ${r.secondary.join(', ')})` : ''}`, `- **Capabilities:** ${Object.keys(r.provides).join(', ')}`,
      `- **Get it:** ${r.install.command.startsWith('Read') || r.install.kind === 'manual' || r.install.kind === 'reference' ? esc(r.install.command) : `\`${r.install.command}\``}`,
      `- **Needs:** ${[...r.runtimes, ...r.apis.map((a) => `${a.env} (${a.provider}, ${a.required ? 'required' : 'optional'})`)].join(', ') || 'nothing'}`,
      `- **Price:** ${PRICE[r.pricing]}`, `- **Licence:** ${r.license.spdx === 'NONE' ? 'none found' : r.license.spdx}${r.license.note ? `. ${r.license.note}` : ''}`, `- **Agents:** ${agentsFor(r)}`,
      `- **Local copy:** ${TIER[r.preservation.tier]}. ${r.preservation.reason}`,
      `- **Upstream:** ${r.upstream.status}${r.upstream.renamed ? `, now ${r.upstream.fullName}` : ''}, commit \`${r.upstream.headSha?.slice(0, 7) ?? 'unknown'}\`${r.upstream.latestRelease ? `, release ${r.upstream.latestRelease.tag}` : ', no releases'}. Checked ${r.upstream.checkedAt.slice(0, 10)}`,
      ...(r.limitations ? [`- **Limits:** ${esc(r.limitations)}`] : []), ''])]);

  const byKind = (file, title, intro, kind) => page(file, title, intro, table(['Source', 'Purpose', 'Price', 'Limits'], records.filter((r) => r.primary === kind || r.secondary.includes(kind)).map((r) => [link(r), r.purpose, PRICE[r.pricing], r.limitations || 'None recorded'])));
  page('skills-inventory.md', 'Skills', 'Sources that contain SKILL.md files. The count is the number of SKILL.md files upstream, copies and translations included.', table(['Source', 'SKILL.md files', 'Capabilities'], records.filter((r) => r.evidence.skillFiles > 0).map((r) => [link(r), r.evidence.treeTruncated ? `${r.evidence.skillFiles}+` : r.evidence.skillFiles, Object.keys(r.provides).join(', ')])));
  byKind('tools-inventory.md', 'Tools', 'Programs, libraries and command-line tools.', 'tool');
  byKind('agents-inventory.md', 'Agents', 'Systems that plan and carry out several steps on their own.', 'agent');
  byKind('knowledge-resources.md', 'Knowledge resources', 'Guides, courses, lists and prompt libraries.', 'knowledge');
  page('mcp-inventory.md', 'MCP servers', 'Servers this tool can add to your agents with `one-click-ai-skills mcp configure <source>`. Nothing is added without a yes.', table(['Source', 'Server', 'Transport', 'Runs', 'Needs'], records.flatMap((r) => r.mcpServers.map((s) => [link(r), s.name, s.transport, s.transport === 'stdio' ? `${s.command} ${s.args.join(' ')}` : s.url, [s.auth ? 'sign-in' : '', s.paid ? 'account or plan' : '', ...Object.values(s.headers || {})].filter(Boolean).join(', ') || 'nothing']))));
  page('api-dependencies.md', 'APIs and keys', 'Set keys as environment variables. This tool only checks whether a variable is set; it never reads the value into a file or shows it.', table(['Source', 'Variable', 'Provider', 'Needed', 'Works without it'], records.flatMap((r) => r.apis.map((a) => [link(r), a.env, a.provider, a.required ? 'required' : 'optional', a.required ? 'no' : 'yes']))));
  page('free-and-paid-classification.md', 'Free and paid', 'Prices were read from each project\'s own documentation and can change.', Object.entries(PRICE).flatMap(([k, t]) => [`## ${t} (${count((r) => r.pricing === k)})`, '', records.filter((r) => r.pricing === k).map(link).join(', '), '']));
  page('capabilities.md', 'Capabilities', 'What you can ask for, and which sources provide it. A higher number means a better fit.', table(['Capability', 'What it does', 'Sources'], capabilities.map((c) => [c.id, c.description, records.filter((r) => r.provides[c.id]).sort((a, b) => b.provides[c.id].strength - a.provides[c.id].strength).map((r) => `${r.id} (${r.provides[c.id].strength})`).join(', ')])));
  return done;
}
