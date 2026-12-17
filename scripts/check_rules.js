// check_rules.js — run AFTER extract_rows.js in the same tab.
// Automatic rule checks for Thai colloquial speech annotation.
// Output is kept short because javascript_tool truncates long results (~1500 chars).
const R = window.__rows;
if (!R || !R.length) throw new Error('Run extract_rows.js first');
const TAGS = /\[OVERLAP\/\]|\[\/OVERLAP\]|\[N\]|\[HM\]/g;
const found = {};               // problem -> [seg numbers]
const add = (k, n) => (found[k] = found[k] || []).push(n);
const english = new Set();
for (const [n, role, v, t] of R) {
  const s = t.replace(TAGS, '');
  if (!t.trim()) add('EMPTY text', n);
  if (/ๆ/.test(t)) add('ๆ (write word twice: จริงจริง)', n);
  if (/\u0E4D\u0E32/.test(t)) add('ํา decomposed (use ำ)', n);
  if (/[0-9๐-๙]/.test(t)) add('digit (write numbers as words)', n);
  const bad = s.match(/[^\u0E00-\u0E7Fa-zA-Z ,.?!']/g);
  if (bad) add('illegal char ' + [...new Set(bad)].join(''), n);
  if (/[,?.!]/.test(s)) add('punctuation (client prefers spaces)', n);
  if (/  /.test(t)) add('double space', n);
  if (/^\s/.test(t)) add('leading space', n);
  if (/\s$/.test(t)) add('trailing space', n);
  if (/[^ ]\[OVERLAP\/\]/.test(t)) add('no space before [OVERLAP/]', n);
  if (/[^ ]\[N\]/.test(t)) add('no space before [N]', n);
  if (/\[N\]/.test(t) && !/\[N\]$/.test(t)) add('[N] not at end', n);
  if (/\[N\]/.test(t) && !s.trim()) add('[N] on segment with no speech', n);
  const o = (t.match(/\[OVERLAP\/\]/g) || []).length, c = (t.match(/\[\/OVERLAP\]/g) || []).length;
  if (o !== c) add('OVERLAP open/close mismatch', n);
  if (/\[OVERLAP\/\]\s*\[\/OVERLAP\]/.test(t)) add('empty OVERLAP', n);
  if (/\[[^\]]*\]/.test(t.replace(TAGS, ''))) add('unknown tag', n);
  if (v === 'I') add('Invalid segment (confirm intended)', n);
  // common Thai misspellings seen in QC feedback
  if (/พึ่ง(?!พา)/.test(t)) add('พึ่ง → เพิ่ง? (unless meaning rely on)', n);
  if (/วีดีโอ|วีดิโอ/.test(t)) add('วีดีโอ → วิดีโอ', n);
  if (/ไคร|ไจ(?!ไจ)/.test(t)) add('ไม้มลาย→ไม้ม้วน? (ใคร ใจ)', n);
  if (/สีสิบ|เนาะ|มั่งคลัง|อิสระภาพ|โต้ช|ว๊/.test(t)) add('known misspelling (สี่สิบ เนอะ มั่งคั่ง อิสรภาพ โค้ช ว้)', n);
  if (/elearning/i.test(t)) add('elearning → e learning (client feedback)', n);
  (s.match(/[A-Za-z][A-Za-z']*/g) || []).forEach(w => english.add(w));
}
const roles = {};
R.forEach(r => roles[r[1]] = (roles[r[1]] || 0) + 1);
const lines = Object.entries(found).map(([k, v]) => `${k}: ${v.join(',')}`);
`rows=${R.length} roles=${JSON.stringify(roles)}\n` +
(lines.length ? lines.join('\n') : 'No automatic issues found') +
`\nEnglish words (check case/loanword policy): ${[...english].join(', ') || '-'}`;
