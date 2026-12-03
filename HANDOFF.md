# English Vocabulary Project - HANDOFF

## Current state

After every issuance, grading or update, replace `### Latest result and next
quiz` and add the dated entry directly below `## History (newest first)`. Keep
the other subsections; change them only when their facts change. Startup reads
stop at History.

Date: Thursday 2026-12-03
Package: `English_Vocabulary_Project_Unit_01-29_07_08_2026.zip`
Current scope: Unit 01-66 plus Tactics Units 01-24
Agent: Claude Code (migrated from Codex 2026-11-30; Codex baseline commit d77f54b)

This handoff supersedes the 2026-07-31 package while preserving it under
`source_material/package_2026-07-31/`.

### Mandatory startup

`AGENTS.md` is in context through `CLAUDE.md`. Follow its sections 1-2,
including the large-file reading rules. Read in this order:

1. `PROJECT_SKILLS.md`
2. `NEW_WORD_CANDIDATES.md`
3. `HANDOFF.md`: this `## Current state` section only
4. `ROTATION_STATE.md`: its `## Current state` section only
5. `TACTICS_ROTATION_STATE.md`
6. latest `RECOVERY_PRIORITIES_*.md` (`RECOVERY_PRIORITIES_2026-12-03.md`)
7. `WORD_FORMATION_ADDENDUM_Units_22-34.md`: sections of the units in use
8. `VOCABULARY_STATE.csv`: Grep queries only, never the whole file
9. latest `QUIZ_HISTORY_*.md` (`QUIZ_HISTORY_WEEK_2026-11-30_to_2026-12-04.md`)
10. monthly reports if the task touches cumulative performance

When Tactics targets are scheduled, read their exact rows from
`TACTICS_IMPORT_MAP.csv` after the Tactics rotation state.

Do not generate any quiz until this startup sequence is complete.

### Writing workflow added 2026-11-26

Preference update 2026-11-27: one Writing practice per local day, one grade,
then finish even on failure. No rewrite requirement. Failed words can reappear
in a fresh topic on another day. WR-2026-11-26-01 has been graded and is finished;
keep its original result and submission. Current live status remains in Writing/state.

Repository-local skills now live under `Writing/skills/`: entry point
`vi-en-writing-coach` plus topic planner, vocabulary planner, prompt writer,
prompt reviewer, teacher and learning tracker. Start with `Writing/AGENTS.md`.
`Writing hôm nay` requests a Vietnamese-to-English paragraph, with initial
50–70-word expected English length and 8 hints. Three pass gates: meaning
80%, correctly used distinct content lemmas in the eligible bank 70%,
clarity 3/4, plus preserved essential meaning/no critical contradiction.
Node helper validates/scores reviewed evidence and journals Writing records.
Writing/state starts at level 1 with no issued lessons or attempts during setup;
its live state/history become the source of truth after use. Tests are isolated.
Root bank/Quick/Tactics records and their current states below are preserved.

### Latest result and next quiz

DQ-2026-12-03 completed 11/12 (91.7%); Q3 wrong: A manager for C management
(under new management). Manager/management Recovery P2 -> P1 (repeated pair
confusion). Peer pressure, impression, conductor, permanent correct; stay
Recovery P2. Unit 66 respectful/inspection/aspect pass (3/14; family rule met).
Belt U09-006/beside U09-007 -> new_unit/P2, review December 10. Skiing ->
cooldown/P3. Bank 1,498 rows, 808 nonqueued/690 queued. Details in
`RECOVERY_PRIORITIES_2026-12-03.md`.

No Quick pending. Next quiz Friday December 4 Weekly 30: 8 Recovery
(manager/management P1 early) + 4 Unit 66 + 4 Unit 65 + 6 Tactics (U09-008
to U09-013: between, bookcase, bookshelf, bottom, case, computer; keep
bookcase and bookshelf apart) + 4 due/recent + 4 tour/family. December 25
Monthly 50.

Writing WR-2026-12-03-01 (shopping) graded 2026-12-03: CHƯA ĐẠT, finished. Meaning
5/5, bank 8/20 (40%), clarity 3/4. Remind pattern correct for the first time;
preorder enters Writing Recovery P2. Next Writing 2026-12-04.
Root unchanged by Writing.

Per-unit coverage: the latest `RECOVERY_PRIORITIES_*.md` "Coverage and next
allocation" section is current. Older per-unit notes (Units 50-62) are in
History under `## Project state snapshot after DQ-2026-11-26 (historical)`;
the latest Recovery file overrides them.

### Quiz schedule

- Monday-Thursday: Daily Quick, 12 questions
- Every Friday: Weekly Quick, 30 questions
- Last Friday of month: Monthly Quick / Cumulative Test, 50 questions, replacing Weekly Quick

### Recent unit coverage

- Unit 22: `mid-`
- Unit 23: `mis-`
- Unit 24: `multi-`
- Unit 25: `non-`
- Unit 26: `ob-` / `op-` / related `ob` family
- Unit 27: `out-`
- Unit 28: `over-`
- Unit 29: `per-`
- Unit 30: `post-`
- Unit 31: `pre-`
- Unit 32: `pro-`
- Unit 33: `re-`
- Unit 34: `semi-`
- Unit 35: `sub-`
- Unit 36: `super-`
- Unit 37: `syn-` / `sym-`
- Unit 38: `trans-`
- Unit 39: `un-`
- Unit 40: `under-`
- Unit 41: `uni-`
- Unit 42: `up-`
- Unit 43: root `act`
- Unit 44: root `aqua`
- Unit 45: root `aud`
- Unit 46: root `cred`
- Unit 47: root `dict`
- Unit 48: roots `duc` / `duct`
- Unit 49: roots `flect` / `flex`
- Unit 50: root `form`
- Unit 51: root `funct`
- Unit 52: root `gen`
- Unit 53: root `geo`
- Unit 54: roots `grad` / `gress`
- Unit 55: root `graph`
- Unit 56: roots `hydro` / `hydr`
- Unit 57: roots `log` / `logue`
- Unit 58: roots `manu` / `mani` / `man`
- Unit 59: roots `mit` / `miss`
- Unit 60: root `part`
- Unit 61: root `ped`
- Unit 62: root `phon`
- Unit 63: root `photo` (photograph shared with canonical Unit 55)
- Unit 64: root `port`
- Unit 65: root `press`
- Unit 66: root `spect`

### Source limitation note

The earlier Word Formation source files for Unit 01-21 were not available in
this workspace. The Tactics Vocabulary Index is a separate source track and
now provides Tactics Units 01-24. Do not treat those Tactics units as missing
Word Formation units or merge their numbering without the `tactics-uXX`
namespace.

<!-- Startup reading stops here. Below is history: Grep it, do not read it whole. -->
## History (newest first)

### 2026-12-03 - DQ-2026-12-03 graded 11/12

Q3 manager for management wrong; manager/management P2 -> P1. Belt/beside
new_unit/P2; skiing cooldown/P3. Unit 66 3/14. Next Weekly December 4.

### 2026-12-03 - DQ-2026-12-03 issued

Thursday Daily 12, awaiting answers; source QUIZ_2026-12-03_DAILY.md. Tactics
belt/beside scheduled; cursor U09-008 unchanged. No state change from issuance.

### 2026-12-02 - Unit 66 spect imported

13 new rows + expect (U18) activated new_unit/P2; bank 1,498: 806 nonqueued/692
queued. Weekly December 4: 8 Recovery + 4 Unit 66 + 4 Unit 65 + 6 Tactics + 8 other.

### 2026-12-02 - DQ-2026-12-02 graded 11/12

Q8 impression for peer pressure wrong/uncertain; supporter/supportive P1 -> P2;
behind/belong new_unit. Next Weekly December 4; Writing WR-2026-12-02-01 pending.

### 2026-12-02 - DQ-2026-12-02 issued

Daily 12 issued, awaiting answers; source QUIZ_2026-12-02_DAILY.md. Tactics
behind/belong used; cursor U09-008 unchanged. No state change from issuance.

### 2026-12-01 - Unit 65 press imported

14 rows appended new_unit/P2 (bank 1,485: 790 nonqueued/695 queued). Transition
allocation restored; Dec 2 Tactics behind/belong, belt/beside held for Weekly.

### 2026-12-01 - DQ-2026-12-01 graded 11/12; WR-2026-12-01-01 graded

Quick 11/12: Q9 support for bed wrong; Q12 outskirts uncertain. Unit 64 initial 12/12;
steady allocation starts. Writing CHƯA ĐẠT 4/5, 9/28, 2/4. Next Tactics U09-004..007.

### 2026-12-01 - DQ-2026-12-01 issued

Tuesday Daily 12 issued from `QUIZ_2026-12-01_DAILY.md`, awaiting answers.
Scheduled Tactics bed U09-002/bedside U09-003; cursor U09-004. No state change.

## 2026-11-30 Writing WR-2026-11-30-01 grading

First Writing grade by Claude Code after migration. CHƯA ĐẠT, finished, no rewrite.
Meaning 4.5/5 (90%), bank correct-use 9/23 (39.1%), clarity 2/4; essential I2
partial (before-departure missing, equip passive). 47 words. Record, assessment
and feedback under Writing/sessions/WR-2026-11-30-01. No candidate, no root change.

## Operating state log (historical snapshots, newest first)

DQ-2026-11-30 completed 10/12 (83.3%); wrong unmarked Q4 supporter for
supportive and Q10 compartment for battery. Ten correct unmarked; no uncertain/
unresolved item, reasoning or incidental unknown word. Exact source/history
saved; latest Recovery November 30. Supporter/supportive repeated inverse role
error raises P2 -> P1 despite Q3 supporter correction. Portable/portability
first fully correct pair since latest error stays P1 for further varied checks.
Battery enters Recovery P2; compartment reactivates P3 -> P2. Particular second
correction enters cooldown/P3; multilingual remains P3. Unit 64 historical
correct coverage 10/12, only importation/support lack first targets; four family
forms remain P1. Unit 63 initial 8/8 retained. Participate first success takes
Unit 60 fresh correct coverage to 6/9. Windsurfing first success -> new_unit/P2,
normal review December 7. Bank 1,471 rows, 774 nonqueued/697 queued.
No Quick pending. Next December 1 Daily pair bed U09-002/bedside U09-003:
verified queued/P2, contextual definitions checked, dates unchanged; bed T16
independently unscheduled/untested. Cursor U09-004. Continue Daily 5 Recovery +
3 current/new (two unfinished Unit 64 plus earlier unfinished coverage) +
2 Tactics + 1 recent/due + 1 cooldown. Next Friday December 4 Weekly 30;
December 25 Monthly 50. No November 27 result or candidate promotion.
Writing WR-2026-11-30-01 is separately issued and pending; Writing records and
its frozen snapshot remain unchanged. Earlier issuance/grading plans historical.

DQ-2026-11-30 issued and awaiting answers; exact source QUIZ_2026-11-30_DAILY.md,
history QUIZ_HISTORY_WEEK_2026-11-30_to_2026-12-04.md. Daily transition 5 Recovery
portability/portable P1 and supporter/supportive/particular P2; 3 first Unit 64
exportation/important/porter; carried Tactics windsurfing U08-012/battery U09-001;
recent first participate WF60; cooldown multilingual WF24. No November 27
Monthly quiz/result exists. Its unissued verified pair is reassigned to today's
Daily; cursor U09-002 unchanged. No score, bank date/status/priority, map result,
Recovery/Cooldown or candidate changes. Unit 64 historical correct coverage 5/12,
Unit 63 initial 8/8; bank 1,471 rows, 772 nonqueued/699 queued. Last completed
November 26 result below retained. Latest Recovery remains November 26.
Next Friday December 4 Weekly 30; last Friday December 25 Monthly 50.
The November 26 and earlier planning snapshots below are historical.

DQ-2026-11-26 completed 10/12 (83.3%). Wrong Q2 portable for portability
and Q8 supportive for supporter. Ten correct unmarked; no uncertain/unresolved
answer or supplied reasoning. Full original-sentence reviews saved in
QUIZ_2026-11-26_DAILY.md and current weekly history. Latest Recovery November 26.
Portable Q1 correct but wrong selected noun role in Q2; repeated inverse
confusion raises portable/portability P1. Supporter/supportive new Recovery P2.
Bike/illogical/logically pass second corrections -> cooldown/P3; multinational stays P3.
Unit 64 historical direct-correct count 5/12, seven distinct targeted terms:
importer/supportive/portable/export/import have direct successes, but role
Recovery overrides any mastery inference. Five lack direct targets:
exportation/importation/important/support/porter. Export/import first verbs P2.
Photosynthesis first check passes; Unit 63 initial correct coverage complete
8/8, not whole-unit mastery. Unit 64 remains current and unfinished.
Skiing/swim first eligible successes -> new_unit/P2, normal review from
December 3; no independent T18 source credit. Bank 1,471 rows, 772 nonqueued,
699 queued. No quiz pending. Candidate continent/continents recorded from
learner-provided addendum gloss, not activated. No missed-date result inferred.
Next November 27 is last-Friday Monthly Quick 50, replacing Weekly. Carried
verified queued windsurfing U08-012/battery U09-001 assigned to Monthly;
cursor U09-002 unchanged. Additional queued items need explicit source-verified
scheduling at generation; no default extra Monthly quota inferred.
Earlier issuance/grading snapshots below historical.

