// extract_rows.js — run in the DataPlus mark.html tab (Claude in Chrome: javascript_tool).
// Reads every segment row of the currently opened piece (READ ONLY — never clicks Save/Submit)
// and stores them in window.__rows as [segNo, role, 'V'|'I', text].
// Returns a short summary string.
await new Promise(r => setTimeout(r, 4000)); // let the workbench iframe finish loading
const d = document.querySelector('iframe')?.contentDocument;
if (!d) throw new Error('Workbench iframe not found — is the mark.html page fully loaded and logged in?');
const nx = d.querySelectorAll('.btn-next')[0]; // first pager = segment table pager
const grab = () => [...d.querySelectorAll('tr')]
  .filter(r => r.querySelector('input'))
  .map(r => {
    const t = r.querySelector('textarea');
    return [r.cells[0].innerText.trim(), r.querySelector('input').value,
            /Invalid/.test(r.innerText) ? 'I' : 'V', t ? t.value : ''];
  });
const out = [];
let guard = 0;
while (guard++ < 60) {
  out.push(...grab());
  if (!nx || nx.disabled) break;
  nx.click();
  await new Promise(r => setTimeout(r, 500));
}
window.__rows = out;
const roles = {};
out.forEach(r => roles[r[1]] = (roles[r[1]] || 0) + 1);
`rows=${out.length} roles=${JSON.stringify(roles)} first="${out[0]?.[3] ?? ''}"`;
