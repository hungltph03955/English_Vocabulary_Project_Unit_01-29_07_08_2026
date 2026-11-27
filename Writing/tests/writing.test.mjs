import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createEngine, parseCsv, hash } from '../scripts/writing.mjs';

const actualWriting = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reference = 'I chose a portable device for travel because its portability is important. A supportive photographer helped me choose it. The photographer offered support and a refund. The device is lightweight and easy to carry. I can use it for photography and take a photograph during travel. Its portability is useful.';
const vocabulary = [
  ['portable', 'adjective', 'recovery', 'P1'], ['portability', 'noun', 'recovery', 'P1'],
  ['supporter', 'noun'], ['supportive', 'adjective'], ['support', 'noun/verb'],
  ['photograph', 'noun/verb'], ['photography', 'noun'], ['photographer', 'noun'],
  ['refund', 'verb/noun'], ['device', 'noun'], ['carry', 'verb'], ['travel', 'verb/noun'],
  ['use', 'verb/noun'], ['choose', 'verb'], ['important', 'adjective'],
  ['child', 'noun'], ['department', 'noun'], ['manufacturer', 'noun'], ['productive', 'adjective'],
  ['boredom', 'noun'], ['import', 'verb'], ['export', 'verb'], ['recycle', 'verb'], ['emission', 'noun'],
  ['nonprofit', 'noun'], ['admission', 'noun'], ['submission', 'noun'],
  ['run', 'verb', 'queued'], ['battery', 'noun', 'queued'], ['driven', 'adjective', 'new_unit', 'P2', 'tactics-u99']
];
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'writing-skills-test-'));
  const writing = path.join(root, 'Writing'); fs.mkdirSync(writing);
  fs.cpSync(path.join(actualWriting, 'config'), path.join(writing, 'config'), { recursive: true });
  fs.mkdirSync(path.join(writing, 'state'));
  fs.writeFileSync(path.join(writing, 'state/history.jsonl'), '');
  const header = 'unit,prefix_group,word,part_of_speech,meaning_en,meaning_vi_ascii,status,priority,last_seen,source,notes\n';
  const rows = vocabulary.map(([word, pos, status = 'new_unit', priority = 'P2', group = 'test']) => ['1', group, word, pos, 'test sense', 'nghia thu nghiem', status, priority, '2026-01-01', 'isolated fixture', ''].join(','));
  fs.writeFileSync(path.join(root, 'VOCABULARY_STATE.csv'), header + rows.join('\n') + '\n');
  fs.writeFileSync(path.join(root, 'TACTICS_IMPORT_MAP.csv'), 'target_id,canonical_entry,ocr_status\nX,driven,needs_review\nR,run,verified\nB,battery,verified\n');
  let practiceDay = '2026-11-26';
  const engine = createEngine(writing, { localDate: () => practiceDay }), snapshot = engine.freezeSnapshot();
  t.after(() => {
    const target = fs.realpathSync(root), base = fs.realpathSync(os.tmpdir());
    const relative = path.relative(base, target);
    assert(relative && !relative.startsWith('..') && path.basename(target).startsWith('writing-skills-test-'));
    fs.rmSync(target, { recursive: true, force: true });
  });
  const entries = engine.snapshotData().entries;
  const key = word => entries.find(e => e.word === word).key;
  function lesson(n = 1, family = 'shopping', hints = 8) {
    const hintWords = ['portable', 'portability', 'photographer', 'supportive', 'photography', 'photograph', 'support', 'refund'].slice(0, hints);
    return { schema_version: 1, id: 'WR-' + practiceDay + '-' + String(n).padStart(2, '0'), local_date: practiceDay, timezone: 'Asia/Saigon', level: 1, topic_family: family, subtopic: 'Một thiết bị dễ mang theo', genre: 'narrative', scenario_kind: 'hypothetical', vietnamese: 'Tôi chọn một thiết bị dễ mang theo để đi xa. Tính dễ mang theo quan trọng. Một nhiếp ảnh gia hay giúp đỡ đã giúp tôi chọn, hỗ trợ tôi và đề nghị hoàn tiền. Thiết bị nhẹ, dễ mang và dùng để chụp ảnh.', ...snapshot, target_keys: [key('portable'), key('portability')], hints: hintWords.map(w => ({ lemma: w, bank_key: key(w), pos: entries.find(e => e.word === w).part_of_speech.split('/')[0], meaning_vi: 'Nghĩa trong tình huống' })), allowed_entities: [], sources: [], ideas: [
      { id: 'i1', text_vi: 'Chọn thiết bị di động để đi xa', weight: 1, essential: true },
      { id: 'i2', text_vi: 'Tính dễ mang theo quan trọng', weight: 1, essential: false },
      { id: 'i3', text_vi: 'Nhiếp ảnh gia giúp chọn', weight: 1, essential: false },
      { id: 'i4', text_vi: 'Được hỗ trợ và đề nghị hoàn tiền', weight: 1, essential: false },
      { id: 'i5', text_vi: 'Thiết bị nhẹ và dễ mang', weight: 1, essential: false }
    ] };
  }
  function assessment(l, text = reference) {
    const aliases = { chose: 'choose', helped: 'help', offered: 'offer' };
    const observations = [];
    const lexical = engine.screen(l, text).tokens.filter(x => !x.default_excluded).map(tok => {
      const surface = tok.surface.toLowerCase(), lemma = aliases[surface] || surface;
      const entry = entries.find(e => e.word === lemma);
      return { token_ids: [tok.id], lemma, ...(entry ? { bank_key: entry.key } : {}), pos: entry ? entry.part_of_speech.split('/')[0] : (['lightweight', 'easy', 'useful'].includes(lemma) ? 'adjective' : 'verb'), formation: lemma === surface ? 'identity' : 'inflection', correct: true, note: 'Reviewed fixture usage in this sentence' };
    });
    for (const key of l.target_keys) { const use = lexical.find(u => u.bank_key === key); if (use) observations.push({ bank_key: key, outcome: 'correct', token_ids: use.token_ids, note: 'Actual correct target use in fixture' }); }
    return { schema_version: 1, text_sha256: hash(text), reviewed: true, meaning: [
      ['i1', 'I chose a portable device for travel'], ['i2', 'its portability is important'],
      ['i3', 'A supportive photographer helped me choose it.'], ['i4', 'The photographer offered support and a refund.'],
      ['i5', 'The device is lightweight and easy to carry.']
    ].map(([idea_id, evidence]) => ({ idea_id, evidence, score: 1, note: 'Reviewed semantic fixture' })), clarity: { score: 3, rationale: 'Clear ordered test narrative' }, critical_contradictions: [], lexical_units: lexical, observations, uncertain_keys: [], errors: [] };
  }
  return { root, writing, engine, snapshot, entries, key, lesson, assessment, setDay: value => { practiceDay = value; } };
}
const clone = obj => structuredClone(obj);

