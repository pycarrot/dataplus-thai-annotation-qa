// dump_rows.js — print a range of rows compactly so the AI can proofread them.
// Edit FROM/TO before running (about 22 rows per call fits the ~1500-char output limit).
// Format: <seg><a=O1|b=O2|c=O3…><! if Invalid> text   ( < = [OVERLAP/]  > = [/OVERLAP] )
const FROM = 1, TO = 22;
const R = window.__rows;
if (!R) throw new Error('Run extract_rows.js first');
R.slice(FROM - 1, TO).map(r =>
  r[0] + String.fromCharCode(96 + (parseInt(r[1].slice(1)) || 0)) + (r[2] === 'I' ? '!' : '') + ' ' +
  r[3].replace(/\[OVERLAP\/\]/g, '<').replace(/\[\/OVERLAP\]/g, '>')
).join('\n');