DQ-2026-11-23 completed 11/12 (91.7%). Wrong Q8: A portability instead of
B portable; eleven other answers correct unmarked. No uncertain/unresolved
answer, supplied reasoning or unknown word. Exact source/review saved in
QUIZ_2026-11-23_DAILY.md and current weekly history. Recovery snapshot November 23.
Portable/portability enter Recovery P2 for adjective/noun role confusion.
Particular first direct correction stays P2. Compartment/expedition/logical/
chess pass second varied corrections and enter cooldown/P3; nonprofit stays P3.
Unit 64 importer/supportive pass first checks: initial correct coverage 2/12,
three direct targets; portable failed. Unit 63 photograph (canonical WF55)
passes picture-noun check: coverage 7/8, only photosynthesis needs first target.
Unit 62 remains initial 4/4; Unit 61 initial 5/5. No group mastery inferred.
Run/ski first eligible checks -> new_unit/P2, normal review from November 30.
Bank 1,471 rows, 770 nonqueued, 701 queued. No quiz pending.
Next Daily November 24: verified queued/P2 skiing U08-010/swim U08-011;
hold windsurfing U08-012/battery U09-001, excluded from next Daily options.
Next unscheduled cursor U09-002 unchanged; no skipped target. No independent
swim T18 result. Daily 5 Recovery + 3 Unit 64 + 2 Tactics + 1 recent/due +
1 cooldown; portable/portability Recovery soon, photosynthesis next recent/due.
No candidate added/promoted. No November 20 result exists. Friday November 27
is last-Friday Monthly 50. Prior issuance/import/grading snapshots below historical.

Same-day 2026-11-19 import adds Unit 64 port: export, exportation, import,
importation, importer, important, support, supporter, supportive, portable,
portability, porter. Twelve new_unit/P2 rows, all untested (0/12), no duplicates.
Bank 1,471 rows, 768 nonqueued, 703 queued. Unit 64 is current. Daily:
5 Recovery + 3 Unit 64 + 2 Tactics + 1 recent/due + 1 cooldown. Next Friday
November 20 Weekly: 8 Recovery + 6 current/new Unit 64 + 6 Tactics +
6 due/recent + 4 tour/family. Include a supplied family-role answer.
Reserve two due/recent slots for Unit 63 photograph (canonical WF55) and
photosynthesis, preserving its 6/8 initial coverage. All graded priorities,
Recovery/Cooldown, scores and candidates remain unchanged. Tactics six
Weekly IDs and cursor U09-002 unchanged. No quiz issued by import.
Supporter initially uses the common person noun; original object gloss kept
in raw notes. Portability is physical carryability; importation C/U.
Latest Recovery snapshot includes this import override and unchanged graded
queue. The November 19 grading snapshot below retains its pre-import allocation.

DQ-2026-11-19 completed 12/12 (100.0%). All answers correct unmarked;
no uncertain/unresolved item, supplied reasoning or incidental unknown word.
Exact questions/key/result: QUIZ_2026-11-19_DAILY.md; weekly history updated.
Latest Recovery snapshot RECOVERY_PRIORITIES_2026-11-19.md. Produce/product
lower P1 -> P2 after second varied paired corrections; illogical/logically
first corrections remain P2. Particularly enters cooldown/P3 after its second
correction; particular stays independent P2. Multiplayer remains P3.
Unit 63 photocopy/photogenic/photosynthesize pass first checks: coverage 6/8;
photograph (canonical WF55) and photosynthesis still need first direct targets.
Unit 62 retains 4/4 initial coverage. Submission first support-noun success
takes Unit 59 historical fresh coverage to 8/13 with eight attempted.
Jog/pool pass first checks -> new_unit/P2; normal review from 2026-11-26.
Bank 1,459 rows, 756 nonqueued, 703 queued. No quiz pending or new Recovery.
Next Friday 2026-11-20 Weekly 30, transition 8 Recovery + 6 current/new +
6 Tactics + 6 due/recent + 4 tour/family. Current/new uses two remaining
Unit 63 targets plus four distinct earlier unfinished/support targets.
Six verified queued Weekly reservations: run/ski/skiing/swim/windsurfing
U08-008 through U08-012 and battery U09-001; next unscheduled cursor U09-002.
No extra Daily batch reserved. Preserve shared swim T18 and fries T13 source
boundaries. Last Friday 2026-11-27 Monthly 50. Prior snapshots below historical.

The Wednesday 2026-11-18 Daily Quick DQ-2026-11-18 is completed:
12/12 (100.0%). All correct unmarked; no uncertainty, unresolved answer,
supplied reasoning or incidental candidate. Exact source/key/grade:
QUIZ_2026-11-18_DAILY.md; weekly history and Recovery snapshot 2026-11-18 updated.
Produce/product first paired correction stays P1; logical/chess/bike first
corrections stay P2. Untested distractor forms preserve independent states.
Unit 63 photocopier/photographer/photography pass first checks: coverage 3/8;
remaining photocopy/photogenic/photograph/photosynthesis/photosynthesize need
first targets. All first successes stay new_unit/P2; photograph canonical WF55.
Earphones passes its first check; Unit 62 initial coverage complete 4/4,
not mastery. Nonfiction remains cooldown/P3; no new Recovery or cooldown.
Favorite/fries pass first eligible checks -> new_unit/P2, normal review
no earlier than 2026-11-25; preserve plural fries and untested T13 boundary.
Bank 1,459 rows, 754 nonqueued, 705 queued. No quiz pending. Next verified
queued/P2 Daily pair jog U08-006/pool U08-007; contextual meanings normalized,
cursor U08-008. Continue Unit 63 transition: Daily 5 Recovery + 3 current +
2 Tactics + 1 recent/due + 1 cooldown; Weekly 8 + 6 + 6 + 6 + 4 = 30.
Next Thursday 2026-11-19 Daily 12; Friday 2026-11-20 Weekly 30; last Friday
2026-11-27 Monthly 50. Import/issuance snapshots below preserve prior states.

The Wednesday 2026-11-18 photo import adds Unit 63: eight supplied targets,
seven new rows plus reused photograph (canonical Unit 55). Photograph retains
its original unit, meanings, status, priority and 2026-10-22 last_seen; only
source/notes appended. All eight lack a direct source retrieval, coverage 0/8.
New words: photocopy, photocopier, photogenic, photography, photographer,
photosynthesis, photosynthesize; all new_unit/P2, import date bookkeeping only.
Bank: 1,459 rows, 752 nonqueued, 707 queued. Current Daily: 5 Recovery +
3 Unit 63 + 2 Tactics + 1 recent/due + 1 cooldown. Prioritize untested Unit 62
earphones in the next recent/due slot; retain Unit 62 first coverage 3/4.
Weekly: 8 Recovery + 6 current/new + 6 Tactics + 6 due/recent + 4 tour/family.
Practice supplied family-role contrasts; no unlisted derivative or photo entry.
Favorite U08-004/fries U08-005 remain the next verified queued pair;
cursor U08-006 unchanged. No Tactics source/status/result changes. Latest
Recovery snapshot 2026-11-18 carries forward all graded priorities, including
produce/product P1 and chess/bike/logical/illogical P2. No candidate promoted.
No quiz issued by import; last result DQ-2026-11-17 remains 9/12. Today
2026-11-18 is Wednesday: Daily 12. Friday 2026-11-20 Weekly 30; last Friday
2026-11-27 Monthly 50. The dated grading summary below is historical;
current allocation is the Unit 63 transition stated here.

The Tuesday 2026-11-17 Daily Quick, DQ-2026-11-17, is completed: 9/12
(75.0%). Wrong unmarked Q3 product for produce, Q9 bike for chess, and Q11
illogical for logical. No uncertain/unresolved answer, supplied reasoning, or
incidental unknown word. Exact source and reviews are in
`QUIZ_2026-11-17_DAILY.md`; weekly history and Recovery snapshot are updated.
Permit/permission and conductor lower P1 -> P2 after stable varied corrections.
Produce/product stay P1. Compartment gets its first correction and stays P2.
Logical/illogical are Recovery P2. Microphone, phonics, and headphones pass
first Unit 62 checks; earphones remains untested, so coverage is 3/4. Phonics
is uncountable; earphones/headphones overlap and must not form an ambiguous
option pair. Chess moves queued -> recovery/P2; energetic moves queued ->
new_unit/P2; selected bike moves new_unit -> recovery/P2. Favorite U08-004
and fries U08-005 are the next verified queued/P2 Daily pair; cursor U08-006
is unchanged. Bank: 1,452 rows, 745 nonqueued, 707 queued. Continue transition:
5 Recovery + 3 current/new (earphones plus earlier unfinished/support) +
2 Tactics + 1 recent/due + 1 cooldown. Next Wednesday 2026-11-18 Daily 12;
Friday 2026-11-20 Weekly 30; last Friday 2026-11-27 Monthly 50.

The Monday 2026-11-16 Daily Quick, DQ-2026-11-16, is completed:
12/12 (100.0%). All answers correct unmarked; no reasoning, unresolved
answer, or unknown word supplied. Exact source: `QUIZ_2026-11-16_DAILY.md`;
history `QUIZ_HISTORY_WEEK_2026-11-16_to_2026-11-20.md`. Recovery snapshot
2026-11-16. Permit/permission first fully correct paired check stays P1;
product/conductor first corrections stay P1 and expedition stays P2.
Pedicure/centipede pass first checks; pedometer enters cooldown/P3 after
its second confident retrieval. Unit 61 initial direct coverage now 5/5,
not full mastery. Apply existing steady allocation: Daily 5 Recovery +
4 Tactics + 2 due Word Formation + 1 cooldown; Weekly 8 Recovery + 7 Tactics
+ 6 due/cooldown + 5 recent Word Formation + 4 tour/family. Earlier unfinished
units and supplied family/support checks retain Recovery/due/recent priority.
Event/bike pass first checks, normal review no earlier than 2026-11-23.
Next four verified queued targets chess/energetic/favorite/fries U08-002 to
U08-005; cursor U08-006. Bank 1,448 rows, 739 nonqueued, 709 queued.
No new Recovery/candidate. No quiz pending; next 2026-11-17 Daily 12 steady.
Friday 2026-11-20 Weekly 30; last Friday 2026-11-27 Monthly 50.

The Wednesday 2026-11-11 Daily Quick, DQ-2026-11-11, is completed:
10/12 (83.3%). Wrong Q5 permission for permit and Q8 compartment for
expedition. Other ten correct without uncertainty markers; no reasoning,
unresolved answer, or incidental unknown word. Exact source/reviews in
`QUIZ_2026-11-11_DAILY.md` and the current weekly history. Use Recovery
snapshot 2026-11-11. Permit/permission raise to P1 after repeated inverse
role confusion despite Q4 being correct. Expedition/compartment enter P2.
Produce first correction stays P1; conduction alone lowers P1 -> P2 after
two corrections. Particularly first correction stays P2; no cooldown change.
Unit 61 pedal/pedometer pass first checks; expedition fails, 2/5 correct,
three attempted. Pedicure/centipede still untested; keep transition.
Celebrity/drama pass first checks, earliest normal review 2026-11-18.
Next verified queued pair event U07-006/bike U08-001 (verb); cursor U08-002.
Bank 1,448 rows, 737 nonqueued, 711 queued. No quiz pending. Next quiz
2026-11-12 Daily 12; Friday 2026-11-13 Weekly 30; last Friday 2026-11-27 Monthly 50.

The same-day ped update adds five new nouns as Unit 61: pedal, pedicure,
pedometer, centipede, expedition. All new_unit/P2 and untested. Unit 61
becomes current: Daily 5 Recovery + 3 Unit 61 nouns + 2 Tactics +
1 recent/due (prefer earlier supplied support) + 1 cooldown. No standalone
family/support form was supplied; do not invent extra words or verb senses.
Weekly 8 Recovery + 6 current/new + 6 Tactics + 6 due/recent + 4 tour/family;
the six current/new slots use at most five Unit 61 nouns plus one earlier
support target. Unit 60 and older unfinished words retain review/Recovery.
Bank 1,448 rows, 735 nonqueued, 713 queued. No quiz or score from import.
Last result DQ-2026-11-10 9/12. Celebrity/drama remain next verified pair,
cursor U07-006 unchanged. Next quiz 2026-11-11 Daily 12, now issued above.

The Tuesday 2026-11-10 Daily Quick, DQ-2026-11-10, is completed:
9/12 (75.0%). Wrong Q2 product for produce, Q8 particular for particularly,
Q11 permit for permission. Q11 is wrong and uncertain; written permit is
a valid document phrase, but this sentence requires a written permit or
uncountable written permission. Nine correct unmarked, no unresolved answer
or unknown non-bank word. Exact source/reviews in `QUIZ_2026-11-10_DAILY.md`
and `QUIZ_HISTORY_WEEK_2026-11-09_to_2026-11-13.md`.
Use Recovery snapshot 2026-11-10. Particular/particularly and permission/
permit enter or re-enter P2; produce/product stay P1. Conduction correction
stays P1. Graphic/illogical enter cooldown/P3; paired forms keep P2.
Unit 60 has 2/9 first correct checks (apartment/departure), 3 attempted;
particularly needs Recovery. Apartment is WF60 only; T16 remains untested.
Athlete/band pass first checks; normal review no earlier than 2026-11-17.
Next verified queued pair celebrity U07-004/drama U07-005; cursor U07-006.
Bank 1,443 rows, 730 nonqueued, 713 queued. No quiz pending. Next expected
quiz 2026-11-11 Daily 12; Friday 2026-11-13 Weekly 30; last Friday
2026-11-27 Monthly 50.