test('CSV parser preserves quotes, commas, multiline notes and BOM', () => {
  const rows = parseCsv('\ufeffword,notes\r\n"export","a, b"\r\n"support","line1\nline2 ""quoted"""\r\n');
  assert.equal(rows[0].notes, 'a, b'); assert.equal(rows[1].notes, 'line1\nline2 "quoted"');
  assert.throws(() => parseCsv('word\n"bad'), /quote/);
});
test('live bank excludes queued and unverified Tactics-only rows', t => {
  const f = fixture(t), snap = f.engine.snapshotData();
  assert(!snap.entries.some(e => ['run', 'battery', 'driven'].includes(e.word)));
  assert.equal(snap.total_rows, vocabulary.length);
  const l = f.lesson(); l.target_keys[0] = '1|test|battery';
  assert.throws(() => f.engine.validateLesson(l), /Ineligible/);
});
test('preflight passes a reviewed natural-length fixture at the exact 70% vocabulary boundary', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l), r = f.engine.assess(l, reference, a, true);
  assert.equal(r.vocabulary.distinct, 20); assert.equal(r.vocabulary.credited, 14);
  assert.equal(r.vocabulary.fraction, 0.7); assert.equal(r.pass, true);
});
test('meaning 80% is accepted but missing an essential idea or a core contradiction fails', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  a.meaning[4].score = 0; a.meaning[4].evidence = '';
  assert.equal(f.engine.assess(l, reference, a).pass, true);
  a.meaning[4].score = 1; a.meaning[4].evidence = 'The device is lightweight and easy to carry.';
  a.meaning[0].score = 0; a.meaning[0].evidence = '';
  const r = f.engine.assess(l, reference, a);
  assert.equal(r.meaning.fraction, 0.8); assert.equal(r.gates.essential, false);
  a.meaning = f.assessment(l).meaning;
  a.critical_contradictions = [{ idea_id: 'i1', evidence: 'I chose', note: 'Synthetic central contradiction' }];
  assert.equal(f.engine.assess(l, reference, a).pass, false);
});
test('omitted, overlapping and collapsed outside lexical spans cannot inflate vocabulary coverage', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  a.lexical_units.pop(); assert.throws(() => f.engine.assess(l, reference, a), /Missing content/);
  const b = f.assessment(l); b.lexical_units.push(clone(b.lexical_units[0]));
  assert.throws(() => f.engine.assess(l, reference, b), /Overlapping/);
  const c = f.assessment(l), tokens = f.engine.screen(l, reference).tokens;
  const p = tokens.findIndex(x => x.surface === 'easy');
  c.lexical_units = c.lexical_units.filter(u => !u.token_ids.some(id => id >= p && id <= p + 1));
  c.lexical_units.push({ token_ids: [p, p + 1], lemma: tokens.slice(p, p + 2).map(x => x.surface).join(' '), pos: 'phrase', formation: 'identity', correct: true, note: 'Attempted denominator collapse' });
  assert.throws(() => f.engine.assess(l, reference, c), /Multiword/);
});
test('repetition has one unit; mixed correct/wrong use loses credit and cannot be claimed independently correct', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  const r = f.engine.assess(l, reference, a);
  assert.equal(r.vocabulary.units.find(u => u.lemma === 'portability').occurrences, 2);
  const uses = a.lexical_units.filter(u => u.lemma === 'portability'); uses[1].correct = false;
  a.observations.find(o => o.bank_key === f.key('portability')).outcome = 'wrong';
  a.observations.find(o => o.bank_key === f.key('portability')).token_ids = uses[1].token_ids;
  const bad = f.engine.assess(l, reference, a);
  assert.equal(bad.vocabulary.credited, r.vocabulary.credited - 1);
  a.observations = [{ bank_key: f.key('portability'), outcome: 'correct', token_ids: uses[0].token_ids, note: 'Attempted selective positive observation' }];
  assert.throws(() => f.engine.assess(l, reference, a), /conflicts/);
});
test('known derivations and wrong POS cannot be credited as inflections', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  const u = a.lexical_units.find(x => x.lemma === 'supportive');
  u.lemma = 'support'; u.bank_key = f.key('support'); u.formation = 'inflection'; u.pos = 'verb';
  assert.throws(() => f.engine.assess(l, reference, a), /derivative/);
  const b = f.assessment(l); b.lexical_units.find(x => x.lemma === 'portable').pos = 'noun';
  assert.throws(() => f.engine.assess(l, reference, b), /POS/);
  const c = f.assessment(l); c.text_sha256 = 'bad';
  assert.throws(() => f.engine.assess(l, reference, c), /hash/);
});
test('issue/record preserve originals, are idempotent by attempt, and do not mutate root vocabulary', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l), original = fs.readFileSync(path.join(f.root, 'VOCABULARY_STATE.csv'));
  const issued = f.engine.issue(l, reference, a);
  assert.equal(issued.issued, l.id);
  const publicText = fs.readFileSync(path.join(f.writing, issued.learner_file), 'utf8');
  assert(!publicText.includes(reference)); assert(!publicText.includes('i1'));
  const r = f.engine.record(l.id, reference, a, 1);
  assert.equal(r.pass, true); assert.equal(f.engine.record(l.id, reference, a, 1).idempotent, true);
  assert.equal(f.engine.record(l.id, reference, a).idempotent, true);
  assert.equal(f.engine.events().filter(e => e.type === 'graded').length, 1);
  const conflict = clone(a); conflict.clarity.rationale = 'Conflicting assessment';
  assert.throws(() => f.engine.record(l.id, reference, conflict, 1), /Conflicting/);
  assert.equal(fs.readFileSync(path.join(f.writing, r.original_file), 'utf8'), reference);
  assert.deepEqual(fs.readFileSync(path.join(f.root, 'VOCABULARY_STATE.csv')), original);
});
test('a failed daily grade finishes the lesson; no forced rewrite or hinted Recovery clearance', t => {
  const f = fixture(t), l = f.lesson(), referenceAssessment = f.assessment(l);
  f.engine.issue(l, reference, referenceAssessment);
  const firstText = reference.replace(' because its portability is important', '').replace(' A supportive photographer helped me choose it.', '');
  const first = f.assessment(l, firstText); first.meaning[1].score = 0; first.meaning[1].evidence = ''; first.meaning[2].score = 0; first.meaning[2].evidence = '';
  f.engine.record(l.id, firstText, first);
  assert.equal(f.engine.model(l.id).model_seen, true);
  const second = f.assessment(l);
  assert.throws(() => f.engine.record(l.id, reference, second), /already graded/);
  const state = f.engine.derive(f.engine.events());
  assert.equal(state.progress.initial_pass_streak.length, 0); assert.equal(state.progress.revisions, 0);
  assert.equal(state.progress.pending.length, 0);
  assert.equal(state.recovery.entries[f.key('portable')].priority, 'P1');
  assert(state.recovery.entries[f.key('portable')].uses.every(u => u.assisted));
});
test('English hint chunks also mark visible forms as assisted', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  l.hints[2].chunk = 'choose a device';
  f.engine.issue(l, reference, a);
  const issued = f.engine.events().find(e => e.type === 'issued');
  assert(issued.hint_keys.includes(f.key('choose')));
  assert(issued.hint_keys.includes(f.key('device')));
});
test('three distinct initial passes reduce hints, another block increases level; revisions never count', t => {
  const f = fixture(t);
  for (let i = 1; i <= 6; i++) {
    const date = new Date('2026-11-26T00:00:00Z'); date.setUTCDate(date.getUTCDate() + i - 1); f.setDay(date.toISOString().slice(0, 10));
    const current = f.engine.derive(f.engine.events()).progress;
    const l = f.lesson(i, ['shopping', 'culture', 'relationships'][(i - 1) % 3], current.hints);
    const a = f.assessment(l); f.engine.issue(l, reference, a); f.engine.record(l.id, reference, a);
    if (i === 3) { const p = f.engine.derive(f.engine.events()).progress; assert.equal(p.level, 1); assert.equal(p.hints, 6); }
  }
  const p = f.engine.derive(f.engine.events()).progress;
  assert.equal(p.level, 2); assert.equal(p.hints, 6); assert.equal(p.initial_graded, 6);
});
test('independent Writing Recovery needs different lessons and dates, and reduces one step only', t => {
  const f = fixture(t), key = f.key('portable');
  const log = [];
  function event(n, date, outcome, assisted) {
    const id = 'WR-' + date + '-01';
    log.push({ event_id: 'i' + n, type: 'issued', lesson_id: id, hint_keys: [], level: 1, family: 'shopping' });
    log.push({ event_id: 'g' + n, type: 'graded', lesson_id: id, local_date: date, attempt: 1, pass: false, level: 1, family: 'shopping', model_seen: false, correction_keys: [], observations: [{ bank_key: key, outcome, assisted, uncertain: false, source_priority: 'P1', source_status: 'recovery' }] });
  }
  event(1, '2026-11-20', 'wrong', false);
  event(2, '2026-11-21', 'correct', true);
  event(3, '2026-11-22', 'correct', false);
  assert.equal(f.engine.derive(log).recovery.entries[key].priority, 'P1');
  event(4, '2026-11-23', 'correct', false);
  assert.equal(f.engine.derive(log).recovery.entries[key].priority, 'P2');
  assert.equal(f.engine.derive(log).recovery.entries[key].independent_successes.length, 0);
});
test('snapshot grades remain stable, issuance rejects live-source drift, path escape is blocked', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  fs.appendFileSync(path.join(f.root, 'VOCABULARY_STATE.csv'), '1,test,changed,noun,meaning,nghia,new_unit,P2,2026-01-01,test,\n');
  assert.equal(f.engine.assess(l, reference, a).pass, true);
  assert.throws(() => f.engine.issue(l, reference, a), /Live bank changed/);
  const escaped = f.lesson(); escaped.bank_snapshot = '../VOCABULARY_STATE.csv';
  assert.throws(() => f.engine.validateLesson(escaped), /under Writing/);
});
test('topic seed is deterministic and recent family/work cap is respected without state mutation', t => {
  const f = fixture(t);
  const log = ['work', 'work', 'shopping', 'culture', 'relationships', 'economics'].map((family, i) => ({ event_id: String(i), type: 'issued', lesson_id: 'WR-2026-11-20-0' + i, family, subtopic: 'old', hint_keys: [], level: 1 }));
  fs.writeFileSync(path.join(f.writing, 'state/history.jsonl'), log.map(x => JSON.stringify(x)).join('\n') + '\n');
  const before = fs.readFileSync(path.join(f.writing, 'state/history.jsonl'), 'utf8');
  assert.deepEqual(f.engine.topic('fixed'), f.engine.topic('fixed'));
  for (let i = 0; i < 30; i++) {
    const result = f.engine.topic(String(i));
    assert(!['work', 'culture', 'relationships', 'economics'].includes(result.family));
    assert(result.eligible_anchors.length >= 2);
  }
  assert.equal(fs.readFileSync(path.join(f.writing, 'state/history.jsonl'), 'utf8'), before);
});

