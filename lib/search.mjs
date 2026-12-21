// Local text search: stemming, related words and BM25 ranking. No model, no network, no key.
const STOP = new Set('a an the and or of to in on for with my our your their me i we you it its is are be this that these those please can could would should do does did want need help how what why when where who which some any all at by from as into up out about so if then than just get make give there here not no but have has had will let lets us them they he she one'.split(' '));

export function stem(w) {
  if (w.length <= 3) return w;
  let s = w;
  if (s.endsWith('ies') && s.length > 4) s = `${s.slice(0, -3)}y`;
  else if (/(ss|us|is)$/.test(s)) { /* keep */ }
  else if (/(x|ch|sh|ss)es$/.test(s)) s = s.slice(0, -2);
  else if (s.endsWith('s')) s = s.slice(0, -1);
  for (const suf of ['ational', 'ation', 'ator', 'ising', 'izing', 'ise', 'ize', 'ing', 'ed', 'er', 'ment', 'ly', 'ion']) {
    if (s.endsWith(suf) && s.length - suf.length >= 4) { s = s.slice(0, -suf.length); break; }
  }
  if (/(.)\1$/.test(s) && !/(ll|ss)$/.test(s)) s = s.slice(0, -1);
  return s.length > 4 ? s.replace(/[ey]$/, '') : s;
}

export const words = (text) => String(text).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/['’]/g, '').split(/[^a-z0-9+#.]+/).map((w) => w.replace(/^\.+|\.+$/g, '')).filter(Boolean);
export const tokens = (text) => words(text).filter((w) => !STOP.has(w)).map(stem);

// Everyday words that mean nearly the same. A related word counts for less than the word itself.
const GROUPS = [
  'repo repository codebase project', 'website site webpage page', 'app application', 'bug defect error fault', 'crash fail broken', 'fix repair solve',
  'diagram draw drawing chart visualise visualize sketch', 'dependency relationship connection', 'buy purchase checkout order cart', 'login signin signup authentication auth',
  'picture image screenshot photo', 'spreadsheet excel xlsx csv', 'scrape crawl extract collect harvest pull', 'fast quick speed slow performance latency',
  'secure security vulnerability hack attack exploit', 'secret credential password token', 'colour color palette', 'font typography', 'ugly pretty beautiful nice polish',
  'iphone ios ipad', 'android phone mobile', 'copy wording text', 'tagline slogan headline', 'customer lead prospect client', 'resume cv', 'job career vacancy', 'learn study teach course tutorial',
  'summarise summarize summary shorten', 'video clip animation animated movie', 'slide deck powerpoint presentation', 'document doc documentation', 'readme guide manual', 'test testing qa verify',
  'price pricing cost', 'free zero gratis', 'research investigate study compare', 'recent latest new lately trend', 'paper article publication', 'supplier vendor', 'traffic load visitor', 'layout visual ui interface',
  'internal inside', 'module component service', 'mockup wireframe prototype design', 'natural human', 'short concise brief', 'audit assessment', 'agent assistant bot', 'duplicate duplicated repeated',
];
const RELATED = new Map();
for (const g of GROUPS) { const s = [...new Set(g.split(' ').map(stem))]; for (const w of s) RELATED.set(w, [...new Set([...(RELATED.get(w) || []), ...s.filter((x) => x !== w)])]); }

// Words found in requests of every kind. They count, but should not decide alone.
const COMMON = new Set('new month year week day time user people page project file app application website site team product report write create build run work add change update line part last next name number company start open show main current system data code tool model minute second'.split(' ').map(stem));
export const commonness = (t) => (COMMON.has(t) ? 0.45 : 1);
// Meanings that are carried by a pattern rather than a word.
const PATTERNS = [[/\b\d[\d,.]*\s*(k|lakh|million)?\+?\s+(concurrent\s+)?(users|people|requests|visitors|customers)\b/i, 'concurrent load'], [/\b(4\d\d|5\d\d)\s+(error|status|response)|\berror\s+(4|5)\d\d\b/i, 'error debug'], [/\b\d{3,}\s+lines\b/i, 'refactor'], [/\b(\d+|two|three|four|five|several|many)\s+(ai\s+)?agents\b/i, 'multiple agents orchestrate']];
export function queryTerms(text) {
  const q = new Map();
  const raw = tokens(`${text} ${PATTERNS.filter(([re]) => re.test(text)).map(([, add]) => add).join(' ')}`);
  for (const t of raw) q.set(t, commonness(t));
  for (const t of raw) for (const r of RELATED.get(t) || []) if (!q.has(r)) q.set(r, 0.35 * commonness(t));
  return { raw, weights: q };
}

// docs: [{ id, fields: [[text, weight], ...] }]
export class Index {
  constructor(docs) {
    this.docs = docs.map((d) => {
      const tf = new Map();
      let len = 0;
      for (const [text, w] of d.fields) for (const t of tokens(text)) { tf.set(t, (tf.get(t) || 0) + w); len += w; }
      return { id: d.id, tf, len };
    });
    this.avg = this.docs.reduce((s, d) => s + d.len, 0) / (this.docs.length || 1);
    this.df = new Map();
    this.post = new Map();
    this.docs.forEach((d, i) => { for (const t of d.tf.keys()) { this.df.set(t, (this.df.get(t) || 0) + 1); (this.post.get(t) || this.post.set(t, []).get(t)).push(i); } });
  }
  idf(t) { const n = this.df.get(t) || 0; return Math.log(1 + (this.docs.length - n + 0.5) / (n + 0.5)); }
  search(text, { limit = 20 } = {}) {
    const { weights } = queryTerms(text);
    const score = new Map();
    for (const [t, w] of weights) for (const i of this.post.get(t) || []) {
      const d = this.docs[i], tf = d.tf.get(t);
      score.set(i, (score.get(i) || 0) + w * this.idf(t) * (tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * d.len / this.avg)));
    }
    return [...score].map(([i, s]) => ({ id: this.docs[i].id, score: s })).sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : 1)).slice(0, limit);
  }
}
