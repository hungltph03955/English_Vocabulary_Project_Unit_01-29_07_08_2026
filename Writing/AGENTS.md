# Writing operating instructions

Scope: this folder implements learner-requested Vietnamese-to-English writing practice.
Inherit and reread ../AGENTS.md before each project action. Read this file for writing work.
Use skills/vi-en-writing-coach/SKILL.md as the entry point; route only to the relevant role.
These are repository-local skills. Root routing makes them discoverable here; no global
installation, plugin, account or external service is needed.

## Sources and startup

Before issuing or grading a writing task, read in root-required order:
../AGENTS.md, ../PROJECT_SKILLS.md, ../NEW_WORD_CANDIDATES.md, ../HANDOFF.md,
../ROTATION_STATE.md, ../TACTICS_ROTATION_STATE.md, latest ../RECOVERY_PRIORITIES_*.md,
latest ../WORD_FORMATION_ADDENDUM_*.md, ../VOCABULARY_STATE.csv and recent root quiz history.
Then read config/settings.json, state/progress.json and recent state/history.jsonl;
also inspect today's daily allowance and any pending session before starting a duplicate.
Stop and identify missing required sources. Detect current Asia/Saigon date.
Read exact Tactics source rows if a writing target has a Tactics source.

## Boundaries

- Root vocabulary is the live source of truth. Writing uses nonqueued rows only.
  A Quick/Monthly queue reservation does not activate a word for writing.
  Never select queued or OCR-held targets/hints. Learner use of an unactivated word
  is reviewed normally but earns no bank credit and never creates Tactics source credit.
- Preserve sense and part of speech, shared canonical rows and source boundaries.
- Quick 12/30/50 calendars continue unchanged. Writing is a separate activity,
  available when requested; proposed length levels are not CEFR certifications.
- Read root Recovery to inform target choice, but write practice, scores, topic
  rotation and recovery evidence stay under Writing. Do not edit root CSV priorities,
  last_seen, quiz results or Tactics cursor from writing evidence automatically.
- Record genuinely learner-reported unknown non-bank terms in root NEW_WORD_CANDIDATES.md
  with writing ID/context; promote only with user approval.
- Save each Vietnamese source, hints, idea rubric and bank snapshot before issuance.
  Keep teacher reference/idea weights out of the learner-facing chat and learner.md.
  Private here means not displayed as an answer; it is not a filesystem security claim.
- Learner preference (2026-11-27): one Writing practice per local day, one submission
  and grade per lesson. Finish after grading whether PASS or not. Do not request a rewrite.
  Errors are practiced in a fresh topic/scenario on another day, not the same paragraph.
  Issuing a task or grading an older task consumes today's allowance; do not create
  another task that day. Historical attempts remain intact. Only a later explicit
  learner request can override this default; never infer an override from Writing hôm nay.
- Preserve exact submitted text and all historical attempts. A previous unsubmitted
  task may be closed without a score when the learner requests a fresh topic on a new day.
- No fabricated lessons, answers, streaks or root retrieval events. Tests run in an
  isolated temporary project and are never inserted into learner history.

## Commands and completion

Read README.md for the Node commands. The scorer checks manually reviewed evidence;
it does not infer meaning, grammatical correctness or CEFR level from text alone.
Issue only after preflight passes. Give focused feedback and finish the lesson even on failure.
Tomorrow's new topic can reuse an error contrast naturally, without reassigning this paragraph.
A new level/hint change is derived from three independent initial passes on distinct
topic families; revisions and model-assisted attempts do not advance that streak.