test('regular and irregular inflections preserve lemmas on a concise learner answer', t => {
  const f = fixture(t), l = f.lesson(), text = 'Children choose portable devices.';
  l.vietnamese = 'Trẻ em chọn thiết bị có thể mang theo.';
  l.ideas = [
    { id: 'a', text_vi: 'Trẻ em', weight: 1, essential: true },
    { id: 'b', text_vi: 'Lựa chọn', weight: 1, essential: false },
    { id: 'c', text_vi: 'Thiết bị dễ mang', weight: 1, essential: false }
  ];
  const a = { reviewed: true, text_sha256: hash(text), meaning: l.ideas.map(i => ({ idea_id: i.id, score: 1, evidence: text, note: 'Actual clause conveys this unit' })), clarity: { score: 3, rationale: 'Concise clear sentence' }, critical_contradictions: [], errors: [], observations: [], uncertain_keys: [],
    lexical_units: [['child', 'noun', 'inflection'], ['choose', 'verb', 'identity'], ['portable', 'adjective', 'identity'], ['device', 'noun', 'inflection']].map(([lemma, pos, formation], id) => ({ token_ids: [id], lemma, bank_key: f.key(lemma), pos, formation, correct: true, note: 'Reviewed actual inflection and meaning' })) };
  const result = f.engine.assess(l, text, a);
  assert.equal(result.pass, true); assert.equal(result.vocabulary.fraction, 1);
  assert.equal(result.word_count, 4); // Learner length is not a hard pass gate.
});
test('failed preflight cannot create a learner session or grade event', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  a.meaning[0].score = 0;
  assert.throws(() => f.engine.issue(l, reference, a), /Preflight failed/);
  assert.equal(f.engine.events().length, 0);
  assert(!fs.existsSync(path.join(f.writing, 'sessions', l.id)));
  const template = clone(l); template.template_only = true;
  assert.throws(() => f.engine.validateLesson(template), /template/);
});
test('record rejects missing target evidence before writing an attempt', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  f.engine.issue(l, reference, a); a.observations = [];
  assert.throws(() => f.engine.record(l.id, reference, a), /Missing observed target/);
  assert.equal(f.engine.events().filter(e => e.type === 'graded').length, 0);
});
test('re-signed but counterfeit snapshot cannot pass issuance against the live bank', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  const p = path.join(f.writing, l.bank_snapshot), snap = JSON.parse(fs.readFileSync(p, 'utf8'));
  delete snap.id; snap.entries[0].meaning_en = 'Altered hidden bank sense';
  snap.id = hash(JSON.stringify(snap)); fs.writeFileSync(p, JSON.stringify(snap));
  assert.throws(() => f.engine.issue(l, reference, a), /snapshot differs/);
});
test('uncertain correct use is kept on watch and cannot advance the level streak', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  f.engine.issue(l, reference, a);
  const use = a.lexical_units.find(u => u.lemma === 'device');
  a.observations.push({ bank_key: f.key('device'), outcome: 'correct', token_ids: use.token_ids, note: 'Learner marked uncertainty' });
  a.uncertain_keys = [f.key('device')];
  assert.equal(f.engine.record(l.id, reference, a).pass, true);
  const state = f.engine.derive(f.engine.events());
  assert.equal(state.progress.initial_pass_streak.length, 0);
  assert.equal(state.recovery.entries[f.key('device')].status, 'watch');
  assert.equal(state.recovery.entries[f.key('device')].priority, 'P2');
});

