---
name: writing-learning-tracker
description: "Record one daily Writing lesson and its single grade, track hinted versus independent word use and progressive help levels, and review real Writing progress without reopening failed paragraphs."
---

# Track writing practice

Read [records](../../references/records.md) and [levels](../../references/levels.md).
Use state/history.jsonl as source of truth; progress.json/recovery.json are derived
Writing views. These are not root Quick vocabulary/score files.

issue journals the exact task without a score. record saves the original, assessment
and calculated score, journals one graded attempt and rebuilds views.
Same ID/attempt/text/assessment is idempotent; conflicting data is rejected.
A failed/interrupted write is inspected rather than overwritten. Never fabricate history.

One practice per local day, one grade per lesson: close on PASS or failure.
Do not leave a failed grade pending for a rewrite. Today's grading of an older
paragraph also uses today's allowance. Keep errors for future fresh topics.

Three independent initial passes on distinct topic families and dates qualify for one hint
reduction; another block at minimum hints qualifies for a level increase.
Revisions/model-seen attempts never advance a streak. Two initial failures increase
help within the same level. A user override is logged, not silently applied to old tasks.

Track observed words as hinted-correct, independent-correct, wrong or corrected with
feedback. Recovery reductions need two independent correct uses on different lessons
and dates, moving one priority step. Hints, a model or previous correction prevent
independent credit in that lesson. Never automatically change root P1/P2/P3.

When the learner requests progress, show real initial outcomes and any historical revisions, family
rotation, hint level and unresolved error patterns. No issued lessons means say no
writing attempt recorded. Use close to finish the currently graded lesson under
this preference, or to archive an unsubmitted older task when a fresh daily topic
is requested. Preserve the score; never invent a fail for an unsubmitted task.
