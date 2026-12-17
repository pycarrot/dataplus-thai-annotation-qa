# dataplus-thai-annotation-qa

An AI agent skill for checking Thai speech transcription / annotation work on the
[DataPlus](https://datapp.ai) workbench before you submit it.

An AI with browser control (e.g. Claude with Claude in Chrome) opens your annotation page,
runs small JavaScript snippets to read every segment (read-only), checks them against the
annotation rules, proofreads the Thai, and tells you which segment to fix.

## What it checks
- Forbidden characters / punctuation, digits (numbers must be words), `ๆ`
- Decomposed sara am (`ํา` instead of `ำ`), double / leading / trailing spaces
- `[OVERLAP/]…[/OVERLAP]` pairs, space before tags, `[N]` at sentence end
- Common Thai misspellings seen in real QC feedback (เพิ่ง, วิดีโอ, ใคร, อิสรภาพ, สี่สิบ …)
- English words list for case / loanword review
- Plus a manual proofread by the AI for likely mis-hearings

## Files
| File | Purpose |
|---|---|
| `SKILL.md` | Instructions for the AI agent |
| `references/rules.md` | Annotation rules summary + lessons from QC rejections |
| `scripts/extract_rows.js` | Reads all segments from the workbench into `window.__rows` |
| `scripts/check_rules.js` | Automatic rule checks |
| `scripts/dump_rows.js` | Prints rows in chunks for proofreading |

## Use
**Claude (claude.ai / Claude Code):** add this folder as a skill, then say
"check my file" and paste your `datapp.ai/workbench/piece/mark.html?...` link.

**Any other AI or manually:** open your mark.html page, open DevTools → Console, paste
`scripts/extract_rows.js`, then `scripts/check_rules.js`. Read the output, or give it to
your AI together with `references/rules.md`.

The scripts never write anything or press any button. Always edit and submit yourself.

## Disclaimer
Unofficial community tool, not affiliated with DataPlus or any client. Rules are a
personal summary and may differ per project — always follow your own project's guidelines.
