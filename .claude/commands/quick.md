---
description: Generate today's Quick (Daily 12 / Weekly 30 / Monthly 50) per AGENTS.md
argument-hint: "[optional note]"
---

Generate today's Quick for this project.

1. Detect today's local date (Asia/Saigon) with a shell command. State the
   weekday and whether it is the last Friday of the month.
2. If a `QUIZ_<today>_*.md` file already exists, do not generate a new quiz:
   show its questions (not the key) and its status, then stop.
3. Otherwise follow AGENTS.md sections 1-6 exactly: the mandatory startup
   reading order with the large-file rules, schedule rules (Mon-Thu Daily 12,
   Friday Weekly 30, last Friday Monthly 50), the generation priority and the
   allocation in ROTATION_STATE.md / TACTICS_ROTATION_STATE.md. Read exact
   TACTICS_IMPORT_MAP.csv rows for scheduled Tactics targets.
4. Save the quiz as `QUIZ_<date>_<DAILY|WEEKLY|MONTHLY>.md` in the format of
   the latest quiz file (CRLF line endings), then apply the issuance updates:
   HANDOFF.md latest block + History entry, ROTATION_STATE.md current state +
   History entry, TACTICS_ROTATION_STATE.md cursor note, week QUIZ_HISTORY file.
   Issuance changes no bank status, priority or dates.
5. Reply in Vietnamese: the questions with options only (no answer key), the
   answer format `1B 2? 3C`, and one line on any schedule adjustment. Do not commit.

Extra note from the learner (may be empty): $ARGUMENTS