test('reviewed function-word typo stays a spelling error without inflating the content denominator', t => {
  const f = fixture(t), l = f.lesson();
  const answer = reference.replace('The device is', 'Eatch device is'), a = f.assessment(l, answer);
  a.meaning[4].evidence = 'Eatch device is lightweight and easy to carry.';
  const token = f.engine.screen(l, answer).tokens.find(x => x.surface === 'Eatch');
  a.lexical_units = a.lexical_units.filter(u => !u.token_ids.includes(token.id));
  assert.throws(() => f.engine.assess(l, answer, a), /Missing content/);
  a.function_corrections = [{ token_id: token.id, correction: 'Each', note: 'Misspelled determiner, not content vocabulary' }];
  assert.throws(() => f.engine.assess(l, answer, a), /remain recorded/);
  a.errors = [{ quote: 'Eatch', correction: 'Each', explanation_vi: 'Sửa chính tả từ chỉ định lượng.', bank_keys: [] }];
  const result = f.engine.assess(l, answer, a);
  assert.equal(result.vocabulary.distinct, 20);
  assert.equal(result.vocabulary.fraction, 0.7);
  assert.equal(result.excluded_function_spelling.length, 1);
  assert.equal(result.text_sha256, hash(answer));
});
test('function-typo mechanism cannot hide registered content or a distant unrelated word', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l), tokens = f.engine.screen(l, reference).tokens;
  a.function_corrections = [{ token_id: tokens.find(x => x.surface === 'portable').id, correction: 'for', note: 'Invalid attempted exclusion' }];
  assert.throws(() => f.engine.assess(l, reference, a), /Known content/);
  a.function_corrections = [{ token_id: tokens.find(x => x.surface === 'useful').id, correction: 'us', note: 'Invalid attempted exclusion' }];
  assert.throws(() => f.engine.assess(l, reference, a), /nearby spelling/);
});

