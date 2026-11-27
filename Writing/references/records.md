# Records and evidence

Read when saving, issuing, grading, revealing a model or updating state.

## Paths

IDs: WR-YYYY-MM-DD-NN, local Asia/Saigon date. drafts/ is authoring workspace.
sessions/ID/lesson.json freezes Vietnamese text, idea rubric, hints, targets,
allowed named entities, level and snapshot. learner.md contains only learner-facing
instructions. teacher/reference.txt and reference-assessment.json stay out of chat.
attempts/001.original.txt preserves the user's exact English text; assessment.json and
score.json belong to that attempt. feedback/001.md is written by the teacher.
Default: one submitted attempt and one grade per lesson. After grading, the lesson
is finished even if it fails. Preserve any historical later attempts, but do not
request or create a rewrite by default.

state/history.jsonl is the authoritative append-only event log. state/progress.json
and state/recovery.json are derived views. The CLI rebuilds them from events after each
commit and before changes, so a failed view write can be repaired by replay.
Do not manually invent or patch a pass streak. Concurrent writers use a lock; if it
remains after interruption, inspect the journal and session before removing that one lock.
An orphan session/attempt directory after interruption is not silently adopted.

## lesson.json

See templates/lesson.json. Required: id, local_date, timezone, level, topic_family,
subtopic, genre, scenario_kind (hypothetical/general/current_affairs), vietnamese,
bank_snapshot, bank_sha256, target_keys, hints, ideas and allowed_entities.
Idea: id, text_vi, weight >0, essential boolean. Hint: lemma, bank_key, pos, meaning_vi,
optional chunk. Keys are unit|prefix_group|word from the snapshot. Use 2–3 targets initially;
hints include those targets. Every target/hint must be eligible and POS compatible.
Current affairs adds sources [{url, as_of, claim}] with verified factual claims.
Root status hashes in the snapshot capture issuance eligibility; don't edit snapshots.

## assessment.json

See templates/assessment.json; the template is a field guide, not a score.
- text_sha256 must match exact UTF-8 text bytes; use tokens command to obtain it.
- reviewed=true confirms the teacher actually judged meaning/POS/clarity.
- meaning: exactly one {idea_id, score:0|0.5|1, evidence, note} per frozen idea.
  Positive credit needs an exact evidence quote from the original.
- clarity: {score:0..4, rationale}; critical_contradictions: [{idea_id,evidence,note}].
- lexical_units: {token_ids:[...], lemma, pos, formation:identity|inflection,
  correct:boolean, note}. Use the token IDs from tokens; contiguous spans, no overlap.
  Cover every required content token including wrong/non-bank words.
- observations: [{bank_key, outcome:correct|wrong, token_ids, note}].
  Only actual observed bank uses; correct observations must correspond to correct ledger
  uses. Wrong actual uses may also list contrast_keys for the expected paired term.
  Unused suggestions do not count as a failed word.
- All used targets and all wrong bank uses require an observation before record.
  Correct observations cannot hide a wrong use of the same lemma elsewhere.
- uncertain_keys: bank keys the learner explicitly marked uncertain; never assume.
- Optional function_corrections: [{token_id, correction, note}] for a reviewed
  one-edit/transposition spelling error in a closed-class word (e.g. Eatch -> Each).
  The source must not be a known bank lemma, the correction must be in the closed-class
  list, and errors must retain the exact typo/correction. Exclude that token from the
  content ledger; do not hide genuine content words or suppress the spelling feedback.
- errors: [{quote, correction, explanation_vi, bank_keys}]. Include material errors;
  referenced keys become correction hints for subsequent attempts in the same lesson.
No script claims to infer semantic correctness. Poor/unreviewed annotations are rejected
or kept pending, not replaced by a plausible fake score.

## Commands and display

snapshot saves a deduplicated immutable bank snapshot; topic and bank are read-only.
issue validates all gates on the reviewed reference, saves the session and records issued.
Daily quota uses actual local practice dates: an issued lesson or a graded older lesson
consumes today's allowance. Next-day fresh requests can archive older unsubmitted
prompts without inventing scores. Ordinary Writing today is not a quota override.
record computes the learner score, preserves the original and appends one graded event.
Repeating the identical attempt is idempotent, including a retry without an explicit
attempt number when the latest raw text is identical; conflicting assessment is rejected.
record never overwrites a previous attempt. After one grade, changed resubmissions are
blocked by default. Only a later explicit learner override with a reason may allow an
exception; never offer it as routine follow-up. Attempts belong to real issued lessons.
model records model-shown before returning the reference. Subsequent independent evidence
is disabled. An explicit model request is sufficient; no extra approval dialogue.
feedback markdown is written after record and may show only the three priority errors first.

Read live root Recovery when planning; Writing recovery is additional production evidence.
Only non-hinted, initial, model-unseen, unmarked correct uses on different lessons/dates
can reduce Writing recovery. Root P1 is not cleared by a hinted Writing pass.
Unknown outside words go to root candidates with lesson/context; never auto-promote.