The same-day vocabulary update imports part as Unit 60: nine source terms,
seven new rows and two existing rows reused (apartment and department).
Apartment activates new_unit/P2 for user-approved WF60 practice; original
backlog date preserved. TACTICS-U16-001 remains unscheduled and untested.
Department retains Recovery P2, its source/date, and prior uncertain evidence.
Bank: 1,443 rows, 728 nonqueued, 715 queued. No new score or quiz.
Unit 60 is current: Daily 5 Recovery + 3 Unit 60 including support +
2 scheduled Tactics + 1 recent/due + 1 cooldown. Weekly 8 Recovery +
6 Unit 60 + 6 Tactics + 6 due/recent + 4 tour/family. Unit 59 remains
unfinished recent review (3/13 fresh-cycle checks); all Recovery preserved.
Next Tactics pair athlete/band; celebrity/drama held; cursor U07-006.
Next quiz 2026-11-10 Daily 12, now issued above. Last result DQ-2026-11-09 11/12.

The Monday 2026-11-09 Daily Quick, DQ-2026-11-09, is completed:
11/12 (91.7%). Only Q2 wrong: B conductor instead of A conduction.
Other eleven correct without uncertainty markers; no reasoning or unknown
word supplied. Exact source: `QUIZ_2026-11-09_DAILY.md`; reviews/history:
`QUIZ_HISTORY_WEEK_2026-11-09_to_2026-11-13.md`. Recovery snapshot 2026-11-09.
Keep conductor/conduction P1; productive alone lowers to P2. Management
gets its first confident check after uncertainty, stays P2; bibliography
gets its first correction and stays P2. No new Recovery/Cooldown entry.
Unit 59 emit/admission/dismissive pass first checks (3/13); Unit 58 manually
passes first practice (4/11 direct correct terms now, management still watch).
Boss/businessperson -> new_unit/P2, earliest normal review 2026-11-16.
Next verified queued pair athlete U07-002/band U07-003; celebrity/drama
held, not next-Daily options. Cursor U07-006 unchanged. Bank 1,436 rows,
720 nonqueued, 716 queued. No quiz pending. Next quiz Tuesday 2026-11-10
Daily 12; Friday 2026-11-13 Weekly 30; last Friday 2026-11-27 Monthly 50.

The Monday 2026-11-09 vocabulary update imports mit/miss as Unit 59:
thirteen supplied lemmas, eleven new rows and two existing canonical rows
reused (permit Unit 29, submit Unit 35). Keep their old states, dates,
source, and quiz evidence; the added submit authority sense is untested.
Unit 59 is primary current coverage: Daily transition 5 Recovery +
3 Unit 59 including support + 2 Tactics + 1 recent/due + 1 cooldown;
Weekly 8 Recovery + 6 Unit 59 + 6 Tactics + 6 due/recent + 4 tour/family.
Unit 58 remains unfinished recent review with management/manager watch;
all other Recovery/Cooldown priorities are preserved. Current snapshot:
RECOVERY_PRIORITIES_2026-11-09.md. Bank 1,436 rows, 718 nonqueued, 718 queued.
No new quiz or score. Last completed result stays DQ-2026-11-05 11/12,
Q7 correct but uncertain. No Friday 2026-11-06 quiz/result exists in files.
Next quiz Monday 2026-11-09 Daily 12, now issued above. Assign boss U06-004/
businessperson U06-005 only; hold athlete/band/celebrity/drama for later,
not options in that Daily. Cursor U07-006 unchanged. Friday 2026-11-13
is Weekly 30; last Friday 2026-11-27 is Monthly 50.

The Thursday 2026-11-05 Daily Quick, DQ-2026-11-05, is completed:
11/12 (91.7%). Wrong Q2 conduction for conductor; Q7 management correct
but uncertain, with manager also considered. Countability/determiner
reasoning needs review: poor management versus a poor manager. No unresolved
answer or incidental unknown word. Exact source/reviews in
`QUIZ_2026-11-05_DAILY.md` and the current weekly history.
Use Recovery snapshot 2026-11-05. Conductive alone lowers to P2;
conductor/conduction stay P1. Management/manager enter Recovery P2 watch;
illogical/graphic stay P2 after first corrections. No new cooldown.
Unit 58 has three attempted terms: manual/manufacturer confident and
management uncertain. Unit 57 prologue passes; logical remains untested.
Architect/bookstore pass first checks; next six queued Weekly targets are
boss U06-004, businessperson U06-005, athlete U07-002, band U07-003,
celebrity U07-004, drama U07-005. Cursor U07-006. Bank 1,425 rows,
707 nonqueued, 718 queued at that grading. Its planned Friday 2026-11-06
Weekly was not issued; the current next quiz and reservations are above.

The 2026-11-04 vocabulary update imports eleven manu/mani/man terms as
Unit 58, all new_unit/P2 and untested. Unit 58 is primary current coverage:
Daily transition 5 Recovery + 3 Unit 58 including support + 2 scheduled
Tactics + 1 recent/due + 1 cooldown. Weekly uses 8 Recovery + 6 Unit 58 +
6 Tactics + 6 due/recent + 4 tour/family. Unit 57 remains recent unfinished
review, including prologue/logical first checks and illogical/logically Recovery.
Graphic/bibliography and all earlier priorities remain preserved. The next
Tactics pair stays architect U06-002/bookstore U06-003; cursor U06-004.
No quiz is issued by the import. Bank: 1,425 rows, 705 nonqueued, 720 queued.
Last completed result stays DQ-2026-11-04 10/12; Recovery snapshot 2026-11-04.

The Wednesday 2026-11-04 Daily Quick, DQ-2026-11-04, is completed:
10/12 (83.3%). Wrong Q8 C logically for B illogical; Q11 D bibliography
for A graphic. No uncertainty markers, unresolved answer, reasoning, or
unknown non-bank word. Exact source/reviews: `QUIZ_2026-11-04_DAILY.md`
and `QUIZ_HISTORY_WEEK_2026-11-02_to_2026-11-06.md`.
Use Recovery snapshot 2026-11-04. Add illogical/logically and graphic/
bibliography as Recovery P2 contrasts. Geochemistry/semi-permanent lower
to P2; hydration alone newly enters cooldown/P3. Conduction/productive
retain P1 after first direct corrections. Unit 57 now has 5/8 historical
direct successes; illogical failed and prologue/logical remain untested.
Keep transition allocation. Book/acting pass first checks at new_unit/P2;
next verified queued pair is architect U06-002/bookstore U06-003, cursor
U06-004. Next expected quiz: Thursday 2026-11-05 Daily, now issued above,
12; Friday 2026-11-06 Weekly 30; last Friday 2026-11-27 Monthly 50.

The Tuesday 2026-11-03 Daily Quick, DQ-2026-11-03, is completed and
graded: 12/12 (100.0%). All answers are correct without uncertainty
markers; no reasoning, unresolved answer, or unknown word was supplied.
Exact source: `QUIZ_2026-11-03_DAILY.md`; history:
`QUIZ_HISTORY_WEEK_2026-11-02_to_2026-11-06.md`. Use Recovery snapshot
2026-11-03. The next quiz is Wednesday
2026-11-04 Daily Quick, 12 questions, now completed above. The pair and
cursor at this earlier grading were book/acting and U06-002.
Production/geochemical lower to P2; conductive remains P1 after its first
correction since the latest miss. Hydroelectricity alone enters cooldown/P3.
Unit 57 logic/dialogue/logically pass first practice (3/8); transition
allocation remains active until the remaining five receive direct checks.

The Monday 2026-11-02 Daily Quick, DQ-2026-11-02, is completed:
11/12 (91.7%). Only Q2 was wrong: C. conduction instead of D. conductive.
No uncertainty, unresolved answer, reasoning, or unknown word reported.
Exact source: `QUIZ_2026-11-02_DAILY.md`; review/history:
`QUIZ_HISTORY_WEEK_2026-11-02_to_2026-11-06.md`. Use Recovery snapshot
2026-11-03 for the next Daily Quick; this Monday result remains historical.
Unit 56 initial practice is complete; three forms now remain Recovery P2.
The new Unit 57 import on 2026-11-03 restores transition allocation:
5 Recovery, 3 current Unit 57 including support, 2 Tactics, 1 recent/due,
1 cooldown/tour. November's last Friday is 2026-11-27, Monthly Quick 50.

The Wednesday 2026-10-28 Daily Quick, DQ-2026-10-28, is completed:
9/12 (75.0%). Wrong Q3, Q7, Q8; Q10 New Year is correct but uncertain.
No unresolved answer, supplied reasoning, or unknown non-bank word.
Exact source: `QUIZ_2026-10-28_DAILY.md`; review/history:
`QUIZ_HISTORY_WEEK_2026-10-26_to_2026-10-30.md`. This earlier result is
preserved; current priorities use 2026-11-03. The last Friday of the current
month is 2026-11-27: Monthly Quick, 50 questions.

The Monday 2026-10-26 Daily Quick, DQ-2026-10-26, is completed: 10/12
(83.3%), with answers received/graded Tuesday 2026-10-27. Wrong Q1
conductive (selected conduction) and Q5 graduate (selected graduation).
No uncertainty, unresolved answer, reasoning, or unknown word was reported.
Exact source: `QUIZ_2026-10-26_DAILY.md`; review/history:
`QUIZ_HISTORY_WEEK_2026-10-26_to_2026-10-30.md`. Observed last_seen is
2026-10-27; do not guess an earlier answer date. Use Recovery snapshot
2026-10-27. This earlier completed result remains preserved. Current
priorities use Recovery 2026-10-28.

The Thursday 2026-10-22 Daily Quick, `DQ-2026-10-22`, is completed:
11/12 (91.7%). Only Q8 was wrong: A. gradual instead of C. graduate.
No uncertain or unanswered answer; no reasoning or unknown non-bank word
was reported. Exact source: `QUIZ_2026-10-22_DAILY.md`; review and state
changes: `QUIZ_HISTORY_WEEK_2026-10-19_to_2026-10-23.md`. This earlier
result remains preserved; current priorities use the 2026-10-28 snapshot.

The Monday 2026-10-19 Daily Quick, `DQ-2026-10-19`, is completed: 8/12
(66.7%). Exact questions, answers, and grading summary are saved in
`QUIZ_2026-10-19_DAILY.md`; original-sentence reviews are in
`QUIZ_HISTORY_WEEK_2026-10-19_to_2026-10-23.md`. Q1 and Q9 were wrong
and uncertain; Q7 and Q8 were wrong without uncertainty; Q2 was correct
but uncertain. This earlier result and its reviews remain preserved.

The latest vocabulary update imports port as Unit 64: twelve new supplied
terms, all untested new_unit/P2. Supplied family-role practice
continues in Recovery/recent slots. Unit 60, Unit 59, and Unit 58 remain
unfinished; Unit 57 logical now has its first direct correction at Recovery P2.
Earlier units continue in review and Recovery with individual priorities.
Unit 61 initial coverage is complete; Unit 62 is now complete 4/4 after earphones' first check.
Unit 64 first practice is current. Transition Daily: 5 Recovery, 3 Unit 64,
2 Tactics, 1 recent/due Word Formation (prefer unfinished supplied support),
1 cooldown. Arrive/barbecue passed first practice;
book/acting, architect/bookstore, boss/businessperson, athlete/band, and
celebrity/drama and event/bike passed first checks. Jog/pool U08-006/007
now pass first checks, normal review from 2026-11-26. Run/ski pass November 23,
normal review from November 30. Next Daily November 24 selects skiing/swim
U08-010/011; windsurfing/battery held, next unscheduled cursor U09-002.
Chess and bike now cooldown/P3 after their second corrections. Favorite/fries
new_unit/P2 after 2026-11-18 first successes, normal review from 2026-11-25.
The next last-Friday
Monthly Quick date is 2026-11-27, 50 questions across the active bank. This
import issues no quiz and preserves the completed result.

Thursday 2026-10-15 was completed as DQ-2026-10-15, Daily Quick, 9/12
(75.0%). Exact source: `QUIZ_2026-10-15_DAILY.md`.

The Friday 2026-10-16 Weekly Quick, `WQ-2026-10-16`, is completed:
24/30 (80.0%). Q1-Q20 scored 15/20; Q21-Q30 scored 9/10. Exact
questions, key, and partial-answer record are in
`QUIZ_2026-10-16_WEEKLY.md`; full reviews and state changes are in
`QUIZ_HISTORY_WEEK_2026-10-12_to_2026-10-16.md`.
The Tactics dry run is a separate validation artifact and must not be used
for grading a real issued quiz.
The last Friday of October is 2026-10-30.

Friday 2026-09-25 is the last Friday of September: Monthly Quick, 50 questions.

The 12-question Friday 2026-08-07 Daily Quick was a schedule mistake and must
not be counted as a valid completed quiz.

## Quiz schedule

- Monday-Thursday: Daily Quick, 12 questions
- Every Friday: Weekly Quick, 30 questions
- Last Friday of month: Monthly Quick / Cumulative Test, 50 questions, replacing Weekly Quick

## Project state snapshot after DQ-2026-11-26 (historical)

The project has advanced through Unit 64 and now includes a queued Tactics
Vocabulary Index track covering Tactics Units 01-24.

