# Thai colloquial speech annotation rules (DataPlus workbench projects)

Summary of the project's Implementation Plan, Notes.docx and real QC feedback.
When the client sends new feedback, add it to "Lessons from QC" at the bottom.

## Segmentation
- One sentence per segment, about 5–6 s, ideally ≤ 8 s.
- Leave ~0.1 s silence at each edge (≤ 0.15 s). Never clip speech.
- A pause > 2 s must be split into separate segments.
- Different speakers always go in separate segments. The tool may not allow overlapping
  regions: give the overlapped stretch to the dominant speaker and start the other
  speaker's segment after it.
- Pure music / pure laughter / silence: no segment (delete it).

## Speaker / validity
- Roles O1, O2, O3… plus gender. Valid by default.
- Invalid when speech is unintelligible or heavily overlapped.

## Labels
- `[N]` noise (cough, sneeze, sigh mid-utterance, loud background music) — at the END of
  the sentence, with a space before it: `…นะครับ [N]`. Never on a segment without speech.
- `[OVERLAP/]…[/OVERLAP]` wraps only the main speaker's own words that someone else talks
  over. Put a space BEFORE `[OVERLAP/]` (unless it starts the segment).
- `[HM]` only for the speaker rapping — not for background music.
- Laughter is NOT transcribed and has no tag. Lip smacks / saliva: no tag.

## Text
- Only `, . ? ! '` are allowed, but the client prefers spaces between phrases and
  rejected commas and `?` — use spaces instead.
- Numbers as words: สี่สิบ, ยี่สิบต้นต้น, สิบเปอร์เซ็นต์.
- No ๆ: repeat the word (จริงจริง, มากมาก, สุดสุด, ใหม่ใหม่).
- Fillers and stutters as heard, separated by spaces: `อ่า อันนี้`, `โถม ถาโถม`, `s-smart`.
- Colloquial words as spoken: ยังไง, เนี่ย, อ่ะ, ฮะ, เนอะ (not เนาะ).
- Correct Thai spelling still matters: เพิ่ง (not พึ่ง), วิดีโอ, ใคร (ไม้ม้วน), อิสรภาพ,
  มั่งคั่ง, สี่สิบ, ครอบคลุม. Use the single character ำ, not ํ + า.

## English / loanwords
- Common Thai loanwords stay Thai: แชร์ เซ็ต สกิล สไตล์ ฟรีแลนซ์ ไฟแนนซ์ เครดิตบูโร ฮอร์โมน แพ็คเกจ ใบเซอร์.
- Specialised terms spoken in English: lowercase English — monitor, metabolic, process, first jobber, resume.
- Proper nouns keep conventional capitals: Longevity (client capitalised it), LinkedIn, SET.
- Spelled-out letters: separated by spaces — `Q R`, `S E T` (if pronounced letter by letter).
- Client feedback: `SET e learning` (not `elearning`).

## Accuracy targets
Words 98 %, punctuation 99 %, speaker roles 97 %, labels 90 %, entities 99 %.
Only 2 reworks allowed per file.

## Lessons from QC (real rejections)
1. File 1: commas/`?` removed; ลองจิวิตี้→Longevity; สั้น ๆ→สั้นสั้น; หลีก→lead; จริงๆ→จริงจริง; เนาะ→เนอะ.
2. File 2: พอเวล→พอเลเวล, จำแน่→จำแนก, ที่เป็นนี่→ที่เป็นหนี้, รายรับประจ่าย→รายรับรายจ่าย,
   เห็นไข→เห็นใคร, เข้าที่ระวัง→เข้าที่เข้าทาง, อิสระภาพ→อิสรภาพ, เริ่มสัก→เริ่มศึกษา,
   มั่งคลัง→มั่งคั่ง, สีสิบ→สี่สิบ; SET elearning→SET e learning; space before every
   `[OVERLAP/]` and before `[N]`.