test('one daily practice blocks a second issue, even after a passing grade', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  f.engine.issue(l, reference, a);
  const other = f.lesson(2, 'culture');
  assert.throws(() => f.engine.issue(other, reference, f.assessment(other)), /One Writing practice/);
  f.engine.record(l.id, reference, a);
  assert.equal(f.engine.derive(f.engine.events()).progress.pending.length, 0);
  assert.throws(() => f.engine.issue(other, reference, f.assessment(other)), /One Writing practice/);
  assert.equal(f.engine.topic('today').daily_available, false);
});
test('grading an older lesson consumes today; tomorrow permits a fresh daily topic', t => {
  const f = fixture(t), old = f.lesson();
  f.engine.issue(old, reference, f.assessment(old));
  f.setDay('2026-11-27');
  f.engine.record(old.id, reference, f.assessment(old));
  assert.equal(f.engine.dailyStatus().graded_today, 1);
  assert.equal(f.engine.dailyStatus().issued_today, 0);
  assert.equal(f.engine.dailyStatus().next_local_date, '2026-11-28');
  const sameDay = f.lesson(2, 'culture');
  assert.throws(() => f.engine.issue(sameDay, reference, f.assessment(sameDay)), /One Writing practice/);
  f.setDay('2026-11-28');
  const tomorrow = f.lesson(2, 'culture');
  assert.equal(f.engine.issue(tomorrow, reference, f.assessment(tomorrow)).issued, tomorrow.id);
});
test('a fresh new-day request archives an unsubmitted old prompt without a fake fail', t => {
  const f = fixture(t), old = f.lesson();
  f.engine.issue(old, reference, f.assessment(old));
  f.setDay('2026-11-27');
  const fresh = f.lesson(2, 'culture');
  f.engine.issue(fresh, reference, f.assessment(fresh));
  const state = f.engine.derive(f.engine.events()).progress;
  assert.equal(state.initial_graded, 0);
  assert.equal(state.consecutive_initial_failures, 0);
  assert.deepEqual(state.pending, [fresh.id]);
  assert.equal(f.engine.events().filter(e => e.type === 'graded').length, 0);
  assert.equal(f.engine.events().filter(e => e.type === 'closed').length, 1);
});
test('a changed resubmission remains blocked on another day; checking the original stays idempotent', t => {
  const f = fixture(t), l = f.lesson(), a = f.assessment(l);
  f.engine.issue(l, reference, a); f.engine.record(l.id, reference, a);
  f.setDay('2026-11-27');
  assert.equal(f.engine.record(l.id, reference, a).idempotent, true);
  const changed = reference + '\n', next = f.assessment(l, changed);
  assert.throws(() => f.engine.record(l.id, changed, next), /already graded/);
  assert.equal(f.engine.events().filter(e => e.type === 'graded').length, 1);
});

