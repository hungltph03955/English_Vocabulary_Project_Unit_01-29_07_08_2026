---
name: vi-en-writing-coach
description: "Issue or grade one daily Vietnamese-to-English Writing practice using this project's vocabulary bank, or review Writing progress. Finish after one grade and reuse errors in future new topics; use the existing Quick workflow for multiple-choice quizzes."
---

# Vietnamese-to-English writing coach

Read [Writing AGENTS](../../AGENTS.md) and complete its startup. This is the
orchestrator for one learner; roles below are operating modes, not delegated agents.

## Route the request

- New paragraph: [topic planner](../writing-topic-planner/SKILL.md), then
  [vocabulary planner](../writing-vocabulary-planner/SKILL.md),
  [prompt writer](../writing-prompt-writer/SKILL.md) and
  [prompt reviewer](../writing-prompt-reviewer/SKILL.md).
- Submitted English: [teacher](../writing-teacher/SKILL.md), then
  [tracker](../writing-learning-tracker/SKILL.md).
- Progress/hint/level request: tracker, reading [levels](../../references/levels.md).
- A request for a model: use model command for that session, record exposure,
  then display the reference. Do not interpret a model request as a submitted attempt.

## Issue

Check progress/daily allowance first. One practice per local day; one grade ends the
lesson, even on failure. If today's practice is complete, acknowledge completion and
wait for a new request on another day. Do not generate or schedule an extra task.
An unsubmitted task from an older day need not block a requested fresh daily topic;
close it without a score. Do not carry a failed paragraph forward as rewrite homework.
Choose a topic with the current level/hints; pick eligible vocabulary by learning need.
Create a dated WR-ID draft, frozen bank snapshot, natural Vietnamese paragraph, five
initial idea units, English reference and its reviewed assessment.
Run check --preflight, then issue; display only the generated learner.md.
No lesson is issued if feasibility, source truth or a scoring gate fails.

## Grade

Identify the saved lesson and preserve the original text. If more than one pending
lesson could match, ask which ID rather than guess. Annotate meaning, lexical uses and
clarity; run record to calculate and save the result.
Report the three gates, essential-idea outcome, focused errors and short takeaways.
Finish the lesson; no rewrite request. Carry relevant contrasts into future new topics.
Use the reference as one feasibility witness, accepting any valid learner paraphrase.
Read [rubric](../../references/rubric.md) and [records](../../references/records.md).

## Learning evidence

A suggested word used correctly is supported use; independent evidence requires an
initial, model-unseen, unmarked use of a word not supplied in hints. Rewrites do not
raise the pass streak. Root bank statuses, Quick schedule and Tactics cursor are
read-only for this workflow. All real Writing events are journaled under Writing.
