# Rubric and feedback

Read for preflight, grading and review. Thresholds come from ../config/settings.json.
Do not compare the learner to one mandatory English reference.

## Meaning: at least 80%

Before issue, freeze idea IDs, Vietnamese meanings, weights and essential flags.
Grade each idea 0 (missing/wrong), 0.5 (partly conveyed), or 1 (conveyed).
Weighted coverage = sum(weight * score) / sum(weight).
For a positive score cite an exact substring of the learner's original text;
explain omissions, contradictions and partial credit. Accept valid paraphrases.
An essential idea must score 1; a reversal of negation, agent, central conclusion,
cause/effect or time that changes the source meaning blocks PASS even if total is 80%.
Do not add new essential requirements after seeing an answer.

## Vocabulary: at least 70%

The denominator is distinct content lemmas/phrases actually used, including non-bank
and incorrect words. The numerator is those distinct units used correctly in every
occurrence and matched to eligible entries in the frozen lesson bank snapshot.
Repeated uses add neither denominator units nor extra credit. If one repeated use is
wrong, that lemma does not earn correct-use bank credit in this attempt.
This conservative mixed-use rule makes portable-correct/portable-wrong visible.

Use tokens and a teacher-reviewed lexical ledger. Cover every non-function, non-name
word token exactly once; do not omit difficult/outside words to increase the ratio.
Declared proper names and numbers are excluded, not credited. Closed-class grammar
words are listed in config/function-words.json. Include lexical have/do uses manually
when their meaning matters; the default token screen is not a POS tagger.
An explicitly reviewed nearby spelling error in a function word remains a spelling
error but can use the guarded function_corrections field so it is not misclassified
as a new content lemma. This does not alter the original submitted text or thresholds.
Evidence must be English spans from the actual text, not invented corrected text.

Inflections map to the same lemma: imported -> import. Derivations remain distinct:
supportive != supporter, portable != portability. Exact surface matches to known bank
lemmas take precedence over suffix guesses. The helper accepts regular inflections
and configured irregulars; unsupported forms require a documented config correction,
not a guessed family merge. A legitimate outside word is not automatically bad English;
it earns no library credit and is shown separately. Queued words never gain active
eligibility or Tactics credit through this ledger.

For a multiword bank phrase use its contiguous token span once, including its function
words when needed. It consumes that span; no overlapping component credit.
Membership alone is insufficient: meaning, POS and collocation must be appropriate.
Set correct=false for wrong use. Explain valid but uncredited alternatives kindly.
If a known lemma is used in a valid English sense/POS not activated in the bank,
omit bank_key and explain the unactivated sense. It counts as uncredited vocabulary,
not automatically a language error. For example, an entry for book as the reservation
verb does not by itself activate book as the publication noun; project verb and
project noun likewise need separate sense checks.

## Clarity: 0–4, pass at least 3

0: no assessable English; 1: meaning repeatedly unrecoverable;
2: reader must guess important links or referents;
3: meaning is clear on one careful reading, ordered ideas, minor errors do not obscure it;
4: clear, cohesive and natural, with appropriate style.
Grammar, agreement, word order, tense, articles and linking inform this score and
specific feedback. Minor grammar errors alone do not force failure at early levels.
No claim of automatic semantic grading: the teacher supplies and justifies these judgments.

PASS requires all gates, not a compensating average: meaning >=80%, vocabulary >=70%,
clarity >=3, essential ideas complete, no critical contradiction. Empty/unreviewed
submissions cannot pass. Report exact fractions and percentages, plus failed gates.

## Feedback and daily completion

First report PASS / CHƯA ĐẠT and the three criteria; both are completed practices.
Show an idea table, then up to three
highest-impact errors with original quote, correction and short Vietnamese explanation.
Record all material errors in assessment data even if only three are explained first.
Identify correct alternatives as correct. Do not invent a weakness to fill a quota.
Give brief corrected examples and finish after the single grade, whether PASS or not.
Do not ask for a rewrite or another attempt of this paragraph. Save the error contrasts
for naturally fitting situations in future new daily topics. A later explicit model
request can use model command; it does not reopen the task or change the score.
Historical submissions/results remain immutable. A new request on another day gets
a fresh paragraph, not a renamed version of the previous failed exercise.

Source inspiration for content, organisation and language dimensions:
https://www.cambridgeenglish.org/images/47528-information-for-candidates-document.pdf
The 80/70/3 thresholds and this learning workflow are project-specific, not Cambridge rules.