Current bank: 1,471 rows, 772 nonqueued and 699 queued after DQ-2026-11-26 grading.
Unit 64 port: historical direct-correct count 5/12 from seven distinct targets.
Importer/supportive/portable/export/import have direct successes, but role
Recovery overrides mastery: portable/portability P1 and supporter/supportive P2.
Eight other terms remain new_unit/P2. Five without direct targets:
exportation, importation, important, support, porter.
Daily 5 Recovery + 3 Unit 64 + 2 Tactics + 1 recent/due + 1 cooldown.
Next Weekly 8 Recovery + 6 Unit 64 current/new + 6 Tactics + 6 due/recent +
4 tour/family when Weekly applies; November 27 instead Monthly 50. Supplied
family-role checks importer/supportive pass. Unit 63 photosynthesis passes
November 26, completing initial 8/8; earlier unfinished support terms can
now use recent/due slots. Current Unit 64 remains unfinished.
Recent Unit 63 photo: eight supplied targets, seven new rows and reused photograph;
Initial correct coverage complete 8/8 after photosynthesis November 26;
photocopier/photographer/photography, photocopy/photogenic/photosynthesize
and photograph retain individual new_unit/P2 states, not mastery.
Supplied family-role pairs remain in review.
Unit 62 phon: microphone/phonics/headphones pass first checks on November 17,
earphones on November 18; initial coverage complete 4/4. All new_unit/P2,
not mastery; no immediate first-practice reservation needed for earphones.
Unit 61 initial direct coverage complete (5/5): pedal/pedometer first checks
2026-11-11; pedicure/centipede first checks and expedition correction
2026-11-16. Pedometer cooldown/P3; expedition enters cooldown/P3 November 23;
pedal/pedicure/centipede new_unit/P2. Preserve this recent-unit coverage;
the former steady allocation is paused for Unit 64 first practice.
No additional family/support form supplied. Unit 60 is recent review:
apartment/departure pass first
WF60 checks; particularly passes corrections on November 11/19 and moves
to cooldown/P3. Compartment's November 17/23 corrections enter cooldown/P3.
Five of nine have direct correct fresh checks after particular's first direct
adjective correction November 23; particular remains P2;
apartment remains WF60 only and department retains prior Recovery P2.
Unit 59 mit/miss is recent unfinished coverage: eleven imported new_unit/P2
terms plus reused permit (Unit 29 Recovery P2) and submit (Unit 35 new_unit/P2).
Emit/admission/dismissive/emission/permission/permit/dismissal/submission have
direct correct fresh checks (8/13 historical successes; eight attempted). Permit/
permission lower to P2 after their second stable varied paired check on
2026-11-17; retain individual review without inferring mastery.
Reused states are preserved. Unit 58 is recent unfinished coverage:
manual/manufacturer/manually have confident first checks; management has
its first confident check after uncertainty and manager passes first direct
person target. Both stay Recovery P2. Five of eleven have direct correct
targets; six still need first direct checks.
Unit 57 log/logue has eight historical direct successes after logical's first
correction on November 18. Logical's second correction November 23 enters P3;
illogical/logically second latest-error corrections November 26 enter P3.
All eight initial successes are not mastery.
Unit 56 has initial
coverage complete; hydroelectric/hydrate remain Recovery P2, hydration/
hydroelectricity are cooldown/P3, and hydrant/hydrosphere are new_unit/P2.
Unit 55 graphic is now cooldown/P3; bibliography remains Recovery P2.
Continue unfinished terms with other successes preserved. Unit 59 permission/
permit now Recovery P1 after repeated inverse countability/meaning confusion.
Unit 54 grad/gress has
graduate/graduation/gradual P2 Recovery, plus untested families. Unit 53 geo retains
geochemistry/geochemical/geographer/geologist P2 Recovery. Unit 52
gen, Unit 51 funct, and Unit 50 retain their unfinished families and
individual priorities. The Tactics schedule and cursor are unchanged.

Recent unit coverage:

- Unit 22: `mid-`
- Unit 23: `mis-`
- Unit 24: `multi-`
- Unit 25: `non-`
- Unit 26: `ob-` / `op-` / related `ob` family
- Unit 27: `out-`
- Unit 28: `over-`
- Unit 29: `per-`
- Unit 30: `post-`
- Unit 31: `pre-`
- Unit 32: `pro-`
- Unit 33: `re-`
- Unit 34: `semi-`
- Unit 35: `sub-`
- Unit 36: `super-`
- Unit 37: `syn-` / `sym-`
- Unit 38: `trans-`
- Unit 39: `un-`
- Unit 40: `under-`
- Unit 41: `uni-`
- Unit 42: `up-`
- Unit 43: root `act`
- Unit 44: root `aqua`
- Unit 45: root `aud`
- Unit 46: root `cred`
- Unit 47: root `dict`
- Unit 48: roots `duc` / `duct`
- Unit 49: roots `flect` / `flex`
- Unit 50: root `form`
- Unit 51: root `funct`
- Unit 52: root `gen`
- Unit 53: root `geo`
- Unit 54: roots `grad` / `gress`
- Unit 55: root `graph`
- Unit 56: roots `hydro` / `hydr`
- Unit 57: roots `log` / `logue`
- Unit 58: roots `manu` / `mani` / `man`
- Unit 59: roots `mit` / `miss`
- Unit 60: root `part`
- Unit 61: root `ped`
- Unit 62: root `phon`
- Unit 63: root `photo` (photograph shared with canonical Unit 55)
- Unit 64: root `port`

## Update 2026-11-18 - Unit 63 photo import

Seven new_unit/P2 rows plus reused photograph for eight supplied targets.
Bank: 1,459 rows, 752 nonqueued, 707 queued. No duplicate, grade, Recovery,
cooldown, Tactics map or candidate promotion change. Source/notes only are
appended to photograph; its original unit/status/priority/date are preserved.
Current Daily 5 Recovery + 3 Unit 63 + 2 Tactics + 1 recent/due + 1 cooldown.
Preserve Unit 62 earphones as the next recent/due priority. Favorite/fries
remain next verified Tactics pair, cursor U08-006. Last grade DQ-2026-11-17 9/12.

## Update 2026-11-10 - Unit 61 ped import

Five source lemmas absent from the bank/Tactics map: pedal, pedicure,
pedometer, centipede, expedition. Append five new_unit/P2 noun rows, all
untested, with English/Vietnamese meanings. Preserve original notes; normalize
N to noun and the typo thmas hiểm to thám hiểm in active meanings.
No duplicate, old-state reset, extra pedal verb sense, or candidate promotion.

All five supplied terms are core/source nouns; no standalone family/support
form or textbook/extension split supplied. Keep previous supplied support
forms in Recovery/recent slots. Daily 5 Recovery + 3 Unit 61 + 2 Tactics +
1 recent/due + 1 cooldown. Weekly 8 Recovery + 6 current/new + 6 Tactics +
6 due/recent + 4 tour/family; use at most five Unit 61 nouns plus one prior
unit support in the six current/new slots. No sixth Unit 61 word invented.

Unit 60 and earlier unfinished terms remain review; all Recovery/Cooldown
priorities and scores unchanged. Bank 1,448 rows, 735 nonqueued, 713 queued.
No Tactics source overlap, map change, or cursor movement; celebrity/drama
remain next and U07-006 unscheduled. No quiz or score. Last result remains
DQ-2026-11-10 9/12; next 2026-11-11 Daily 12.

## Update 2026-11-09 - Unit 60 part import

Nine supplied words: apart, apartment, compartment, depart, department,
departure, participate, particular, particularly. Append seven new_unit/P2
rows. Reuse department with Recovery P2 and its original 2026-10-14
uncertain result/date/source intact; complete the supplied shop-section meaning.
Reuse apartment's Unit 16 canonical row and activate new_unit/P2 for the
user's explicit WF60 source, retaining its original backlog date. No duplicate.
TACTICS-U16-001 stays unscheduled/untested; Word Formation practice gives
no Tactics source credit. This follows the existing WF52/WF54 shared-row policy.

Normalize source punctuation for participate and emphasize particularly =
especially/more than usual. Preserve original notes, with English/Vietnamese
meanings and parts of speech in the normalized tables. Root part itself and
unlisted derivatives are not activated. Operational 7 core/source + 2 support.

Make Unit 60 primary current under transition Daily 5 Recovery + 3 Unit 60
including support + 2 Tactics + 1 recent/due + 1 cooldown. Weekly 8 Recovery
+ 6 Unit 60 + 6 Tactics + 6 due/recent + 4 tour/family. Unit 59's unfinished
10 source terms and all earlier unfinished units/Recovery retain review slots.

Bank 1,443 rows, 728 nonqueued, 715 queued. Seven new rows plus one existing
queued row activated. No score, candidate promotion, or quiz from import.
Last result DQ-2026-11-09 11/12; next quiz 2026-11-10 Daily 12. Athlete/band
remain next verified queued pair, celebrity/drama held, cursor U07-006 unchanged.

## Update 2026-11-09 - Unit 59 mit/miss import

Import thirteen supplied terms. Eleven new lemmas append new_unit/P2 rows:
admit, admission, admissible, dismiss, dismissal, dismissive, emit, emission,
permission, submission, submissive. Reuse permit Unit 29 and submit Unit 35;
keep their prior unit/status/priority/last_seen/source and retrieval evidence.
Complete permit's document noun definition and submit's new authority sense;
the new sense is untested. No duplicate canonical or misspelled row is added.

Normalize admitssible -> admissible and emit's label to verb. Clarify
dismissive as disregarding something as unworthy of attention and emission
as release or released amount, not necessarily waste. Original source notes
remain; normalized POS and English/Vietnamese meanings are in the addendum.
Operational classification: 5 core/source + 8 support, no inferred textbook split.

Make Unit 59 current under transition Daily 5 Recovery + 3 Unit 59 including
support + 2 Tactics + 1 recent/due + 1 cooldown; Weekly 8 Recovery + 6 Unit 59
+ 6 Tactics + 6 due/recent + 4 tour/family. Keep unfinished Unit 58 and
Unit 57 logical in recent review; preserve management/manager and all Recovery.

No Friday 2026-11-06 quiz was issued or graded in project files. Retain all
six verified queued reservations, assigning boss/businessperson to the next
Daily and holding athlete/band/celebrity/drama for later (not Daily options).
Cursor U07-006 unchanged. Bank 1,436 rows, 718 nonqueued, 718 queued.
No new score, candidate promotion, or quiz. Last completed result remains
DQ-2026-11-05 11/12 with Q7 uncertain. Next quiz 2026-11-09 Daily 12.

## Update 2026-11-04 - Unit 58 manu/mani/man import

Eleven normalized terms are absent from the previous bank and Tactics
canonical mappings. Append eleven new_unit/P2 rows: core/source manage,
manipulate, manual, manufacture, manuscript; support manager, management,
manipulation, manipulative, manually, manufacturer. These are operational
groups; the learner did not supply a separate textbook/extension list.

Normalize manufactuer -> manufacturer; complete manual's instruction-book
noun sense and manuscript's noun label, preserving the source notes.
Track action/person/process roles and manual adjective/noun versus manually
adverb. Import dates do not count as successful practice. The existing
Tactics phrase managed to is separate from the new manage lemma.

Keep transition allocation with Unit 58 as current: Daily 5 Recovery,
3 Unit 58 including support, 2 Tactics, 1 recent/due, 1 cooldown; Weekly
8 Recovery, 6 Unit 58, 6 Tactics, 6 due/recent, 4 tour/family. Unit 57
prologue/logical stay in unfinished recent review and illogical/logically
stay Recovery P2. Preserve graphic/bibliography and every earlier priority.

Bank: 1,425 rows, 705 nonqueued and 720 queued. No canonical Tactics row
or source result changes; next pair architect/bookstore and cursor U06-004
remain. No candidate promoted, score changed, or quiz issued. Last result
stays DQ-2026-11-04 10/12. Next expected quiz remains 2026-11-05 Daily 12.

## Update 2026-11-03 - Unit 57 log/logue import

The learner's new log/logue block follows Unit 56 and is classified as
Unit 57. All eight normalized lemmas were absent from the prior bank:
append eight new_unit/P2 rows. Operational grouping: core/source dialogue,
epilogue, monologue, prologue, logic; family/support logical, logically,
illogical. The source did not provide separate textbook/extension labels.

Normalize logic's noun gloss to lô-gic/lý lẽ/cơ sở lập luận rather than
an adjective meaning hợp lý. Add illogical's missing adjective label.
Preserve original notes; record logic/logical/logically/illogical roles,
dialogue/monologue speakers, and prologue/epilogue position contrasts.
Root labels and unlisted derivatives are not activated. All eight need
first practice; no old candidate is promoted.

Restore transition allocation for Unit 57 first practice: Daily 5 Recovery,
3 current Unit 57 including a family/support answer, 2 Tactics, 1 recent/
due, 1 cooldown. Weekly 8 Recovery, 6 Unit 57, 6 Tactics, 6 due/recent,
4 tour/family. Preserve all four existing Tactics reservations: arrive/
barbecue are assigned to the next Daily; book/acting are held for later
and are not options for that next Daily. Cursor U06-002 unchanged.

Bank: 1,414 rows, 690 nonqueued and 724 queued. Unit 56 stays in
consolidation; existing conductive/conduction P1 and other priorities,
scores, candidate states, and Tactics results remain unchanged. No quiz
is issued by this import. Last completed result remains DQ-2026-11-02 11/12.

## Update 2026-11-02 - Daily Quick grading and initial coverage

Score 11/12; only Q2 conductive was missed for conduction. Keep this
repeated adjective/process contrast P1. Production was a first correction
after the latest miss and stays P1. Lower only graduate P1 -> P2 after
confident person-noun checks on 2026-10-28 and 2026-11-02. It remains
WF54-only; U06-009 is unscheduled/untested.

Hydroelectric, hydration, hydroelectricity, and hydrate were confidently
correct direct targets after prior errors, but each is a first correction/
direct success and stays Recovery P2. Hydrosphere and typography pass
first practice at new_unit/P2; overpay stays cooldown/P3. No new cooldown
or candidate. All six Unit 56 terms now have initial correct direct checks;
both support nouns were retrieved. This is coverage, not stable mastery.
Apply the existing steady Tactics allocation: Daily 5 Recovery + 4 Tactics
and 2 due Word Formation + 1 cooldown; Weekly 8 Recovery + 7 Tactics + 6
due/cooldown + 5 recent Word Formation + 4 tour/family. Keep relevant
support checks in Recovery/review cycles; a new unit can restore transition.

