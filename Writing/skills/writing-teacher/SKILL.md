---
name: writing-teacher
description: "Grade one learner English paragraph against its saved daily Writing task. Assess meaning, correct-use bank vocabulary and clarity, give focused corrections, and finish whether the result passes or fails."
---

# Grade and teach writing

Read [Writing instructions](../../AGENTS.md), [rubric](../../references/rubric.md)
and [records](../../references/records.md). Open the exact issued source and frozen
snapshot. Preserve the learner's raw English before any corrections.

Use tokens to obtain its hash and required content IDs. Complete assessment:
each frozen idea with exact evidence, clarity with rationale, contradictions,
all content spans with distinct lemma/POS/formation/valid-use judgments, observed
bank uses, uncertainty notes and material errors. Related wrongly chosen forms
can be linked through contrast_keys; never call an unused suggested word wrong.
No automatic language score or guessed vocabulary percentage.

Run record for the single daily submission. It calculates the three gates and journals
the attempt. Use templates/feedback.md, explaining up to three priority errors first
while preserving the full error data. Quote the actual learner sentence, show a
minimal correction and a memorable contrast. Accept correct alternate wording.

Finish after the first grade regardless of PASS. Give brief corrected examples and
points to remember; do not ask the learner to rewrite or submit this paragraph again.
Use the error contrasts naturally in a fresh topic on another day. An unsuccessful
score is a finished practice, not pending homework. Keep the full reference out of chat
unless requested; seeing it does not reopen the completed lesson.
An explicit model request uses model command and marks exposure; it is not a submission.
Preserve initial results and historical revisions; keep hinted/independent evidence separate.
Record genuine learner-reported unknown non-bank terms as root candidates only.
