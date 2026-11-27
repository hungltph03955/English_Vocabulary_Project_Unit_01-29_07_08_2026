// Live-bank acceptance check: a reviewed draft in a temporary project, never a learner event.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createEngine, hash } from '../scripts/writing.mjs';
const writing = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), project = path.dirname(writing);
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'writing-live-check-')), tmp = path.join(root, 'Writing');
fs.mkdirSync(tmp);
try {
  fs.cpSync(path.join(writing, 'config'), path.join(tmp, 'config'), { recursive: true });
  for (const name of ['VOCABULARY_STATE.csv', 'TACTICS_IMPORT_MAP.csv']) fs.copyFileSync(path.join(project, name), path.join(root, name));
  const e = createEngine(tmp), snapshot = e.freezeSnapshot(), entries = e.snapshotData().entries;
  const entry = word => entries.find(x => x.word === word);
  const text = 'A photographer supported a nonprofit photography project, and a manufacturer provided a portable photocopier. Each photocopy included a photograph for a nonfiction manuscript. A supporter and a supportive manager promoted the project and appreciated the portability of the photocopier. After the project, the nonprofit could reuse the equipment to produce another manuscript.';
  const excerpts = [
    'A photographer supported a nonprofit photography project',
    'a manufacturer provided a portable photocopier',
    'Each photocopy included a photograph for a nonfiction manuscript.',
    'A supporter and a supportive manager promoted the project and appreciated the portability of the photocopier.',
    'After the project, the nonprofit could reuse the equipment to produce another manuscript.'
  ];
  const ideas = ['Nhiếp ảnh gia ủng hộ dự án phi lợi nhuận', 'Nhà sản xuất cung cấp máy photocopy di động', 'Mỗi bản sao có ảnh cho bản thảo phi hư cấu', 'Người ủng hộ và quản lý quảng bá, coi trọng tính dễ mang theo', 'Sau đó tái sử dụng thiết bị để làm bản thảo khác'];
  const words = ['portable', 'portability', 'supporter', 'supportive', 'photocopier', 'photocopy', 'manuscript', 'photography'];
  for (const word of words) assert(entry(word), 'Example anchor no longer eligible: ' + word);
  const lesson = { schema_version: 1, id: 'WR-2000-01-01-01', local_date: '2000-01-01', timezone: 'Asia/Saigon', level: 1,
    topic_family: 'community', subtopic: 'Isolated live-bank acceptance fixture', genre: 'narrative', scenario_kind: 'hypothetical',
    vietnamese: 'Một nhiếp ảnh gia ủng hộ dự án nhiếp ảnh của tổ chức phi lợi nhuận, và một nhà sản xuất cung cấp máy photocopy di động. Mỗi bản sao có một bức ảnh cho bản thảo phi hư cấu. Một người ủng hộ và người quản lý hay hỗ trợ quảng bá dự án, đồng thời đánh giá cao tính dễ mang theo của máy. Sau dự án, tổ chức có thể tái sử dụng thiết bị để làm một bản thảo khác.',
    ...snapshot, allowed_entities: [], sources: [], target_keys: ['portable', 'portability'].map(w => entry(w).key),
    hints: words.map(w => ({ lemma: w, bank_key: entry(w).key, pos: ['portable', 'supportive'].includes(w) ? 'adjective' : 'noun', meaning_vi: entry(w).meaning_vi })),
    ideas: ideas.map((text_vi, i) => ({ id: 'i' + i, text_vi, weight: 1, essential: i === 0 })) };
  const aliases = { supported: 'support', provided: 'provide', included: 'include', promoted: 'promote', appreciated: 'appreciate' };
  const verbs = new Set(['support', 'provide', 'include', 'promote', 'appreciate', 'reuse', 'produce']);
  const units = e.screen(lesson, text).tokens.filter(t => !t.default_excluded).map(t => {
    const surface = t.surface.toLowerCase(), lemma = aliases[surface] || surface;
    const pos = verbs.has(lemma) ? 'verb' : (['portable', 'supportive'].includes(lemma) || (lemma === 'nonprofit' && t.id < 12) ? 'adjective' : 'noun');
    const known = entry(lemma);
    return { token_ids: [t.id], lemma, pos, formation: surface === lemma ? 'identity' : 'inflection', correct: true,
      ...(known && lemma !== 'project' ? { bank_key: known.key } : {}),
      note: lemma === 'project' ? 'Valid noun outside the activated bank verb sense; uncredited' : 'Manually reviewed contextual sense and POS' };
  });
  const assessment = { reviewed: true, text_sha256: hash(text), meaning: lesson.ideas.map((i, n) => ({ idea_id: i.id, score: 1, evidence: excerpts[n], note: 'Conveys the corresponding Vietnamese idea' })),
    clarity: { score: 3, rationale: 'Four ordered sentences with clear donation, promotion and reuse' }, critical_contradictions: [],
    lexical_units: units, observations: [], uncertain_keys: [], errors: [] };
  const r = e.assess(lesson, text, assessment, true);
  assert(r.pass, 'Live-bank reference is infeasible');
  assert.equal(e.events().length, 0);
  assert.equal(r.vocabulary.units.find(u => u.lemma === 'project').credited, false);
  console.log(JSON.stringify({ preflight_passed: r.pass, bank_rows: e.snapshotData().total_rows, eligible_rows: entries.length,
    words: r.word_count, meaning: r.meaning.fraction, vocabulary_credited: r.vocabulary.credited,
    distinct_content_units: r.vocabulary.distinct, vocabulary_fraction: r.vocabulary.fraction,
    clarity: r.clarity.score, unactivated_project_noun_uncredited: true, learner_events_created: 0 }, null, 2));
} finally {
  const target = fs.realpathSync(root), base = fs.realpathSync(os.tmpdir()), rel = path.relative(base, target);
  assert(rel && !rel.startsWith('..') && path.basename(target).startsWith('writing-live-check-'));
  fs.rmSync(target, { recursive: true, force: true });
}