Airport/appointment pass first checks -> new_unit/P2, earliest normal
review 2026-11-09. Next four verified queued targets: U05-003 arrive,
U05-004 barbecue, U05-005 book (verb), U06-001 acting. Cursor U06-002.
Bank stays 1,406 rows, 682 nonqueued and 724 queued. Next quiz 2026-11-03
Daily, 12; no quiz is issued by grading.

## Update 2026-10-28 - Daily Quick grading

Score 9/12. Q3 selected product for production; retain both P1. Q7
hydroelectric/hydroelectricity and Q8 hydrate/hydration are first role
errors; add these two Unit 56 pairs to Recovery P2. Hydrant passes first
practice. The family/support hydration check was missed, so continue that
coverage. Q1 conductive and Q2 graduate are first corrections after latest
misses and stay P1. Graduate remains WF54-only; U06-009 is untested.

Lower only semiofficial P1 -> P2 after confident direct checks on
2026-10-19 and 2026-10-28; semi-permanent stays P1. Lower only dictation
P1 -> P2 after confident direct checks on 2026-10-22 and 2026-10-28.
Calligraphy passes first practice; returnable remains P3 cooldown. No new
cooldown entry or incidental candidate.

Text U04-005 passes first check -> new_unit/P2, next normal review no earlier
than 2026-11-04. New Year U04-015 is correct but uncertain -> recovery/P2
light watch, not a wrong answer. T04 Pass-A is all tested, not all mastered.
Next verified Daily pair is U05-001 airport and U05-002 appointment, both
queued/P2; next unscheduled cursor U05-003 unchanged. Bank: 1,406 rows,
680 nonqueued and 726 queued. Next quiz Thursday 2026-10-29 Daily, 12;
Friday 2026-10-30 Monthly, 50.

## Update 2026-10-27 - Unit 56 hydro/hydr import

The learner's new hydro/hydr block follows Unit 55 and becomes Unit 56.
All six terms are absent from the previous bank; append six new_unit/P2
rows without replacing any existing row. Operational classification is
4 core/source words (hydrant, hydroelectric, hydrate, hydrosphere) and
2 family/support forms (hydroelectricity, hydration). No separate source
book/extension list was supplied; do not invent missing words or labels.

Correct hydorsphere -> hydrosphere and the Vietnamese gloss thủy quyền
-> thủy quyển in the normalized addendum/bank, preserving original notes.
Clarify hydroelectric adjective versus hydroelectricity noun and hydrate
verb versus hydration noun. The hydrosphere definition follows the broad
NASA glossary sense; prefer unambiguous ocean/lake/groundwater cues.

Unit 56 receives 3 Daily current-unit slots, including a correct answer
from family/support. Unit 55 remains recent review; conductive/conduction,
graduate/graduation, and all other Recovery priorities retain their states.
The next Tactics text/new year pair, airport/appointment reservations, and
U05-003 cursor stay unchanged. Bank: 1,406 rows, 678 nonqueued, 728 queued.
No score, cooldown, candidate, or Tactics target promotion arises from
the import. No new quiz is issued; Friday 2026-10-30 remains Monthly, 50.

## Update 2026-10-27 - Grading DQ-2026-10-26

Score 10/12; wrong conductive/conduction and graduate/graduation. Keep
conductive/conduction P1. Raise graduate P2 -> P1 after repeated person-noun
misses; add selected graduation at P2. Gradual remains its separate P2.
Graduate is WF54-only; TACTICS-U06-009 remains unscheduled and untested.
Reduce lowers P1 -> P2 after a second confident direct check since 2026-10-08.
Semi-permanent and geochemistry retain P1 after first corrections following
their latest misses. Other paired forms retain their own histories.

Unit 55 autograph, biography, and support bibliography pass first practice;
Unit 54 aggressively passes first adverb practice. All remain new_unit/P2.
Overcharge remains cooldown/P3; no new cooldown item or incidental candidate.
Chat/newspaper move queued -> new_unit/P2; answers observed 2026-10-27,
so normal review is no earlier than 2026-11-03. Next verified Daily pair:
U04-005 text and U04-015 new year, still queued. U05-001 airport and
U05-002 appointment remain reserved; next unscheduled cursor U05-003.
Bank: 1,400 rows, 672 nonqueued and 728 queued. No new quiz is issued by grading.

## Update 2026-10-22 - Unit 55 root graph import

Normalize the new graph lesson following Unit 54 as Unit 55: 11 distinct
terms, 5 book words and 6 source-listed extensions used as root-family
support. Append 10 new_unit/P2 rows. Reuse Unit 53 geography with its
existing state and 2026-10-16 last_seen preserved; no duplicate or reset.

Book: autograph, biography, calligraphy, paragraph, graphic. Extensions/
root-family support: photograph, geography, telegraph, bibliography,
demography, typography. Correct source biograpy to biography and supply
the missing noun meaning of graphic in the normalized addendum. Clarify
biography/bibliography, calligraphy/typography, and noun/verb roles for
autograph and photograph. Do not invent unlisted derivatives or activate
the root label as a standalone word. All ten new terms are untested.

Unit 55 receives 6 primary current-unit Weekly slots and 3 Daily slots,
including a correct answer from the provided support/extension set.
Retain graduate/gradual and the existing P1/P2 Recovery; rotate unfinished
Unit 54/53 families through recent review. Keep the six already scheduled
Tactics targets and next unscheduled cursor U05-003. Bank: 1,400 rows,
670 nonqueued and 730 queued. No candidate promotion, Tactics promotion,
score change, or new quiz from this import. Next quiz remains Friday
2026-10-23 Weekly Quick, 30 questions.

## Update 2026-10-22 - Daily Quick

Score 11/12; only Q8 graduate was missed for gradual, without uncertainty.
Add graduate/gradual to Recovery P2. Graduate was a WF54-only check;
TACTICS-U06-009 remains unscheduled and untested. Production, conduction,
geochemical, dictation, boot, and geographer were first confident corrections
after the latest misses/uncertainty, so retain their individual priorities.
Degrade and family/support gradually passed first Unit 54 practice. Continue
the current unit because graduate was missed and other families are untested.

Dress U03-005 and cereal U04-001 passed their scheduled first checks and
move queued -> new_unit/P2; normal review no earlier than 2026-10-29.
Boot remains Recovery P2. Next verified Weekly batch: U04-002 chat,
U04-003 newspaper, U04-005 text, U04-015 new year, U05-001 airport,
U05-002 appointment. All six stay queued/P2; next unscheduled cursor U05-003.
Upkeep remains existing cooldown/P3; no new cooldown item or candidate.
Bank: 1,390 rows, 660 nonqueued and 730 queued. Friday 2026-10-23 is Weekly
Quick, 30 questions, not the Monthly Quick on 2026-10-30.

## Update 2026-10-19 - Unit 54 grad/gress import

Normalize the new grad/gress block after Unit 53 as Unit 54: 20 distinct
terms, comprising 5 book words, 8 family/support forms, and 7 extensions.
Append 17 new rows at new_unit/P2. Reuse existing Unit 32 progress and
Unit 42 grade without changing their prior status, priority, or last_seen.
Activate shared Tactics graduate as new_unit/P2 for the explicitly supplied
WF54 source, with canonical noun/verb meanings. Printed graduated remains
in the map; TACTICS-U06-009 remains unscheduled and untested.

Book: degrade, gradual, graduate, progress, aggressive. Family/support:
gradually, graduation, progression, progressive, progressively, aggression,
aggressiveness, aggressively. Extensions: grade, regress, congress,
transgress, ingress, egress, digress. Correct source agressively to
aggressively and clarify graduate person/action, gradual/gradually,
progress family roles, and aggressive family roles in the normalized
addendum. No incidental candidate is promoted.

Unit 54 now receives the three current-unit Daily Quick slots, including
at least one correct answer from family/support. Keep five Recovery slots
for the existing P1 groups and fresh P2 errors, two already scheduled
Tactics targets (dress/cereal), one recent/due check including Unit 53
unfinished families when appropriate, and one cooldown/tour check. The
Tactics cursor stays U04-002; no source target is counted as tested by
importing. Next expected quiz remains Tuesday 2026-10-20 Daily Quick.

## 2026-10-19 Daily Quick grading

Keep production/produce at P1 after Q1 selected the verb for paused
production. The learner understood the manufacturing pause but missed the
noun form. Keep conduction P1 after Q2 correct but uncertain. Raise
geochemical/geochemistry to P1 after the repeated noun/adjective error.
Add geographer/geologist to P2 after the human-geography versus rock-specialist
error. Boot becomes Recovery P2 after wrong uncertain Q9, and selected
outfit reactivates from cooldown/P3 to P2. Knee-high was understood.

Lower only diction from P1 to P2 after confident corrections on 2026-10-13
and 2026-10-19; dictation remains P1. Semiofficial, precaution, and geology
were first confident corrections after their latest misses and retain
their existing priorities. Unit 53 family/support coverage remains active
because geochemical and geographer were missed. Generative passed first
Unit 52 practice. Renewal remains cooldown/P3; no new cooldown or candidate.

Tactics boot (U03-003) moves queued -> recovery/P2; comfortable (U03-004)
moves queued -> new_unit/P2, normal review no earlier than 2026-10-26.
Next verified scheduled pair is U03-005 dress and U04-001 cereal, still
queued/P2. Next unscheduled cursor U04-002. Bank stays 1,373 rows:
640 nonqueued, 733 queued. No incidental candidate was reported or promoted.

## 2026-10-16 Weekly Quick grading

Score: 24/30 (80.0%). Correct but uncertain Q16 `almost` with sound
reasoning; wrong Q1 `production`, Q2 `conduction`, Q4 `semiofficial`,
Q10 `geology`, Q14 `geochemical`, and Q28 `precaution` (uncertain,
selected `provision` and misread `trip` as a fall). No unanswered item or
incidental new-word candidate.

Keep repeated production/conduction/semiofficial groups at Recovery P1.
Add `geology` / `geochemistry` and `geochemical` / `geochemistry` at P2;
reactivate `precaution` / `provision` from P3 cooldown to P2. `Almost`
is P2 light watch. Unit 53 book `geography`, `geometry`, `geothermal`
and family/support `geologist` passed first checks; `geology` and
`geochemical` were missed, so current-unit coverage remains active.
Stable tour checks stayed P3; no new cooldown item or candidate promotion.

Tactics Q15 `age`, Q17 `blond`, Q18 `boyfriend`, Q19 `blouse`, and Q20
`bodybuilder` moved queued -> new_unit/P2. Q16 `almost` moved queued ->
recovery/P2 because it was uncertain. The next verified pair for Monday's
Daily Quick is TACTICS-U03-003 `boot` (printed `boots`) and U03-004
`comfortable`, still queued/P2. Next unscheduled cursor U03-005.

Next expected quiz: Monday 2026-10-19 Daily Quick, 12 questions. Read
`RECOVERY_PRIORITIES_2026-10-16.md` after rotation states. Bank remains
1,373 rows, 638 nonqueued and 735 queued.

## Issuance snapshot - 2026-10-16 (historical)

`WQ-2026-10-16` is issued: 8 Recovery, 6 Unit 53 including two
word-family/support correct answers, 6 scheduled Tactics, 6 due/recent,
and 4 Unit/Topic Tour or cooldown checks. Six queued, OCR-verified Tactics
targets are used in Q15-Q20, from TACTICS-U02-002 through U02-005 and
TACTICS-U03-001 through U03-002. Their states remain queued/P2 until the
learner's answers are graded. The next unscheduled cursor stays U03-003.
No score or mastery change has been recorded for this pending quiz.

## Update 2026-10-15 - Unit 53 root `geo`

The user added a new unnumbered `geo` lesson at the end of the addendum.
Classify it as Unit 53 after Unit 52. Sixteen distinct terms are now in
`VOCABULARY_STATE.csv` at `new_unit/P2`: 5 book words, 6 word-family/support
forms, and 5 extensions. No source lemma was previously in the bank, so
all sixteen rows are new. The root label is analysis only.

Book words: geochemistry, geography, geology, geometry, geothermal.
Family/support: geochemical, geographic, geographer, geologic, geologist,
geometric. Extensions: geophysics, geocentric, geopolitics, geosphere,
geotechnology. The normalized addendum records POS and Vietnamese meanings,
including the distinction among geography/geology/geometry and the precise
solid-Earth and applied-technology senses of geosphere/geotechnology.

Unit 53 now receives 6 current-unit slots in the 2026-10-16 Weekly Quick,
including family/support correct answers. Keep 8 Recovery slots after the
recent two-way product/production error, uncertain conductor/dictation
answers, and genetic/congenital and actress/supervisor misses. Preserve the
six Tactics targets already scheduled, six due/recent checks, and four
tour/family checks. Friday is not the last Friday of October; use 30
questions, not the 50-question Monthly Quick. No quiz was issued by this
vocabulary update, and no candidate was promoted.

## Update 2026-10-15 - Daily Quick

Score 9/12. Q2-Q7, Q9, Q11, Q12 were correct; Q2 `conductor` and Q3
`dictation` were correct but uncertain. Q1 `production`, Q8 `genetic`,
and Q10 `actress` were missed. Q2 reasoning recognized the noun and
conductor but described electricity, whereas `of heat` specifies thermal
conduction. No item was unresolved; no incidental candidate was reported.

Keep `product` / `production` P1 after another two-way item-versus-output
miss. Keep `conductor` and `dictation` P1 after uncertain corrections.
`Perfunctorily`, `functionality`, and `malfunction` were first confident
corrections and remain P2 Recovery with their contrasts. Unit 52 `gene`
and `generate` passed first practice at new_unit/P2; Q8 added
`genetic` / `congenital` to P2 Recovery. `Semiannual` remains P3 cooldown.

