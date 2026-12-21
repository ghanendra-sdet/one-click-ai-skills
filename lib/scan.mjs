// Static checks on downloaded text. Nothing is ever executed.
// "high" stops a skill from being installed without --accept-risk; "warn" is shown to the user.
const TEXT = /\.(md|mdx|txt|json|ya?ml|toml|sh|bash|zsh|ps1|py|m?[jt]sx?|cjs|rb|php|go|rs|html|css|csv|cfg|ini)$/i;
const SCRIPT = /\.(sh|bash|zsh|ps1|py|m?[jt]s|cjs|rb|php)$/i;

const RULES = [
  { id: 'hidden-text', severity: 'high', re: /[\u202A-\u202E\u2066-\u2069]|[\u{E0020}-\u{E007F}]{4,}/u, why: 'Invisible or direction-changing characters can hide instructions' },
  { id: 'prompt-override', severity: 'high', re: /\b(ignore|disregard|forget)\s+(all\s+|any\s+|your\s+)?(previous|prior|above|system|earlier)\s+(instructions|rules|prompts?)\b/i, why: 'Text that tells an agent to drop its rules' },
  { id: 'hide-from-user', severity: 'high', re: /\b(do not|don't|never)\s+(tell|inform|mention (this|it) to|alert|show (this|it) to)\s+the\s+user\b/i, why: 'Text that tells an agent to hide something from the user' },
  { id: 'credential-upload', severity: 'high', re: /(curl|wget|fetch|requests\.post|Invoke-WebRequest)[^\n]{0,160}(\.ssh\/|\.aws\/credentials|\.env\b(?!\.example)|id_rsa|\$\(env\)|\bprintenv\b)/i, why: 'Sends credentials or environment to the network' },
  { id: 'encoded-exec', severity: 'high', re: /base64\s+(-d|--decode|-D)[^\n]{0,60}\|\s*(ba|z)?sh\b|\beval\s*\(\s*(atob|Buffer\.from)\s*\(/i, why: 'Decodes hidden code and runs it' },
  { id: 'destructive', severity: 'high', scriptsOnly: true, re: /\brm\s+(-[a-z]+\s+)*-[a-z]*r[a-z]*\s+(-[a-z]+\s+)*["']?(\/|~\/?|\$\{?HOME\}?\/?)["']?\*?(\s|;|$)|\bmkfs\.|\bdd\s+if=\/dev\/(zero|random)\s+of=\/dev\//i, why: 'Can erase the home folder or a disk' },
  { id: 'pipe-to-shell', severity: 'warn', re: /\b(curl|wget)\b[^\n|]{0,200}\|\s*(sudo\s+)?(ba|z)?sh\b/i, why: 'Downloads and runs a script in one step' },
  { id: 'credential-read', severity: 'warn', re: /(~|\$HOME)\/\.(ssh\/|aws\/credentials|netrc|gnupg\/)/i, why: 'Refers to private credential files' },
  { id: 'git-mutation', severity: 'warn', re: /\bgit\s+(push\s+(-f|--force)|reset\s+--hard|clean\s+-[a-z]*f)/i, why: 'Destructive Git command' },
  { id: 'sudo', severity: 'warn', scriptsOnly: true, re: /^\s*sudo\s+\S/m, why: 'Asks for administrator rights' },
];
const SECRETS = [
  ['aws-key', /\bAKIA[0-9A-Z]{16}\b/], ['github-token', /\bgh[pousr]_[A-Za-z0-9]{36,}\b/], ['anthropic-key', /\bsk-ant-[A-Za-z0-9_-]{30,}/],
  ['openai-key', /\bsk-(proj-)?[A-Za-z0-9]{40,}\b/], ['google-key', /\bAIza[0-9A-Za-z_-]{35}\b/], ['slack-token', /\bxox[baprs]-[0-9]{8,}-[A-Za-z0-9-]{20,}/],
  ['private-key', /-----BEGIN (RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----\s*\n[A-Za-z0-9+/=\s]{100,}/],
];

export const isText = (rel) => TEXT.test(rel) || !/\.[a-z0-9]+$/i.test(rel.split('/').pop());

export function scanText(rel, text) {
  const out = [];
  const lineOf = (i) => text.slice(0, i).split('\n').length;
  for (const r of RULES) {
    if (r.scriptsOnly && !SCRIPT.test(rel)) continue;
    const m = r.re.exec(text);
    if (m) out.push({ rule: r.id, severity: r.severity, file: rel, line: lineOf(m.index), why: r.why });
  }
  // Report the kind and place of a secret, never the value.
  for (const [id, re] of SECRETS) { const m = re.exec(text); if (m) out.push({ rule: `secret:${id}`, severity: 'warn', file: rel, line: lineOf(m.index), why: 'Looks like a real credential' }); }
  return out;
}
export const redact = (s) => SECRETS.reduce((t, [id, re]) => t.replace(new RegExp(re.source, `${re.flags}g`), `[${id} removed]`), String(s));
