// What a source needs, and what this machine already has. Only looks; never installs.
import { which, run } from './core.mjs';

const RUNTIMES = {
  node: { cmds: ['node'], min: 18, hint: 'https://nodejs.org' }, node24: { cmds: ['node'], min: 24, hint: 'Node 24 or newer: https://nodejs.org' },
  python: { cmds: ['python3', 'python'], hint: 'https://www.python.org/downloads/' }, 'python3.12': { cmds: ['python3.12', 'uv'], hint: 'uv python install 3.12' },
  uv: { cmds: ['uv'], hint: 'https://docs.astral.sh/uv/' }, docker: { cmds: ['docker'], hint: 'https://docs.docker.com/get-docker/' }, git: { cmds: ['git'], hint: 'https://git-scm.com' },
  rust: { cmds: ['cargo'], hint: 'https://rustup.rs' }, go: { cmds: ['go'], hint: 'https://go.dev/dl/' }, ffmpeg: { cmds: ['ffmpeg'], hint: 'https://ffmpeg.org/download.html' },
  claude: { cmds: ['claude'], hint: 'Claude Code: https://code.claude.com' }, codex: { cmds: ['codex'], hint: 'OpenAI Codex CLI' }, n8n: { cmds: ['n8n'], hint: 'Your own n8n instance (local or hosted)' },
};
const memo = new Map();
export function hasRuntime(name) {
  if (memo.has(name)) return memo.get(name);
  let ok;
  if (name === 'linux') ok = process.platform === 'linux';
  else {
    const r = RUNTIMES[name];
    const cmd = r?.cmds.find(which);
    ok = Boolean(cmd) && (!r.min || Number(process.versions.node.split('.')[0]) >= r.min || nodeMajor() >= r.min);
  }
  memo.set(name, ok);
  return ok;
}
const nodeMajor = () => Number(run('node', ['--version']).stdout?.match(/^v(\d+)/)?.[1] ?? 0);

export function requirements(rec, env = process.env) {
  const runtimes = rec.runtimes.map((name) => ({ name, ok: hasRuntime(name), hint: RUNTIMES[name]?.hint ?? (name === 'linux' ? 'Linux only upstream' : '') }));
  // Only whether a variable is set is reported, never its value.
  const apis = rec.apis.map((a) => ({ ...a, set: Boolean(env[a.env]) }));
  return { runtimes, apis, missing: [...runtimes.filter((r) => !r.ok).map((r) => r.name), ...apis.filter((a) => a.required && !a.set).map((a) => a.env)] };
}

const CLI_OF = { graphify: 'graphify', markitdown: 'markitdown', fabric: 'fabric', scrapling: 'scrapling', crawl4ai: 'crwl', strix: 'strix', 'reverse-api-engineer': 'reverse-api-engineer', keploy: 'keploy', 'context-mode': 'context-mode', spider: 'spider', 'hermes-agent': 'hermes' };
export const toolInstalled = (rec) => Boolean(CLI_OF[rec.id] && which(CLI_OF[rec.id]));