Tactics Q9 `TACTICS-U01-005` `gym` passed and moves queued to
new_unit/P2. Q10 `TACTICS-U02-001` `actress` was confused with
`supervisor` and moves queued to recovery/P2; supervisor stays P2.
The next six verified targets for Friday's Weekly Quick are
TACTICS-U02-002 to U02-005 (`age`, `almost`, `blond`, `boyfriend`) and
TACTICS-U03-001 to U03-002 (`blouse`, canonical `bodybuilder`, printed
`body-builder`). They remain queued; next unscheduled cursor U03-003.
Bank: 1,357 rows, 616 nonqueued and 741 queued.

Use `RECOVERY_PRIORITIES_2026-10-15.md` and the current rotation files.

## Update 2026-10-14 - Unit 52 root `gen`

The user added an unnumbered `gen` lesson after Unit 51 in the addendum.
Normalize it as Unit 52: 16 distinct terms (5 book words, 6 family/support,
5 extensions). Add 15 new canonical rows at `new_unit/P2` and reuse the
existing `generous` lemma from Tactics Unit 22 as the WF52 book word. Its
shared canonical row is now `new_unit/P2`, while Tactics target ID
`TACTICS-U22-005` remains unscheduled and untested. Do not duplicate it or
credit a Tactics result merely from this vocabulary import.

Correct the source gloss for `gene` to a unit of heredity, not a cell unit.
Clarify `general` adjective/noun, `generate` / `generative` / `generation`,
and `genetic` versus `congenital`; the latter means present from birth, not
necessarily inherited. The addendum has normalized English and Vietnamese
meanings and parts of speech for all sixteen terms.

Unit 52 now receives the 3 primary current-unit slots in the next Daily
Quick, including a word-family/support correct answer. Keep 5 Recovery
questions after the 6/12 result, 2 already scheduled Tactics targets, 1
Unit 51/recent check, and 1 cooldown/tour. The gym/actress batch and Tactics
cursor U02-002 remain unchanged. No new quiz or candidate promotion was
created by this import. The last completed result remains DQ-2026-10-14.

## Update 2026-10-14 - Daily Quick

Score 6/12. Q1, Q5, Q9-Q12 were correct; Q9 (`department`) was correct but
uncertain. Q2-Q4 and Q6-Q8 were wrong; Q8 (`functionality`) was wrong and
uncertain. The learner understood that the app adds capabilities but selected
adjective `multifunctional` after `add`, and also considered bare singular
`function`. No item was unresolved and no incidental candidate was named.

Keep `semi-permanent` / `semiofficial`, `diction` / `dictation`, and
`conductor` / `conductive` at P1. Add `dictate` to P2; keep `product` P1 and
raise selected `production` back to P1 after the finished-item confusion.
`Transformation` was a first direct correction and stays P2 with `platform`.

Add Unit 51 Recovery P2 pairs `malfunction` / `dysfunction`,
`perfunctory` / `perfunctorily`, and `functionality` /
`multifunctional`. `Function` was only considered, not selected or
retrieved; it remains new_unit/P2. Unit 50 `misinformation` passed its
first check and remains new_unit/P2; `upkeep` remains cooldown/P3.

Tactics Q9 `TACTICS-U01-003` (`department`) moves to recovery/P2 because
the correct answer was uncertain. Q10 `TACTICS-U01-004` (canonical `forget`,
printed `forgotten`) moves to new_unit/P2 after a confident correct answer.
The next verified batch is `TACTICS-U01-005` (`gym`, T01) and
`TACTICS-U02-001` (`actress`, T02); both stay queued until grading. The next
unscheduled cursor is `TACTICS-U02-002`. No new cooldown item or candidate.

Use `RECOVERY_PRIORITIES_2026-10-14.md` and the current rotation files.

## Update 2026-10-13 - Unit 51 root `funct`

The user appended an unnumbered `funct` lesson after the Tactics index.
Normalize it as Unit 51 following Unit 50. Merge 11 distinct new entries
at new_unit/P2: 6 book words, 4 family/support forms, and 1 extension.
Repeated mentions in the extension list are deduplicated; `funct` remains a
root-analysis node. All new terms are untested.

Correct `chắc năng` to `chức năng` and clarify functional/functionality,
defunct versus a temporary malfunction, and perfunctory/perfunctorily.
Prioritize function/functionality, functional/multifunctional,
dysfunction/dysfunctional, malfunction noun/verb, and perfunctory/perfunctorily.

Retain every prior bank row, Recovery/cooldown state, quiz result, Tactics
target schedule/cursor, and candidate status. No Tactics mapping change or
candidate promotion. The next Daily Quick keeps 5 Recovery, uses 3 Unit 51
checks including a family/support answer, 2 scheduled Tactics, 1 Unit
50/recent check, and 1 cooldown/tour. No new quiz is generated by this import.

## Update 2026-10-13 - Daily Quick and Tactics progress

Score 11/12. Q8 selected `platform` where `transformation` was required;
add both nouns to P2 Recovery. No uncertain or unresolved answer; reasoning
was not supplied and no incidental unknown non-bank word was reported.

Lower only `production` and `reductive` to P2 after second consecutive
confident direct corrections. Keep the remaining production/reduce forms at
their individual CSV priorities. Retain the diction, conductive, and
semiofficial contrasts at P1 after first corrections following repeated
misses; retain flex/flexor at P2. No new cooldown item; mid-range stays P3.

Unit 50 `inform` and `conform` passed their first direct checks; family target
`transformation` was attempted but missed, so current-unit family coverage is
not complete. Continue remaining/lightly tested forms with new contexts.

Tactics `accounting` (TACTICS-U01-001, Q9) and `assignment`
(TACTICS-U01-002, Q10) passed first scheduled checks and move from queued to
new_unit/P2. Their next normal review is no earlier than 2026-10-20.
Next verified batch: TACTICS-U01-003 (`department`) and TACTICS-U01-004
(canonical `forget`, printed `forgotten`). They remain queued and untested;
canonical definitions/POS are checked and printed source forms are retained.
The next unscheduled cursor is TACTICS-U01-005.

Use `RECOVERY_PRIORITIES_2026-10-13.md` and the current rotation files.
Older dated update sections below retain historical counts and priorities.

## Update 2026-10-12 - Tactics Vocabulary Index queue

The three Vocabulary Index images supplied 824 printed rows across Tactics
Units 01-24. Canonical normalization produced 770 groups: 748 new canonical
rows were appended to `VOCABULARY_STATE.csv` as `queued/P2`, 22 source rows
cross-reference existing bank entries, and 54 repeated source rows were
combined.

The main CSV now contains 1,331 rows: 583 previously eligible rows and 748
queued Tactics rows. Queued rows are stored but cannot appear as answers or
distractors until `TACTICS_ROTATION_STATE.md` schedules them. The mapping and
source provenance are stored in `TACTICS_IMPORT_MAP.csv`.

Start with Pass A at Tactics Unit 01. While Unit 50 remains current, use two
Tactics targets per Daily Quick and six per Weekly Quick. Skip `sneak` and
`driven` until their OCR rows are manually confirmed. No candidate word was
promoted.

## Update 2026-10-12 - Unit 50 root `form`

The user added the Unit 50 root `form` lesson to the current addendum. The
normalized merge added 21 active entries at `new_unit/P2`: five book words,
ten word-family/support forms, and six extensions.

Existing Unit 41 lemma `form` was cross-referenced rather than duplicated;
the root label remains an analysis node. Prioritize `conform` /
`conformance` / `conformity`, `inform` / `informative` / `information` /
`misinformation`, `reform` / `reformation`, and `transform` / `transformer` /
`transformation` in the next quiz cycle. No candidate word was promoted.
Active bank is now 583 entries.

## Update 2026-10-12 - Daily Quick

Score 8/12. Q5 `diction`, Q6 `conductive`, Q9 `flex`, and Q12
`semiofficial` were missed; there were no uncertain or unresolved answers.

Raise the repeated role contrasts `diction` / `dictation` and `conductor` /
`conduction` / `conductive` to P1. Raise `semiofficial` /
`semi-permanent` to P1 after opposite-direction misses on consecutive quizzes.
Add Unit 49 `flex` / `flexor` at P2 Recovery. Keep the production and reduce
families at P1 after first confident corrections; lower `unfair` to P2.

`Actual`, `accredit`, and `jewelry` were first confident corrections and stay
at P2 with their contrasts. Unit 49 `deflection` and `reflectively` were
correct confidently on first direct practice. No new cooldown entry or
incidental candidate was added. Active bank remains 562 entries.

## Update 2026-10-09 - Weekly Quick

Score 23/30. Q12 `underrate` was correct but uncertain. Q2 `production`,
Q11 `actual`, Q14 `semi-permanent`, Q22 `diction`, Q23 `conductive`,
Q25 `accredit`, and Q26 `jewelry` were missed; Q14 and Q25 were uncertain.

Keep the production family at P1. Add or reactivate P2 contrasts for
`actual` / `actuality`, `semiofficial` / `semi-permanent`, `diction` /
`dictionary`, `conductor` / `conductive`, `accredit` / `credential`, and
`jewelry` / `stationery store`. Unit 49 Q15-Q21 scored 7/7 confidently;
continue the remaining/lightly tested forms. No incidental candidate was
added or promoted. Active bank remains 562 entries.

## Update 2026-10-08 - Daily Quick

Score 10/12. Q7 `flexibility` and Q10 `addicted` were missed; add their
adjective/noun contrasts to P2 Recovery. Q3 `production` was correct but
uncertain; clarify the noun phrase `factory production` and keep its existing
P1 family watch. `Reduction`, `reduce`, and `productive` were first confident
corrections, not yet stable enough for cooldown. Lower `audibly` to P2.

Unit 49 `reflect` and `deflect`, Unit 48 `introduce`, and Listening `magazine`
were correct confidently. `Semiannual` remains stable P3 cooldown. No
incidental candidate was added or promoted. Active bank remains 562 entries.

## Update 2026-10-07 - Unit 49 roots `flect` / `flex`

The addendum added roots `flect` / `flex` = bend. The merge added 20 active
entries at `new_unit/P2`. Root labels remain analysis nodes rather than active
lemmas. No candidate word was promoted.

Prioritize the deflect, inflect, reflect, and flexible word families in the
next Quick cycle.

## Update 2026-10-06 - Unit 48 roots `duc` / `duct`

The addendum added roots `duc` / `duct` = lead/bring. The merge added 20
active entries at `new_unit/P2`. Existing Unit 32 `produce` and Unit 44
`aqueduct` were cross-referenced rather than duplicated. No candidate word was
promoted.

Prioritize the `conduct`, `produce`, and `reduce` word families in upcoming
Quick cycles.

## Update 2026-10-06 - Unit 47 root `dict`

The addendum added root `dict` = say/speak. The merge added 21 active entries
at `new_unit/P2`. Existing Unit 31 `predict` was cross-referenced rather than
duplicated. Root label `dict` remains an analysis node. No candidate word was
promoted.

Prioritize `contradict`, the `indicate` family, the `addict` family, and the
`dictate` family in the current quiz cycle.

## Update 2026-10-01 - Unit 46 root `cred`

The addendum added root `cred` = believe/trust. The merge added 11 active
entries at `new_unit/P2`. Root label `cred` remains an analysis node rather
than a standalone lemma. No candidate word was promoted.

Prioritize the credible word family, `credence` versus `credential`, and
`credible` versus `credulous` in the 2026-10-02 Weekly Quick.

## Update 2026-09-30 - Unit 45 root `aud`

The addendum added root `aud` = hear/listen. The merge added 10 active entries
at `new_unit/P2`: five book words, word-family/extension items, and support verb
`applaud`. User form `applauded` was normalized to lemma `applaud`. Root label
`aud` remains an analysis node rather than a standalone lemma. No candidate
word was promoted.

Prioritize the `audible` family, `audience` versus `auditorium`, and
`audition` versus `auditory` in the next Quick cycle.

## Update 2026-09-29 - Unit 44 root `aqua`

The user addendum added the second root lesson, `aqua` = water. The merge
added 15 active entries at `new_unit/P2`: five book words, four family/support
words, and six extensions. Root label `aqua` remains an analysis node rather
than a standalone lemma. No candidate word was promoted.

Prioritize `aquarium` / `aquaculture`, `aquatic` / `aquatics`, `aqueduct` /
`aquifer`, and `aqualung` / `lung` in the next quiz cycle.

## Update 2026-09-29 - Listening Unit 19 `Shopping`

The listening supplement added 7 new active entries at `new_unit/P2`:
`magazine`, `necklace`, `envelope`, `shampoo`, `jewelry`, `grocery store`, and
`stationery store`. User plurals were normalized to singular lemmas. Existing
Unit 23 `drug` was cross-referenced rather than duplicated. No candidate word
was promoted.

Include at least one Listening Unit 19 item in the next Daily Quick after
Recovery and current Unit 44 coverage.

## Update 2026-09-24 - Unit 43 root `act`

The project has moved from the Unit 22-42 prefix sequence into the root-learning
phase. The user addendum added root `act` vocabulary. The merge added 20 new
active entries at `new_unit/P2`: five book words, word-family forms, and
extensions. Existing Unit 32 `proactive` was cross-referenced rather than
duplicated. The root label `act` and affix hints remain analysis notes.

Prioritize `inactive` / `inactivate` / `active` / `activate`, `react` /
`reaction`, `transact` / `transaction`, and `actual` / `actually` /
`actualize` / `actuality` in first-practice questions.

## Update 2026-09-21 - Unit 42 `up-`

