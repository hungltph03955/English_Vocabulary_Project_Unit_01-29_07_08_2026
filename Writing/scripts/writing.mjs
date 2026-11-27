import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const assert = (value, message) => { if (!value) throw new Error(message); };
export const hash = value => crypto.createHash('sha256').update(value).digest('hex');
export const norm = value => String(value).normalize('NFKC').replace(/[’‘]/g, "'").replace(/[‐‑–]/g, '-').toLowerCase().replace(/\s+/g, ' ').trim();
const json = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const pretty = obj => JSON.stringify(obj, null, 2) + '\n';
function nearSpelling(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) {
    const differences = [...a].map((c, i) => c !== b[i] ? i : -1).filter(i => i >= 0);
    return differences.length === 1 || (differences.length === 2 && differences[1] === differences[0] + 1 && a[differences[0]] === b[differences[1]] && a[differences[1]] === b[differences[0]]);
  }
  const shorter = a.length < b.length ? a : b, longer = a.length < b.length ? b : a;
  for (let i = 0; i < longer.length; i++) if (longer.slice(0, i) + longer.slice(i + 1) === shorter) return true;
  return false;
}
const localDate = zone => {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const get = k => parts.find(p => p.type === k).value;
  return get('year') + '-' + get('month') + '-' + get('day');
};
export function parseCsv(text) {
  const lines = []; let row = [], value = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') { if (quoted && text[i + 1] === '"') { value += '"'; i++; } else quoted = !quoted; }
    else if (c === ',' && !quoted) { row.push(value); value = ''; }
    else if ((c === '\r' || c === '\n') && !quoted) {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(value); if (row.some(x => x.length)) lines.push(row); row = []; value = '';
    } else value += c;
  }
  assert(!quoted, 'Unclosed CSV quote');
  if (value.length || row.length) { row.push(value); lines.push(row); }
  assert(lines.length, 'Empty CSV');
  const headers = lines.shift().map(x => x.replace(/^\uFEFF/, ''));
  return lines.map(r => { assert(r.length === headers.length, 'CSV field count mismatch'); return Object.fromEntries(headers.map((h, i) => [h, r[i]])); });
}
export function tokenize(text) {
  return [...text.matchAll(/\p{L}+(?:['’‐‑–-]\p{L}+)*|\d+(?:[.,]\d+)*/gu)].map((m, id) => ({ id, start: m.index, end: m.index + m[0].length, surface: m[0] }));
}
function posMatches(pos, entry) {
  const p = norm(pos), bank = norm(entry.part_of_speech);
  if (p === 'phrase') return /phrase|expression|response/.test(bank);
  return ['noun', 'verb', 'adjective', 'adverb', 'preposition', 'conjunction', 'pronoun'].includes(p) && new RegExp('\\b' + p + '\\b').test(bank);
}
function forms(lemma, pos, irregular) {
  const parts = norm(lemma).split(' '), base = parts.pop();
  const values = new Set(irregular[base] || []);
  const add = suffix => values.add(base + suffix);
  const consonantY = /[^aeiou]y$/.test(base);
  if (pos === 'noun' || pos === 'verb') {
    add('s'); if (/(s|x|z|ch|sh|o)$/.test(base)) add('es');
    if (consonantY) values.add(base.slice(0, -1) + 'ies');
    if (pos === 'noun' && /fe?$/.test(base)) values.add(base.replace(/fe?$/, 'ves'));
  }
  if (pos === 'verb') {
    add('ed'); add('ing');
    if (/e$/.test(base)) { add('d'); values.add(base.slice(0, -1) + 'ing'); }
    if (consonantY) values.add(base.slice(0, -1) + 'ied');
    if (/ie$/.test(base)) values.add(base.slice(0, -2) + 'ying');
    if (/[^aeiou][aeiou][^aeiouwxy]$/.test(base)) { values.add(base + base.at(-1) + 'ed'); values.add(base + base.at(-1) + 'ing'); }
  }
  if (pos === 'adjective' || pos === 'adverb') {
    add('er'); add('est');
    if (/e$/.test(base)) { add('r'); add('st'); }
    if (consonantY) { values.add(base.slice(0, -1) + 'ier'); values.add(base.slice(0, -1) + 'iest'); }
    if (/[^aeiou][aeiou][^aeiouwxy]$/.test(base)) { values.add(base + base.at(-1) + 'er'); values.add(base + base.at(-1) + 'est'); }
  }
  return new Set([...values].map(v => [...parts, v].join(' ')));
}
export function createEngine(writingRoot = path.resolve(here, '..'), options = {}) {
  writingRoot = path.resolve(writingRoot);
  const projectRoot = path.dirname(writingRoot);
  const settings = json(path.join(writingRoot, 'config/settings.json'));
  const today = () => options.localDate ? options.localDate() : localDate(settings.timezone);
  const policy = { max_new_lessons_per_day: 1, max_grades_per_day: 1, max_graded_attempts_per_lesson: 1, close_after_grading: true, ...settings.practice_policy };
  const explicitOverride = value => value?.requested_by_user === true && typeof value.reason === 'string' && value.reason.trim();
  const functionWords = new Set(json(path.join(writingRoot, 'config/function-words.json')).map(norm));
  const irregular = json(path.join(writingRoot, 'config/irregular-inflections.json'));
  function guard(input) {
    const p = path.isAbsolute(input) ? path.resolve(input) : path.resolve(projectRoot, input);
    const rel = path.relative(writingRoot, p);
    assert(rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel), 'Write/read artifact must stay under Writing: ' + p);
    let parent = p;
    while (!fs.existsSync(parent)) parent = path.dirname(parent);
    const realRoot = fs.realpathSync(writingRoot), realParent = fs.realpathSync(parent);
    const realRel = path.relative(realRoot, realParent);
    assert(realRel !== '..' && !realRel.startsWith('..' + path.sep) && !path.isAbsolute(realRel), 'Artifact traverses a symlink outside Writing');
    return p;
  }
  const wp = (...parts) => guard(path.join(writingRoot, ...parts));
  const relative = p => path.relative(writingRoot, p).split(path.sep).join('/');
  function saveNew(p, content) { p = guard(p); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, content, { encoding: 'utf8', flag: 'wx' }); }
  function replace(p, obj) {
    p = guard(p); fs.mkdirSync(path.dirname(p), { recursive: true });
    const temp = p + '.' + crypto.randomUUID() + '.tmp';
    fs.writeFileSync(temp, pretty(obj), { encoding: 'utf8', flag: 'wx' });
    fs.renameSync(temp, p);
  }
  function snapshotData() {
    const bankPath = path.resolve(writingRoot, settings.bank_file);
    assert(path.dirname(bankPath) === projectRoot, 'Bank source must remain in the project root');
    const bankBytes = fs.readFileSync(bankPath), mapBytes = fs.readFileSync(path.join(projectRoot, 'TACTICS_IMPORT_MAP.csv'));
    const bank = parseCsv(bankBytes.toString('utf8')), map = parseCsv(mapBytes.toString('utf8'));
    const entries = [], seen = new Set();
    for (const r of bank) {
      const key = [r.unit, r.prefix_group, r.word].join('|');
      assert(!seen.has(key), 'Duplicate canonical bank key: ' + key); seen.add(key);
      if (!['new_unit', 'recovery', 'cooldown'].includes(r.status)) continue;
      if (r.prefix_group.startsWith('tactics-') && !map.some(m => norm(m.canonical_entry) === norm(r.word) && m.ocr_status === 'verified')) continue;
      entries.push({ key, unit: r.unit, word: r.word, part_of_speech: r.part_of_speech, meaning_en: r.meaning_en, meaning_vi: r.meaning_vi_ascii, status: r.status, priority: r.priority, last_seen: r.last_seen });
    }
    const data = { schema_version: 1, bank_sha256: hash(bankBytes), map_sha256: hash(mapBytes), total_rows: bank.length, entries, registered_lemmas: [...new Set(bank.map(r => norm(r.word)))] };
    return { ...data, id: hash(JSON.stringify(data)) };
  }
  function freezeSnapshot() {
    const snap = snapshotData(), p = wp('state', 'banks', snap.id + '.json');
    if (fs.existsSync(p)) assert(JSON.stringify(json(p)) === JSON.stringify(snap), 'Conflicting immutable bank snapshot');
    else saveNew(p, pretty(snap));
    return { bank_snapshot: relative(p), bank_sha256: snap.bank_sha256, map_sha256: snap.map_sha256, eligible_count: snap.entries.length, total_rows: snap.total_rows };
  }
  function loadSnapshot(lesson) {
    const p = guard(path.resolve(writingRoot, lesson.bank_snapshot));
    const snap = json(p), copy = { ...snap }; delete copy.id;
    assert(hash(JSON.stringify(copy)) === snap.id, 'Tampered bank snapshot');
    assert(snap.bank_sha256 === lesson.bank_sha256, 'Lesson bank hash mismatch');
    return snap;
  }
  function validateLesson(lesson) {
    assert(!lesson.template_only, 'Fill template fields and remove template_only before use');
    assert(/^WR-\d{4}-\d{2}-\d{2}-\d{2}$/.test(lesson.id), 'Invalid Writing ID');
    assert(lesson.id.slice(3, 13) === lesson.local_date && /^\d{4}-\d{2}-\d{2}$/.test(lesson.local_date), 'ID/local date mismatch');
    const day = new Date(lesson.local_date + 'T00:00:00Z');
    assert(!Number.isNaN(day.valueOf()) && day.toISOString().slice(0, 10) === lesson.local_date, 'Invalid calendar date');
    assert(lesson.timezone === settings.timezone, 'Timezone mismatch');
    const level = settings.levels.find(l => l.id === lesson.level); assert(level, 'Unknown writing level');
    assert(typeof lesson.vietnamese === 'string' && lesson.vietnamese.trim(), 'Missing Vietnamese source');
    const families = json(wp('config', 'topics.json')).families;
    assert(families.some(f => f.id === lesson.topic_family), 'Unknown topic family');
    assert(typeof lesson.subtopic === 'string' && lesson.subtopic.trim(), 'Missing subtopic');
    assert(json(wp('config', 'topics.json')).genres.includes(lesson.genre), 'Unknown genre');
    assert(['hypothetical', 'general', 'current_affairs'].includes(lesson.scenario_kind), 'Scenario kind required');
    if (lesson.scenario_kind === 'current_affairs') assert(lesson.sources?.length && lesson.sources.every(s => /^https?:\/\//.test(s.url) && s.as_of && s.claim), 'Current affairs needs verified claim sources and as-of dates');
    assert(Array.isArray(lesson.allowed_entities) && lesson.allowed_entities.every(x => typeof x === 'string' && x.trim()), 'allowed_entities must be a string list');
    assert(Array.isArray(lesson.ideas) && lesson.ideas.length >= 3, 'At least three frozen idea units required');
    const ids = new Set();
    for (const idea of lesson.ideas) { assert(idea.id && !ids.has(idea.id), 'Duplicate/missing idea ID'); ids.add(idea.id); assert(idea.text_vi?.trim() && Number.isFinite(idea.weight) && idea.weight > 0 && typeof idea.essential === 'boolean', 'Invalid idea unit'); }
    const snap = loadSnapshot(lesson), byKey = new Map(snap.entries.map(e => [e.key, e]));
    assert(Array.isArray(lesson.target_keys) && lesson.target_keys.length >= 1 && new Set(lesson.target_keys).size === lesson.target_keys.length, 'Unique target keys required');
    for (const key of lesson.target_keys) assert(byKey.has(key), 'Ineligible/queued target: ' + key);
    if (lesson.level === 1) assert(lesson.target_keys.length >= 2 && lesson.target_keys.length <= 3, 'Level 1 uses 2–3 targets');
    assert(Array.isArray(lesson.hints) && lesson.hints.length >= level.min_hints && lesson.hints.length <= level.max_hints, 'Hint count outside selected level');
    const hintKeys = new Set();
    for (const hint of lesson.hints) {
      const entry = byKey.get(hint.bank_key);
      assert(entry && norm(entry.word) === norm(hint.lemma) && posMatches(hint.pos, entry) && hint.meaning_vi?.trim(), 'Ineligible or mismatched hint');
      assert(!hintKeys.has(hint.bank_key), 'Duplicate hint'); hintKeys.add(hint.bank_key);
    }
    // Targets may be unhinted at later levels, permitting independent production.
    if (lesson.level === 1) for (const key of lesson.target_keys) assert(hintKeys.has(key), 'Initial-level targets must be hinted');
    return { snap, byKey, level };
  }
  function screen(lesson, text) {
    validateLesson(lesson);
    const tokens = tokenize(text), excluded = new Set();
    for (const t of tokens) if (/^\d/.test(t.surface) || functionWords.has(norm(t.surface))) excluded.add(t.id);
    const entities = lesson.allowed_entities.map(x => tokenize(x).map(t => norm(t.surface))).sort((a, b) => b.length - a.length);
    for (let i = 0; i < tokens.length; i++) for (const entity of entities) {
      if (entity.length && entity.every((word, j) => tokens[i + j] && norm(tokens[i + j].surface) === word)) for (let j = 0; j < entity.length; j++) excluded.add(tokens[i + j].id);
    }
    return { text_sha256: hash(text), tokens: tokens.map(t => ({ ...t, default_excluded: excluded.has(t.id) })), required_ids: tokens.filter(t => !excluded.has(t.id)).map(t => t.id) };
  }
  function assess(lesson, text, assessment, preflight = false) {
    const { snap, byKey, level } = validateLesson(lesson);
    assert(typeof text === 'string' && text.trim(), 'Empty submission');
    assert(!assessment.template_only && assessment.reviewed === true, 'Teacher review required');
    assert(assessment.text_sha256 === hash(text), 'Assessment/text hash mismatch');
    const plan = screen(lesson, text), tokens = plan.tokens, covered = new Set(), groups = new Map();
    const registered = new Set(snap.registered_lemmas);
    const functionCorrections = assessment.function_corrections || [], correctedFunctions = new Set();
    assert(Array.isArray(functionCorrections), 'Function corrections must be a reviewed list');
    for (const correction of functionCorrections) {
      const token = tokens[correction.token_id], canonical = norm(correction.correction);
      assert(token && Number.isInteger(correction.token_id) && !token.default_excluded && !correctedFunctions.has(token.id), 'Invalid function correction token');
      assert(!registered.has(norm(token.surface)), 'Known content lemma cannot be excluded as a function typo');
      assert(functionWords.has(canonical) && nearSpelling(norm(token.surface), canonical) && correction.note?.trim(), 'Function correction must be a documented nearby spelling of a closed-class word');
      assert(assessment.errors?.some(e => e.quote === token.surface && norm(e.correction) === canonical), 'Function typo must remain recorded as an error');
      correctedFunctions.add(token.id);
    }
    assert(Array.isArray(assessment.lexical_units) && assessment.lexical_units.length, 'Lexical ledger required');
    for (const unit of assessment.lexical_units) {
      assert(Array.isArray(unit.token_ids) && unit.token_ids.length && unit.token_ids.every(Number.isInteger), 'Invalid lexical token IDs');
      const ids = unit.token_ids;
      for (let i = 0; i < ids.length; i++) { assert(tokens[ids[i]] && !correctedFunctions.has(ids[i]) && !covered.has(ids[i]) && (i === 0 || ids[i] === ids[i - 1] + 1), 'Overlapping/noncontiguous/missing token span'); covered.add(ids[i]); }
      const surface = ids.map(id => tokens[id].surface).join(' '), lemma = norm(unit.lemma);
      assert(lemma && typeof unit.correct === 'boolean' && unit.note?.trim(), 'Each use needs lemma, validity and teacher note');
      assert(['identity', 'inflection'].includes(unit.formation), 'Unknown lexical formation');
      const normalizedSurface = norm(surface);
      if (unit.formation === 'identity') assert(normalizedSurface === lemma, 'Identity lemma differs from surface');
      else {
        assert(!registered.has(normalizedSurface) || normalizedSurface === lemma, 'Known bank derivative must retain its own lemma');
        assert(forms(lemma, unit.pos, irregular).has(normalizedSurface), 'Unsupported inflection; do not merge derivations');
      }
      const entry = unit.bank_key ? byKey.get(unit.bank_key) : undefined;
      assert(ids.length === 1 || (entry && norm(entry.word).includes(' ')), 'Multiword ledger spans require a real eligible bank phrase; do not collapse outside words');
      if (unit.bank_key) assert(entry && norm(entry.word) === lemma, 'Unknown/ineligible bank key in ledger');
      if (entry && unit.correct) assert(posMatches(unit.pos, entry), 'Correct-use claim conflicts with bank POS');
      const valid = !!entry && unit.correct && posMatches(unit.pos, entry);
      const group = groups.get(lemma) || { lemma, occurrences: 0, credited: true, keys: [] };
      group.occurrences++; group.credited = group.credited && valid; if (entry) group.keys.push(entry.key);
      groups.set(lemma, group);
    }
    for (const id of plan.required_ids) if (!correctedFunctions.has(id)) assert(covered.has(id), 'Missing content token in ledger: ' + tokens[id].surface + ' #' + id);
    assert(groups.size, 'No assessable content vocabulary');
    const meaning = assessment.meaning;
    assert(Array.isArray(meaning) && meaning.length === lesson.ideas.length, 'Every frozen idea needs one score');
    const byIdea = new Map();
    for (const m of meaning) {
      assert(!byIdea.has(m.idea_id) && lesson.ideas.some(i => i.id === m.idea_id), 'Unknown/duplicate graded idea');
      assert([0, 0.5, 1].includes(m.score) && m.note?.trim(), 'Invalid idea score/note');
      if (m.score > 0) assert(typeof m.evidence === 'string' && m.evidence.trim() && text.includes(m.evidence), 'Meaning credit requires exact original evidence');
      byIdea.set(m.idea_id, m);
    }
    const total = lesson.ideas.reduce((s, i) => s + i.weight, 0);
    const earned = lesson.ideas.reduce((s, i) => s + i.weight * byIdea.get(i.id).score, 0);
    const missingEssential = lesson.ideas.filter(i => i.essential && byIdea.get(i.id).score !== 1).map(i => i.id);
    assert(Number.isInteger(assessment.clarity?.score) && assessment.clarity.score >= 0 && assessment.clarity.score <= 4 && assessment.clarity.rationale?.trim(), 'Clarity needs a reviewed 0–4 score and rationale');
    assert(Array.isArray(assessment.critical_contradictions), 'Contradiction list required');
    for (const c of assessment.critical_contradictions) assert(byIdea.has(c.idea_id) && c.evidence && text.includes(c.evidence) && c.note?.trim(), 'Contradiction needs original evidence');
    assert(Array.isArray(assessment.errors) && Array.isArray(assessment.observations) && Array.isArray(assessment.uncertain_keys), 'Errors, observations and uncertainty lists required');
    for (const e of assessment.errors) { assert(e.quote && text.includes(e.quote) && e.correction && e.explanation_vi && Array.isArray(e.bank_keys), 'Error needs original quote, correction and explanation'); for (const key of e.bank_keys) assert(byKey.has(key), 'Error key not eligible'); }
    for (const key of assessment.uncertain_keys) assert(byKey.has(key), 'Unknown uncertain key');
    const obsKeys = new Set();
    for (const obs of assessment.observations) {
      assert(byKey.has(obs.bank_key) && !obsKeys.has(obs.bank_key), 'Observation key ineligible or duplicated'); obsKeys.add(obs.bank_key);
      assert(['correct', 'wrong'].includes(obs.outcome) && obs.note?.trim() && Array.isArray(obs.token_ids) && obs.token_ids.length, 'Observation must describe actual usage');
      const allUses = assessment.lexical_units.filter(u => u.bank_key === obs.bank_key);
      const uses = allUses.filter(u => obs.token_ids.every(id => u.token_ids.includes(id)));
      assert(uses.length && (obs.outcome === 'correct' ? allUses.every(u => u.correct) : uses.some(u => !u.correct)), 'Observation conflicts with original lexical uses');
      for (const key of obs.contrast_keys || []) assert(byKey.has(key) && obs.outcome === 'wrong', 'Invalid paired error key');
    }
    const credited = [...groups.values()].filter(g => g.credited).length;
    const gates = { meaning: earned / total >= settings.thresholds.meaning, vocabulary: credited / groups.size >= settings.thresholds.vocabulary, clarity: assessment.clarity.score >= settings.thresholds.clarity, essential: !missingEssential.length, contradictions: !assessment.critical_contradictions.length };
    if (preflight) {
      gates.reference_length = tokens.length >= level.min_words && tokens.length <= level.max_words;
      for (const key of lesson.target_keys) assert(assessment.lexical_units.some(u => u.bank_key === key && u.correct), 'Reference does not demonstrate target: ' + key);
    }
    return { schema_version: 1, lesson_id: lesson.id, text_sha256: hash(text), pass: Object.values(gates).every(Boolean), gates, meaning: { earned, total, fraction: earned / total }, vocabulary: { credited, distinct: groups.size, fraction: credited / groups.size, units: [...groups.values()] }, clarity: assessment.clarity, missing_essential: missingEssential, word_count: tokens.length, excluded_function_spelling: functionCorrections, teacher_reviewed: true };
  }
  const historyPath = wp('state', 'history.jsonl');
  function events() {
    if (!fs.existsSync(historyPath)) return [];
    return fs.readFileSync(historyPath, 'utf8').split(/\r?\n/).filter(Boolean).map((line, i) => { try { return JSON.parse(line); } catch { throw new Error('Invalid journal line ' + (i + 1) + '; inspect before continuing'); } });
  }
  function derive(log) {
    const p = { schema_version: 1, level: 1, hints: settings.levels[0].default_hints, initial_pass_streak: [], consecutive_initial_failures: 0, issued: 0, initial_graded: 0, revisions: 0, pending: [], last_event_id: null };
    const recovery = { schema_version: 1, entries: {} }, sessions = new Map(), seen = new Set();
    for (const e of log) {
      assert(e.event_id && !seen.has(e.event_id), 'Duplicate journal event'); seen.add(e.event_id); p.last_event_id = e.event_id;
      if (e.type === 'issued') { assert(!sessions.has(e.lesson_id), 'Duplicate issued ID'); sessions.set(e.lesson_id, { ...e, model_seen: false, feedback_hints: [] }); p.issued++; p.pending.push(e.lesson_id); }
      else {
        const session = sessions.get(e.lesson_id); assert(session, 'Event for unissued lesson');
        if (e.type === 'model_shown') session.model_seen = true;
        else if (e.type === 'closed') p.pending = p.pending.filter(id => id !== e.lesson_id);
        else if (e.type === 'graded') {
          if (e.attempt === 1) {
            p.initial_graded++;
            if (e.pass && !e.model_seen && !e.uncertain_keys?.length && e.level === p.level) {
              p.consecutive_initial_failures = 0;
              if (!p.initial_pass_streak.some(s => s.family === e.family || s.date === e.local_date)) p.initial_pass_streak.push({ lesson_id: e.lesson_id, family: e.family, date: e.local_date });
            } else { p.initial_pass_streak = []; if (!e.pass) p.consecutive_initial_failures++; }
          } else p.revisions++;
          if (e.pass || policy.close_after_grading) p.pending = p.pending.filter(id => id !== e.lesson_id);
          for (const obs of e.observations) {
            const keys = obs.outcome === 'wrong' ? [obs.bank_key, ...(obs.contrast_keys || [])] : [obs.bank_key];
            for (const key of keys) {
              const entry = recovery.entries[key] || { bank_key: key, status: obs.source_status === 'recovery' ? 'recovery' : 'observed', priority: obs.source_status === 'recovery' ? obs.source_priority : null, wrong_lessons: [], independent_successes: [], uses: [] };
              entry.uses.push({ lesson_id: e.lesson_id, date: e.local_date, attempt: e.attempt, outcome: obs.outcome, assisted: obs.assisted, uncertain: obs.uncertain });
              if (obs.outcome === 'wrong') {
                if (!entry.wrong_lessons.includes(e.lesson_id)) entry.wrong_lessons.push(e.lesson_id);
                entry.status = 'recovery'; entry.priority = entry.priority === 'P1' || entry.wrong_lessons.length >= 2 ? 'P1' : 'P2'; entry.independent_successes = [];
              } else if (obs.uncertain) {
                if (entry.status !== 'recovery') { entry.status = 'watch'; entry.priority = 'P2'; }
                entry.independent_successes = [];
              } else if (!obs.assisted && e.attempt === 1) {
                if (!entry.independent_successes.some(s => s.lesson_id === e.lesson_id || s.date === e.local_date)) entry.independent_successes.push({ lesson_id: e.lesson_id, date: e.local_date });
                if (['recovery', 'watch'].includes(entry.status) && entry.independent_successes.length >= 2) { if (entry.priority === 'P1') entry.priority = 'P2'; else { entry.priority = 'P3'; entry.status = 'cooldown'; } entry.independent_successes = []; }
              }
              recovery.entries[key] = entry;
            }
          }
          session.feedback_hints = [...new Set([...session.feedback_hints, ...e.correction_keys])];
          // Recurring unresolved Writing P1 prevents a promotion block.
          if (e.attempt === 1 && e.observations.some(o => o.outcome === 'wrong' && recovery.entries[o.bank_key]?.priority === 'P1')) p.initial_pass_streak = [];
          const level = settings.levels.find(l => l.id === p.level);
          if (p.consecutive_initial_failures >= settings.progression.failures_for_more_hints) { p.hints = Math.min(level.max_hints, p.hints + settings.progression.hint_step); p.consecutive_initial_failures = 0; p.initial_pass_streak = []; }
          if (p.initial_pass_streak.length >= settings.progression.passes) {
            if (p.hints > level.min_hints) p.hints = Math.max(level.min_hints, p.hints - settings.progression.hint_step);
            else { const next = settings.levels.find(l => l.id === p.level + 1); if (next) { p.level = next.id; p.hints = next.default_hints; } }
            p.initial_pass_streak = [];
          }
        } else throw new Error('Unknown journal event type');
      }
    }
    return { progress: p, recovery, sessions };
  }
  function sync(log = events()) { const views = derive(log); replace(wp('state', 'progress.json'), views.progress); replace(wp('state', 'recovery.json'), views.recovery); return views; }
  function locked(fn) {
    fs.mkdirSync(wp('state'), { recursive: true }); const lock = wp('state', '.lock');
    let fd;
    try { fd = fs.openSync(lock, 'wx'); } catch { throw new Error('Writing lock exists; inspect interrupted work before retrying'); }
    try { return fn(); } finally { fs.closeSync(fd); fs.unlinkSync(lock); }
  }
  function append(event) {
    const log = events(); derive([...log, event]); // Validate before commit.
    const fd = fs.openSync(historyPath, 'a');
    try { fs.writeSync(fd, JSON.stringify(event) + '\n'); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    sync([...log, event]);
  }
  const eventBase = (type, id) => ({ event_id: crypto.randomUUID(), type, lesson_id: id, at: new Date().toISOString() });
  function dailyStatus(log = events()) {
    const day = today();
    const issued = log.filter(e => e.type === 'issued' && (e.practice_date || e.local_date) === day);
    const graded = log.filter(e => e.type === 'graded' && e.local_date === day);
    const next = new Date(day + 'T00:00:00Z'); next.setUTCDate(next.getUTCDate() + 1);
    return { local_date: day, available: issued.length < policy.max_new_lessons_per_day && graded.length < policy.max_grades_per_day, issued_today: issued.length, graded_today: graded.length, next_local_date: next.toISOString().slice(0, 10) };
  }
  function visibleHintKeys(lesson) {
    const text = lesson.hints.map(h => h.lemma + ' ' + (h.chunk || '')).join(' ');
    const words = tokenize(text).map(t => norm(t.surface));
    return loadSnapshot(lesson).entries.filter(e => {
      const candidates = [norm(e.word)];
      for (const pos of ['noun', 'verb', 'adjective', 'adverb']) if (posMatches(pos, e)) candidates.push(...forms(e.word, pos, irregular));
      return candidates.some(c => { const phrase = c.split(' '); return words.some((_, i) => phrase.every((w, j) => words[i + j] === w)); });
    }).map(e => e.key);
  }
  function learnerMarkdown(lesson) {
    const level = settings.levels.find(l => l.id === lesson.level);
    return '**Writing ' + lesson.id + ' — ' + lesson.subtopic + '**\n\nViết đoạn tiếng Anh khoảng ' + level.min_words + '–' + level.max_words + ' từ.\n\n' + lesson.vietnamese + '\n\nGợi ý:\n' + lesson.hints.map(h => '- ' + h.lemma + ' (' + h.pos + '): ' + h.meaning_vi + (h.chunk ? ' · ' + h.chunk : '')).join('\n') + '\n\nMục tiêu: đủ ít nhất 80% ý, dùng đúng ít nhất 70% mục từ nội dung trong thư viện, rõ ràng ít nhất 3/4 và giữ đúng ý cốt lõi. Anh có thể diễn đạt theo cách riêng.\n';
  }
  function issue(lesson, text, assessment) {
    const result = assess(lesson, text, assessment, true);
    assert(result.pass, 'Preflight failed: ' + Object.entries(result.gates).filter(([, v]) => !v).map(([k]) => k).join(', '));
    const live = snapshotData(); assert(live.id === loadSnapshot(lesson).id, 'Live bank changed or snapshot differs; rebuild and review draft before issue');
    return locked(() => {
      const views = sync(), dir = wp('sessions', lesson.id);
      assert(!fs.existsSync(dir), 'Session already exists; never overwrite or silently adopt an orphan');
      const day = today(), override = explicitOverride(lesson.user_override);
      assert(lesson.local_date === day || override, 'New daily lesson must use the current local date');
      assert(dailyStatus().available || override, 'One Writing practice per local day; continue with a new topic tomorrow');
      assert(lesson.level === views.progress.level || override, 'Level differs from progress without learner override');
      assert(lesson.hints.length === views.progress.hints || override, 'Hint count differs from progress without learner override');
      for (const id of views.progress.pending) {
        const old = views.sessions.get(id);
        if ((old.practice_date || old.local_date) < day) append({ ...eventBase('closed', id), reason: 'Superseded by the learner request for a fresh daily topic; no submission/score invented' });
      }
      views.progress = derive(events()).progress;
      assert(!views.progress.pending.length || lesson.user_override?.requested_by_user === true, 'A Writing task is pending; resume it or honor an explicit new-task request');
      assert(lesson.level === views.progress.level || lesson.user_override?.requested_by_user === true, 'Level differs from progress without learner override');
      assert(lesson.hints.length === views.progress.hints || lesson.user_override?.requested_by_user === true, 'Hint count differs from progress without learner override');
      saveNew(path.join(dir, 'lesson.json'), pretty(lesson));
      saveNew(path.join(dir, 'learner.md'), learnerMarkdown(lesson));
      saveNew(path.join(dir, 'teacher', 'reference.txt'), text);
      saveNew(path.join(dir, 'teacher', 'reference-assessment.json'), pretty(assessment));
      saveNew(path.join(dir, 'teacher', 'preflight-score.json'), pretty(result));
      append({ ...eventBase('issued', lesson.id), local_date: lesson.local_date, practice_date: day, level: lesson.level, hint_keys: visibleHintKeys(lesson), family: lesson.topic_family, subtopic: lesson.subtopic, genre: lesson.genre, seed: lesson.seed || null, override: lesson.user_override || null });
      return { issued: lesson.id, learner_file: relative(path.join(dir, 'learner.md')), score_file: relative(path.join(dir, 'teacher', 'preflight-score.json')) };
    });
  }
  function record(id, text, assessment, requestedAttempt) {
    assert(/^WR-\d{4}-\d{2}-\d{2}-\d{2}$/.test(id), 'Invalid Writing ID');
    const lesson = json(wp('sessions', id, 'lesson.json'));
    const result = assess(lesson, text, assessment), snap = loadSnapshot(lesson), byKey = new Map(snap.entries.map(e => [e.key, e]));
    const observedKeys = new Set(assessment.observations.map(o => o.bank_key));
    for (const unit of assessment.lexical_units) if (unit.bank_key && (!unit.correct || lesson.target_keys.includes(unit.bank_key))) assert(observedKeys.has(unit.bank_key), 'Missing observed target/error evidence: ' + unit.bank_key);
    return locked(() => {
      const log = events(), views = sync(log), session = views.sessions.get(id); assert(session, 'Lesson not committed as issued');
      const prior = log.filter(e => e.type === 'graded' && e.lesson_id === id);
      const retry = !requestedAttempt && prior.at(-1)?.text_sha256 === hash(text);
      const attempt = requestedAttempt || (retry ? prior.at(-1).attempt : prior.length + 1);
      const same = prior.find(e => e.attempt === attempt);
      const assessmentHash = hash(JSON.stringify(assessment));
      if (same) { assert(same.text_sha256 === hash(text) && same.assessment_sha256 === assessmentHash, 'Conflicting immutable attempt'); return { ...json(wp('sessions', id, 'attempts', String(attempt).padStart(3, '0') + '.score.json')), idempotent: true }; }
      const override = explicitOverride(assessment.user_override);
      assert(prior.length < policy.max_graded_attempts_per_lesson || override, 'This lesson is already graded; no rewrite required, use a new topic on another day');
      assert(dailyStatus(log).graded_today < policy.max_grades_per_day || override, 'One graded Writing practice per local day');
      assert(attempt === prior.length + 1 && Number.isInteger(attempt) && attempt > 0, 'Attempts must be sequential');
      assert(!log.some(e => e.type === 'closed' && e.lesson_id === id), 'Lesson was closed; create a new task');
      const prefix = wp('sessions', id, 'attempts', String(attempt).padStart(3, '0'));
      assert(!['.original.txt', '.assessment.json', '.score.json'].some(s => fs.existsSync(prefix + s)), 'Orphan attempt files exist; inspect before retrying');
      const observations = assessment.observations.map(o => {
        const source = byKey.get(o.bank_key);
        return { ...o, source_priority: source.priority, source_status: source.status, assisted: attempt > 1 || session.model_seen || session.hint_keys.includes(o.bank_key) || session.feedback_hints.includes(o.bank_key), uncertain: assessment.uncertain_keys.includes(o.bank_key) };
      });
      const event = { ...eventBase('graded', id), local_date: today(), level: lesson.level, family: lesson.topic_family, attempt, pass: result.pass, model_seen: session.model_seen, uncertain_keys: assessment.uncertain_keys, user_override: assessment.user_override || null, text_sha256: hash(text), assessment_sha256: assessmentHash, meaning: result.meaning.fraction, vocabulary: result.vocabulary.fraction, clarity: result.clarity.score, observations, correction_keys: [...new Set(assessment.errors.flatMap(e => e.bank_keys))] };
      saveNew(prefix + '.original.txt', text); saveNew(prefix + '.assessment.json', pretty(assessment)); saveNew(prefix + '.score.json', pretty(result));
      append(event);
      return { ...result, attempt, original_file: relative(prefix + '.original.txt'), feedback_file: 'sessions/' + id + '/feedback/' + String(attempt).padStart(3, '0') + '.md' };
    });
  }
  function model(id) {
    return locked(() => { const views = sync(), session = views.sessions.get(id); assert(session, 'Unissued lesson'); if (!session.model_seen) append(eventBase('model_shown', id)); return { lesson_id: id, model_seen: true, reference: fs.readFileSync(wp('sessions', id, 'teacher', 'reference.txt'), 'utf8') }; });
  }
  function close(id, reason) {
    assert(reason?.trim(), 'Learner skip/close reason required');
    return locked(() => { const views = sync(); assert(views.sessions.has(id), 'Unissued lesson'); if (!events().some(e => e.type === 'closed' && e.lesson_id === id)) append({ ...eventBase('closed', id), reason }); return { closed: id, score_invented: false }; });
  }
  function topic(seed = crypto.randomUUID()) {
    if (!dailyStatus().available) return { daily_available: false, daily: dailyStatus(), message: 'Writing practice already used today; request a fresh topic tomorrow.' };
    const data = json(wp('config', 'topics.json')), snap = snapshotData(), eligible = new Set(snap.entries.map(e => norm(e.word)));
    const log = events().filter(e => e.type === 'issued'), policy = settings.topic_rotation;
    const recent = log.slice(-policy.avoid_recent_families).map(e => e.family);
    const workCount = log.slice(-policy.work_window).filter(e => e.family === 'work').length;
    let possible = data.families.map(f => ({ ...f, eligible_anchors: f.anchors.filter(a => eligible.has(norm(a))) })).filter(f => f.eligible_anchors.length >= 2);
    if (workCount >= policy.max_work_in_window) possible = possible.filter(f => f.id !== 'work');
    const fresh = possible.filter(f => !recent.includes(f.id)); let cooldownRelaxed = false;
    if (fresh.length) possible = fresh; else cooldownRelaxed = true;
    assert(possible.length, 'No vocabulary-feasible topic family; review anchors or choose a supported topic');
    let counter = 0; const rand = () => parseInt(hash(seed + ':' + counter++).slice(0, 13), 16) / 0x10000000000000;
    const total = possible.reduce((s, f) => s + f.weight, 0); let point = rand() * total, family = possible.at(-1);
    for (const candidate of possible) { point -= candidate.weight; if (point < 0) { family = candidate; break; } }
    const subtopics = family.subtopics.filter(s => !log.slice(-5).some(e => e.family === family.id && e.subtopic === s));
    const choices = subtopics.length ? subtopics : family.subtopics;
    return { seed, family: family.id, label: family.label, subtopic: choices[Math.floor(rand() * choices.length)], genre: data.genres[Math.floor(rand() * data.genres.length)], eligible_anchors: family.eligible_anchors, cooldown_relaxed: cooldownRelaxed, progress: derive(events()).progress };
  }
  function validateSkills() {
    const root = wp('skills'), results = [];
    for (const name of fs.readdirSync(root)) {
      const dir = path.join(root, name); if (!fs.statSync(dir).isDirectory()) continue;
      const p = path.join(dir, 'SKILL.md'), content = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
      const match = content.match(/^---\nname: ([a-z0-9-]+)\ndescription: (.+)\n---\n/);
      assert(match && match[1] === name && name.length <= 64, 'Invalid skill frontmatter/name: ' + name);
      const description = JSON.parse(match[2]); assert(typeof description === 'string' && description.length && description.length <= 1024 && !/[<>]/.test(description), 'Invalid skill description');
      assert(!/\[TODO:/.test(content), 'Unfinished scaffold: ' + name);
      for (const link of content.matchAll(/\[[^\]]+\]\(([^)#]+)(?:#[^)]*)?\)/g)) if (!/^https?:\/\//.test(link[1])) assert(fs.existsSync(path.resolve(dir, link[1])), 'Broken skill reference: ' + link[1]);
      results.push({ name, valid: true });
    }
    assert(results.length, 'No skills found'); return results;
  }
  return { settings, guard, snapshotData, freezeSnapshot, validateLesson, screen, assess, events, derive, sync, dailyStatus, issue, record, model, close, topic, validateSkills,
    bank(terms, limit = 30) { const s = snapshotData(); const wanted = terms ? new Set(terms.split(',').map(norm)) : null; return { bank_sha256: s.bank_sha256, total: s.total_rows, eligible: s.entries.length, entries: s.entries.filter(e => !wanted || wanted.has(norm(e.word))).slice(0, wanted ? undefined : limit) }; }
  };
}
function cli() {
  const engine = createEngine(), args = process.argv.slice(2), cmd = args.shift();
  const opt = name => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : undefined; };
  const has = name => args.includes('--' + name);
  const file = name => { const value = opt(name); assert(value, 'Missing --' + name); return engine.guard(value); };
  let result;
  if (cmd === 'bank') result = engine.bank(opt('terms'), Number(opt('limit') || 30));
  else if (cmd === 'topic') result = engine.topic(opt('seed'));
  else if (cmd === 'snapshot') result = engine.freezeSnapshot();
  else if (cmd === 'tokens') result = engine.screen(json(file('lesson')), fs.readFileSync(file('text'), 'utf8'));
  else if (cmd === 'check') result = engine.assess(json(file('lesson')), fs.readFileSync(file('text'), 'utf8'), json(file('assessment')), has('preflight'));
  else if (cmd === 'issue') result = engine.issue(json(file('lesson')), fs.readFileSync(file('text'), 'utf8'), json(file('assessment')));
  else if (cmd === 'record') result = engine.record(opt('id'), fs.readFileSync(file('text'), 'utf8'), json(file('assessment')), opt('attempt') ? Number(opt('attempt')) : undefined);
  else if (cmd === 'model') result = engine.model(opt('id'));
  else if (cmd === 'close') result = engine.close(opt('id'), opt('reason'));
  else if (cmd === 'progress') result = { ...engine.derive(engine.events()).progress, daily: engine.dailyStatus() };
  else if (cmd === 'validate-skills') result = engine.validateSkills();
  else throw new Error('Commands: bank, topic, snapshot, tokens, check, issue, record, model, close, progress, validate-skills');
  process.stdout.write(pretty(result));
  if (cmd === 'check' && !result.pass) process.exitCode = 2;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { cli(); } catch (err) { process.stderr.write(err.message + '\n'); process.exitCode = 1; }
}

