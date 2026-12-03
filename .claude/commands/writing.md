---
description: Issue today's Vietnamese-to-English Writing lesson per Writing/AGENTS.md
argument-hint: "[optional note]"
---

Issue today's Writing lesson (same as the request `Writing hôm nay`).

1. Detect today's local date (Asia/Saigon) with a shell command.
2. Read Writing/AGENTS.md, Writing/README.md and
   Writing/skills/vi-en-writing-coach/SKILL.md, then follow their startup
   sources and only the role skills the entry point routes to.
3. Check today's daily allowance and any pending session first. If a lesson
   was already issued or graded today, do not create another one: show the
   existing learner-facing lesson (or say today's allowance is used), then stop.
4. Otherwise run the documented Node workflow (`node Writing/scripts/writing.mjs`:
   bank, topic, snapshot, check --preflight, issue). Issue only after preflight
   passes. Keep the teacher reference and idea weights out of the reply.
   Avoid hints that would reveal answers of a pending Quick.
5. Reply in Vietnamese with the learner-facing lesson only: the Vietnamese
   paragraph, the expected length and the hints. Writing never changes root
   quiz state. Do not commit.

Extra note from the learner (may be empty): $ARGUMENTS