The addendum import added 28 active entries at `new_unit/P2`: 5 book words,
10 extensions, and 13 support/general words. Prioritize `update` vs
`upgrade`, `upbringing` with support word `strict`, `uplift` vs
`upset`, and `upkeep` vs `uphold`.

The user-listed forms `bringing` and `coming` were normalized to lemmas
`bring` and `come`. Root hints `date`, `set`, and `turn` remain notes
only and were not promoted. No candidate words were promoted.

## Update 2026-09-16 - Unit 41 `uni-`

The addendum import added 11 active entries at `new_unit/P2`. Prioritize
`uniform` / `uniformity` and `universe` / `universal`, including support-word
coverage.

## Update 2026-09-15 - Unit 40 `under-`

The addendum import added 20 active entries at `new_unit/P2`. Prioritize
`underestimate` vs `underrate` and `understate` vs `understatement`.

## Update 2026-09-14 - Unit 39 `un-`

The addendum import added 16 active entries at `new_unit/P2`. Prioritize
`uncertain` / `uncertainty`, `unfair` / `unfairly` / `unfairness`, and
`unpredictable` / `unpredictability` word-family roles.

## Update 2026-09-08 - Unit 36 `super-`

The addendum import added 32 approved entries: two general words
(`cheering`, `unbearable`) and Unit 36 `super-` book words, word families, and
extensions. All new entries begin as `new_unit` at P2.

`vise` was excluded: it means a holding tool, not "look", and is not a useful
base form for `supervise`.

## Update 2026-09-09 - Daily Quick

The Daily Quick scored 10/12. Keep `provision` vs `protection` and `profound`
vs `profoundly` at P1 after fresh role errors. Keep `semiconscious` and
`substitution` at P1 for one more check after their first confident
corrections. Move `protective` and `perceptive` vs `observable` to cooldown.

Unit 35 `submit`, `submerge`, and `subway`, Unit 34 `semisweet`, and Unit 36
`supervision` were correct confidently.

## Update 2026-09-09 - Unit 37 `syn-` / `sym-`

The addendum import added 13 new entries and normalized existing `symptoms` to
the singular lemma `symptom`. Unit 37 now contains 14 active entries at
`new_unit/P2`.

Book words are `synchronize`, `syndrome`, `synonym`, `sympathy`, and
`symphony`. Prioritize the word-family contrasts `synchronize` /
`synchronization`, `synonym` / `synonymous`, `sympathy` / `sympathetic` /
`sympathize`, `symphony` / `symphonic`, and `syndrome` / `symptom`.

## Update 2026-09-10 - Daily Quick

Score: 8/12. Raise `tolerating` to P1 after an unresolved gerund-subject
question. Add P2 `synonym` vs `synonymous`, `superficial` vs
`superficiality`, and `subordinate` vs `supervisor`. Lower
`semiconscious`/`subconscious` and `substitution`/`subtitle` to P2 after
second confident corrections.

## Update 2026-09-10 - Unit 38 `trans-`

The addendum import added 21 active entries at `new_unit/P2`. Prioritize the
word-family contrasts `transfer` / `transference`, `translate` / `translation`
/ `translator`, and `transparent` / `transparency` / `transparently`.

## Update 2026-09-03

Unit 35 `sub-` and supporting general vocabulary were added from the current
word-formation addendum. The active bank now includes `subconscious`,
`substandard`, `substitute`, `substitution`, `suburb`, `suburban`, `subway`,
`subtitle`, `substance`, `submarine`, `subheading`, `submit`, `subtotal`,
`subject`, `subdivide`, `subordinate`, `submerge`, `threshold`, and `ratio`.
Base/support words `conscious` and `standard` were added for word-family
contrast practice. Start all new terms at `new_unit/P2` and prioritize the
contrast pairs listed in the latest recovery priorities.

Additional reading vocabulary recently added from Outwork:

- `symptom`
- `boredom tolerance`
- `monotonous`
- `tap out`
- `stimulation`
- `endurance`
- `tolerating`
- `compounding`
- `sustained`

Unit 30 `post-` vocabulary added on 2026-08-10:

- `postgraduate`
- `postpone`
- `postscript`
- `post-traumatic`
- `postwar`
- `postponement`
- `post-paid`
- `post-crisis`
- `post-match`
- `post-accident`
- `post-flight`
- `post-holiday`
- `post-concert`

Unit 31 `pre-` vocabulary added on 2026-08-11:

- Book words: `prearranged`, `preorder`, `prepare`, `preschool`, `preview`
- Extended words: `prepaid`, `pretest`, `predict`, `preheat`,
  `pre-exist`, `pre-book`, `precooked`, `pre-sale`, `prevent`,
  `precaution`

Additional update on 2026-08-11:

- Outwork: `compounding`, `sustained`
- Unit 23 supplement reconciled from addendum: `drug`

Unit 32 `pro-` vocabulary added on 2026-08-12:

- Book words: `proceed`, `profound`, `promote`, `protect`, `provide`
- Word families: `profoundly`, `profundity`, `promoter`, `promotion`,
  `promotional`, `protection`, `protective`, `protector`, `provision`
- Extended words: `proactive`, `produce`, `progress`, `project`, `promise`,
  `propose`, `program`, `prospect`, `profit`, `prohibit`

Unit 33 `re-` vocabulary added on 2026-08-17 after the Daily Quick:

- Book words: `rearrange`, `recycle`, `renew`, `return`, `rewrite`
- Word families and support words: `arrange`, `cycle`, `recyclable`,
  `recycling`, `renewable`, `renewal`, `returnable`, `rewritable`
- Extended words: `reorganize`, `rebuild`, `recover`, `replace`, `replay`,
  `reconsider`, `remind`, `recreate`, `reuse`, `reunite`, `refund`,
  `reconnect`, `refill`, `resell`
- Normalization: user note `reweitable` was corrected to `rewritable`.

Unit 34 `semi-` vocabulary added on 2026-08-18 after the Daily Quick:

- Book words: `semicircle`, `semicolon`, `semi-detached`, `semifinal`, `semisweet`
- Word families and support words: `circle`, `semicircular`, `colon`, `detached`
- Extended words: `semiconscious`, `semiannual`, `semiformal`,
  `semi-solid`, `semi-professional`, `semiautomatic`, `semidarkness`,
  `semiofficial`, `semi-permanent`, `semi-domesticated`

## Update 2026-09-23 - Daily Quick

The Daily Quick scored 9/12. Keep the `unfair` word forms at P1 after the
learner identified the adverb role but selected adjective `unfair` with
uncertainty. Raise `update` / `upgrade` / `uphold` to P1 after `upgrade` was
selected for supporting a court decision. Add P2 `uncertainty` versus
adjective forms. Keep `perceptive` / `observable` and `universe` / `universal`
at P1 after their first confident direct corrections.

Unit 42 `uplift`, `upfront`, and support word `root` were correct. Unit 40
`understaffed` and cooldown `illegible` were also correct. No incidental
candidate was added.

## Last valid completed quiz (historical)

- Quiz date: Monday 2026-11-16
- Answer/grade date: Monday 2026-11-16
- Quiz ID: DQ-2026-11-16
- Type: Daily Quick
- Recorded result: 12/12 (100.0%)
- Correct but uncertain: none
- Wrong without uncertainty: none
- Wrong and uncertain: none
- Unanswered/unresolved: none
- Incidental candidates: none
- Exact grading source: `QUIZ_2026-11-16_DAILY.md`
- Result and reviews: `QUIZ_HISTORY_WEEK_2026-11-16_to_2026-11-20.md`

Earlier valid records remain in their dated history files. Never apply their
question sentences or option letters to DQ-2026-09-22.

## Earlier August progress

Available results from the first August quiz week:

| Date | Type | Result | Notes |
|---|---|---:|---|
| 2026-08-03 | Daily Quick | 8/12 | Recovery heavy after July cumulative |
| 2026-08-04 | Daily Quick | 12/12 | `objective` correct but uncertain |
| 2026-08-05 | Daily Quick | 10/12 | Errors on `objective` and `observant` |
| 2026-08-06 | Daily Quick | 8/12 recorded | Recovery evidence shows `observant`, `oversleep`, `outburst` issues |
| 2026-08-07 | Weekly Quick | 23/30 | Valid Friday Weekly Quick completed |

## Week of 2026-08-10 progress

| Date | Type | Result | Notes |
|---|---|---:|---|
| 2026-08-10 | Daily Quick | 11/12 | Q1 `outburst` correct but uncertain; Q12 `monotonous` wrong |
| 2026-08-11 | Daily Quick | 10/12 | Q4 `perception` wrong; Q8 `endurance` wrong and uncertain; `rotated` recorded as candidate |
| 2026-08-12 | Daily Quick | 9/12 | Q4 `tolerating` wrong; Q10 `sustained` wrong and uncertain; Q12 `precaution` wrong; Q2/Q11 correct but uncertain |

## Current week progress (historical, August 2026)

| Date | Type | Result | Notes |
|---|---|---:|---|
| 2026-08-17 | Daily Quick | 10/12 | Q1 `tolerating` wrong; Q10 `post-flight` unanswered; Unit 32 first-practice checks correct |
| 2026-08-18 | Daily Quick | 9/12 | Q3 `post-flight` wrong and uncertain; Q5 `precaution` wrong; Q11 `perceptive` wrong and uncertain; `landing` recorded as candidate |
| 2026-08-20 | Daily Quick | 11/12 | Q8 `semicircular` wrong; selected noun `semicircle`; no uncertain answers |

## Week of 2026-08-24 progress

| Date | Type | Result | Notes |
|---|---|---:|---|
| 2026-08-24 | Daily Quick | 9/12 | Q1 `semicircular` wrong; Q5 `sustained` accepted due ambiguous prompt; Q10 `provision` wrong and uncertain; Q11 `protective` wrong; Q2/Q12 correct but uncertain; `emergency` recorded as candidate |

## Current recovery priorities (historical; see latest RECOVERY_PRIORITIES_*.md)

Use `RECOVERY_PRIORITIES_2026-11-16.md` and the current CSV for the complete queue.

P1:

- `produce` / `product` retain P1; productive lowers to P2 after confident
  adjective corrections 2026-11-04/09. Production is separately P2.
- `conductor` retains P1; conduction lowers to P2 after direct corrections 2026-11-10/11.
- `permit` / `permission` retain P1: first fully correct paired correction
  2026-11-16 after repeated inverse document/approval errors; recheck again.

P2:

- `particular` / `particularly` stay P2 after particularly's first correction.
- `expedition` / `compartment` stay P2; expedition first correction on
  2026-11-16, compartment not directly tested.
- `conduction` now P2 after two confident direct process-noun corrections.
- `conductive` alone lowers P1 -> P2 after confident adjective checks 2026-11-03/05.
- `productive` now P2 after two confident adjective corrections.
- `management` / `manager` remain light watch: management first confident
  check 2026-11-09; manager first confident direct person check 2026-11-10.
  Singular manager needs a determiner, as in a poor manager.
- Unit 56 `hydroelectric` and `hydrate` retain Recovery P2.
  Hydroelectricity and now hydration are cooldown/P3 after two direct noun checks.
- `logically` / `bibliography` stay Recovery P2. Only illogical/graphic
  enter cooldown/P3 after two direct confident corrections on 2026-11-05/10.
- `geochemistry` and `semi-permanent` lower P1 -> P2 on 2026-11-04.
- `production` and `geochemical` lower P1 -> P2; related untested forms retain priority.
- Tactics `new year` stays P2: first unmarked correct check on 2026-11-03
  after earlier uncertainty; require another varied confident retrieval.
- `semiofficial` and `dictation` lowered from P1 after second confident direct checks
- `graduate` lowered P1 -> P2 after two confident person-noun corrections
- `graduation` after event noun selected for a job applicant; `graduate` is now P2
- `gradual` retains P2 after the earlier adjective/person contrast
- `reduce` lowered to P2 after two confident direct verb checks; related forms retain own states
- `geology` after its first confident correction; `geochemistry` is now P2
- `geographer` / `geologist` after Q8 people/services versus rock-specialist miss
- `boot` / `outfit` after wrong uncertain knee-high rubber footwear Q9
- `diction` and `dictation` are individually P2 after their recorded corrections
- `precaution` / `provision` reactivated from P3 after Q28 travel-risk miss
- Tactics `almost` after Q16 correct but uncertain; reasoning sound
- `transformation` / `platform` for change process versus supporting system
- `dictate` after selecting a verb where `dictation` noun was needed
- `malfunction` / `dysfunction`, `perfunctory` / `perfunctorily`, and
  `functionality` / `multifunctional` after Unit 51 first-practice errors
- `genetic` / `congenital` after inherited DNA was confused with a
  present-from-birth meaning
- `actress` / `supervisor` for performer versus manager role
- `department` after a correct but uncertain Tactics answer
- `reductive` after consecutive direct corrections
- `audible` / `audibility` / `audibly`
- `flexible` / `flexibility`
- `flex` / `flexor`
- `addict` / `addicted`
- `unfair` / `unfairly` / `unfairness`
- `actual` / `actuality`
- `dictionary` linked to the diction/dictation contrast; use individual CSV priorities
- `accredit` / `credential`
- `jewelry` / `stationery store`
- `indicator` / `indication`
- `uncertainty` / `uncertainly`
- `aquatic` / `aquaculture`
- `actual` / `actually`
- `credence` / `credibility`
- `underrate` (`understate` is now cooldown)
- Unit 46 word families and due older groups

Current Unit 64 coverage:

- Twelve supplied terms: export, exportation, import, importation, importer,
  important, support, supporter, supportive, portable, portability, porter.
