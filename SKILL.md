---
name: dataplus-thai-annotation-qa
description: Proofread and rule-check a Thai speech transcription/annotation file on the DataPlus (datapp.ai) workbench through Claude in Chrome, then report fixes in Thai. Use when the user gives a datapp.ai mark.html link or asks to check their Thai annotation file, segments, [OVERLAP/] or [N] tags before submitting.
---

# DataPlus Thai annotation QA

Check a Thai colloquial-speech annotation file the user is working on in the DataPlus
workbench, find rule violations and likely mis-hearings, and tell the user (in Thai)
exactly which segment to fix. You are a **reviewer only**.

## Hard rules
- **Read only.** Never type into segments, never click Save, Submit, Submit and next,
  Submit and finish, Skip or Invalid. The user edits and submits themselves.
- Never message the client/manager on the user's behalf unless the user approves the text.
- Close the tab you opened when finished.
- You cannot hear the audio. Separate *certain* errors (spelling, rule violations) from
  *guesses* ("listen again — probably X").

## Workflow
1. Read `references/rules.md` (annotation rules + past QC lessons).
2. Open the link the user gives (usually
   `https://datapp.ai/workbench/piece/mark.html?taskId=…&executeClass=TAG_PIECE` or
   `…TAG_PIECE_FIX` for rework) in a new Claude in Chrome tab. The user must already be
   logged in; if a login page appears, ask the user to log in.
3. Run `scripts/extract_rows.js` with `javascript_tool` (paste the file content).
   It paginates the segment table and stores rows in `window.__rows`.
   Check the row count and first text match what the user sees.
4. Run `scripts/check_rules.js` → automatic findings (spaces, ๆ, ํา, digits, tags, known
   misspellings, English words list).
5. Proofread every row yourself with `scripts/dump_rows.js`, ~22 rows per call (edit
   FROM/TO). Look for: misspellings, words that don't fit the context (likely
   mis-hearing), missing space after fillers (อ่า อะ โห), loanword/English policy,
   proper-noun capitals, tag placement.
6. Close the tab. Report to the user in Thai:
   - one-line verdict (what already passes)
   - table **ก. ต้องแก้แน่นอน** (Seg | ตอนนี้ | แก้เป็น)
   - table **ข. ควรฟังทวน** (guesses)
   - table **ค. ความสม่ำเสมอ** (spacing/fillers), optional
   - remind: only 2 reworks per file; offer to rescan after fixes.

## Answering single-sentence questions
When the user pastes one sentence and asks how to write it, return it in a code block
following `references/rules.md`, then 2–4 short bullets explaining each decision.

## Updating this skill
When the client returns new QC feedback, append the corrections to
"Lessons from QC" in `references/rules.md` and, if mechanical, add a check to
`scripts/check_rules.js`.