- Historical direct-correct count 5/12, seven direct-targeted terms. Importer/
  supportive November 23, portable/export/import November 26 have direct
  successes. Portable Q1 correct but Q2 wrong selected role, so portable/
  portability P1; supporter/supportive P2 after person/adjective error.
  Five lack direct targets: exportation/importation/important/support/porter.
  Supplied family-noun/adjective practice met, not stable mastery.
- Supporter initially person noun; portability physical carryability noun;
  importation C/U. Preserve original raw notes and avoid export/exportation
  or import/importation choices where both process nouns would fit.
- Daily 5R + 3 current + 2 Tactics + 1 recent + 1 cooldown; Weekly
  8R + 6 current + 6 Tactics + 6 due/recent + 4 tour/family when applicable;
    next Friday November 27 Monthly 50. Unit 63 complete initial 8/8 in review.

Recent Unit 63 coverage:

- Eight supplied targets: photocopy, photocopier, photogenic, photograph,
  photography, photographer, photosynthesis, photosynthesize; initial coverage complete 8/8.
- Photograph reuses canonical Unit 55; no duplicate row or reset. Seven new
  rows are new_unit/P2. Photocopier/photographer/photography pass November 18;
  photocopy/photogenic/photosynthesize pass November 19; photograph picture
  noun passes November 23 via canonical WF55. Photosynthesis first process-noun
  check passes November 26; retain new_unit/P2, not mastery. Continue
  supplied family-role contrasts, including
  copy/machine, picture/person/activity, and process noun versus verb.
- All eight source terms now have initial direct successes. Consolidate their
  individual roles in recent review under unfinished Unit 64 transition;
  no remaining first-target reservation and no mastery inference.

Recent Unit 62 coverage:

- Source nouns: earphones, headphones, microphone, phonics; first coverage complete 4/4.
- Microphone/phonics/headphones pass first checks on 2026-11-17; all remain
  new_unit/P2. Earphones passes its first direct check on 2026-11-18 and stays
  new_unit/P2. Earphones/headphones
  are plural listening-device terms with overlapping meanings; avoid
  ambiguous contrasts. Microphone is a count sound-input device noun.
  Phonics is uncountable letter-sound reading instruction, not grammar teaching.
- No standalone support/family form supplied. Prefer earlier supplied support
  forms in recent/Recovery slots. Check all four across the cycle before steady.
- Consolidate each Unit 62 term individually under Unit 63 transition;
  no mastery inference from complete initial checks.

Recent Unit 61 coverage:

- Five core/source nouns: pedal, pedicure, pedometer, centipede, expedition.
- Initial direct practice complete 5/5 after 2026-11-16: pedicure/centipede
  first checks pass, expedition now cooldown/P3 after November 23 second correction. Pedal
  new_unit/P2; pedometer cooldown/P3 after its second varied success.
  Pedicure/centipede remain new_unit/P2. No extra family form or pedal verb activated.
- Preserve Unit 61 in recent review under the current Unit 64 transition.
  Keep earlier unfinished units and support forms in rotation;
  initial Unit 61 coverage is not stable mastery of all terms.
- Test noun meanings/collocations and continue earlier supplied word-family
  forms in Recovery/recent slots. Prior units keep their unfinished coverage.

Recent Unit 60 coverage:

- Core/source: apart, apartment, compartment, depart, department,
  participate, particular. Support: departure, particularly.
- Seven new lemmas plus existing apartment activated new_unit/P2 for WF60.
  Department remains Recovery P2 with its earlier uncertainty/date intact.
  TACTICS-U16-001 apartment is still unscheduled/untested; no Tactics credit.
- Apartment/departure/particularly/compartment/particular have fresh correct checks,
  five of nine. Particularly P3 after November 11/19, compartment P3 after
  November 17/23 corrections. Particular first direct correction stays P2;
  four still need fresh targets. Departure
  meets the support requirement; initial coverage incomplete.
- These groups are operational; no separate textbook/extension list supplied.

Recent Unit 59 coverage:

- Core/source: admit, dismiss, emit, permit, submit.
- Support: admission, admissible, dismissal, dismissive, emission,
  permission, submission, submissive. Include a support correct answer in
  the current cycle and test verb/noun/adjective or meaning contrasts.
- Emit/admission/dismissive/emission/permission/permit/dismissal/submission
  now have direct correct fresh checks: 8/13, eight attempted. Submission
  first support-noun check passes November 19. Five need fresh targets:
  admit, dismiss, submit, admissible, submissive. Admission's acknowledgement
  sense passed, not its entry sense. Permission/permit stay Recovery P2;
  submit's authority sense still needs a direct check. Initial coverage incomplete.
- No separate textbook/extension split was supplied; groupings are operational.

Recent Unit 58 coverage:

- Core/source: manage, manipulate, manual, manufacture, manuscript.
- Family/support: manager, management, manipulation, manipulative,
  manually, manufacturer.
- Manual noun/manufacturer support passed first confident checks; manually
  passed 2026-11-09 and manager passes first direct target 2026-11-10.
  Management/manager remain P2 watch. Five of eleven have direct correct
  targets; six still need first checks. Support requirement met.
  Continue action/person/process and adjective/adverb context contrasts.
- No separate textbook/extension list was supplied; these groupings are
  operational. Source typo manufactuer is normalized to manufacturer.

Recent Unit 57 coverage:

- Core/source: dialogue, epilogue, monologue, prologue, logic.
- Family/support: logical, logically, illogical.
- Logic/dialogue/logically passed on 2026-11-03; epilogue/monologue passed
  2026-11-04; illogical corrects its first miss and prologue passes first
  practice on 2026-11-05. Logical's first correction November 18 completes
  historical initial correct coverage 8/8, not mastery. Illogical/logically
  pass second corrections after latest errors November 26 and enter P3;
  logical enters cooldown/P3 after second correction November 23.
  Transition now applies to current Unit 64.
  These are operational source groupings, not inferred textbook labels.

Recent Unit 56 coverage:

- Core/source: hydrant, hydroelectric, hydrate, hydrosphere.
- Family/support: hydroelectricity, hydration.
- Initial coverage complete: hydrant passed 2026-10-28; the other five
  source terms passed direct checks on 2026-11-02, including both support
  nouns. Hydroelectricity enters cooldown/P3 on 2026-11-03 after its second
  confident direct noun check. Hydration joins cooldown/P3 on 2026-11-04
  after a second confident noun correction; keep hydroelectric/hydrate Recovery P2.
  Hydrosphere is new_unit/P2 after first practice. This initial coverage
  activated steady allocation on 2026-11-02, now paused for new Unit 57
  first practice, now continuing for Unit 58; retain the coverage record
  with the noun-only cooldown changes.

Recent Unit 55 coverage:

- Book: autograph, biography, calligraphy, paragraph, graphic.
- Source-listed extensions/root-family support: photograph, geography,
  telegraph, bibliography, demography, typography.
- Autograph, biography, and support bibliography passed first practice in
  DQ-2026-10-26, graded 2026-10-27; calligraphy passes DQ-2026-10-28,
  and typography passes DQ-2026-11-02.
  Untouched terms still need first checks;
  reused geography retains its prior history. Continue book/support rotation.

Recent Unit 54 coverage:

- Book: degrade, gradual, graduate, progress, aggressive.
- Family/support: gradually, graduation, progression, progressive,
  progressively, aggression, aggressiveness, aggressively.
- Extensions: grade, regress, congress, transgress, ingress, egress, digress.
- Degrade, gradually, and aggressively passed first practice. Graduate
  is now P2 after two confident person-noun corrections; graduation and gradual are P2.
  Other untested lesson terms need first practice; reused progress and grade retain their earlier history.
  Continue book/family coverage without treating one adverb success as unit mastery.

Recent Unit 53 coverage:

- Book words: `geochemistry`, `geography`, `geology`, `geometry`, `geothermal`
- Family/support: `geochemical`, `geographic`, `geographer`, `geologic`,
  `geologist`, `geometric`
- Extensions: `geophysics`, `geocentric`, `geopolitics`, `geosphere`,
  `geotechnology`
- `Geography`, `geometry`, and `geothermal` passed first practice at
  new_unit/P2. `Geology` now has one confident correction at Recovery P2.
  `Geochemical` / `geochemistry` are P1 after a repeated error;
  `geographer` / `geologist` are P2 after the new specialist contrast.
  Geochemical and geographer each have a first confident correction on
  2026-10-22; their priorities remain unchanged until varied retrieval is stable.
  Other untested terms retain their states. Include family/support answers next cycle.

Recent Unit 52 coverage:

- Book words: `gene`, `general`, `generate`, `generous`, `genius`
- Family/support: `genetic`, `generally`, `regenerate`, `degenerate`,
  `generative`, `generation`
- Extensions: `gender`, `genuine`, `genesis`, `indigenous`, `congenital`
- `Gene` and `generate` passed first direct practice and remain new_unit/P2.
  `Genetic` was missed with `congenital`; both now require P2 Recovery.
- `Generation`, `generally`, `regenerate`, and `generative` passed first checks and
  remain new_unit/P2. Other untested Unit 52 terms retain their states.
  `Generous` reuses the Tactics
  T22 canonical row; that target ID remains untested. Continue family/support
  answer coverage in the next quiz cycle.

Recent Unit 51 coverage:

- Book words: `defunct`, `function`, `dysfunction`, `malfunction`,
  `multifunctional`, `perfunctory`
- Family/support: `functional`, `functionality`, `dysfunctional`, `perfunctorily`
- Extension: `functionary`
- Q6 `malfunction`, Q7 `perfunctory`, and Q8 support noun `functionality`
  were missed on 2026-10-14; `malfunction` and `functionality` received
  first confident direct corrections on 2026-10-15 and stay Recovery P2.
- `Function` passed first practice on WQ Q24 and remains new_unit/P2;
  `functional` and `dysfunctional` still need direct first practice.
  Include a family/support answer next cycle.

Recent Unit 50 coverage:

- Book words: `conform`, `inform`, `platform`, `reform`, `transform`
- Word families/support: `conformable`, `conformance`, `conformity`,
  `conformist`, `informative`, `information`, `misinformation`,
  `reformation`, `transformer`, `transformation`
- Extensions: `formal`, `formation`, `formula`, `formulate`, `formless`,
  `deform`
- Existing Unit 41 `form` is cross-referenced and is not duplicated.
- Q6 `inform` and Q7 `conform` passed first direct practice; Q8 family target
  `transformation` was initially missed, then corrected on 2026-10-14 Q5.
  `Misinformation` passed its first direct check on 2026-10-14 Q11. Continue
  Unit 50 family coverage and Recovery.

P3 cooldown:

- `Precaution` and `provision` were reactivated to Recovery P2; exclude
  them from the current cooldown list.
- `mid-range` remains stable after the 2026-10-13 price-context check.
- `overcharge` / `overpay`, `understate`, and `semiannual` remain stable.
- `aquifer` / `aqueduct`, `returnable`, `uphold`, `upkeep`, `synonymous`,
  `transparently`, and `superficiality` are newly stable cooldown items.

The historical cooldown list below excludes terms reactivated above.

Cooldown / light watch:

- `protective` after another confident adjective use
- `perceptive` vs `observable` after both sides were correct in consecutive quizzes
- `threshold` vs `ratio` after a confident trigger-level recovery answer
- `semiannual`, `objective`, and `midstream` after confident correct checks
- `post-flight` vs `postwar`
- `perceptive` vs `persuasive`
- `outburst` vs `outbreak`
- `monotonous`
- `sustained` (correct on 2026-08-17 and 2026-08-18 after prior miss)
- `endurance` (correct on 2026-08-12 and 2026-08-18 after prior confusion)
- `perspective` (correct confidently on 2026-08-17 after prior uncertainty)
- `overlook` (correct confidently on 2026-08-17 after prior uncertainty)
- `illegible` vs `illiterate`
- `non-essential` vs `non-urgent`
- `misuse` vs `mislead` vs `mismatch`
- `illogical` vs `irrelevant` vs `irrational`
- `intersect`
- `midstream`
- `multipurpose`
- `oversleep`
- `outspoken`
- `microaggression`
- `objective`
- stable Unit 27 and Unit 28 terms

## Recommended Weekly Quick for 2026-10-16 (historical issuance plan)

Use 30 questions:

- 8 Recovery questions, rotating P1 and recent Unit 52/51 P2 contrasts
- 6 Unit 53 current-unit questions, including word-family/support answers
- 6 scheduled verified Tactics Tier-A targets across T02 and T03
- 6 due/recent-unit checks, including Unit 52/51/50 family roles
- 4 Unit Tour / Topic Tour / word-family checks

Use new contexts and do not repeat the Weekly sentences verbatim.

Use new sentence contexts. Rotate P2 instead of placing every P2 item in one
quiz. Save the exact questions, A-D order, and key before delivery.

## Operational priority

For every quiz, use:

1. Recovery
2. Due words
3. Current unit coverage
4. Scheduled Tactics targets
5. Unit Tour
6. Topic Tour
7. Cooldown and long-unseen terms

Avoid pure random selection. Avoid repeating exact sentence text from recent
quizzes unless intentionally checking Recovery.

Use `PROJECT_SKILLS.md` to keep questions close to work, product, reading, and
daily-life contexts, and to explain mistakes as contrast-based memory.

Use `NEW_WORD_CANDIDATES.md` to record incidental non-bank words that the
learner explicitly says they do not know. Do not promote those candidates into
`VOCABULARY_STATE.csv` without user approval.

## Source limitation note

The earlier Word Formation source files for Unit 01-21 were not available in
this workspace. The Tactics Vocabulary Index is a separate source track and
now provides Tactics Units 01-24. Do not treat those Tactics units as missing
Word Formation units or merge their numbering without the `tactics-uXX`
namespace.
