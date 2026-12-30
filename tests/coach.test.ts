import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { A, C, plans, I, match } from '../lib/coach';
import { fresh, validate, summarize, previous, today, type Match } from '../lib/profile';
import { three, searchRunes } from '../lib/quick';
import { readTiers, buildChoices } from '../lib/recommend';
import { growth } from '../lib/progress';
import { collection, drills } from '../lib/training';
import { adapt, threats } from '../lib/battle';
const day = today(),
  before = previous(day);
const sample: Match = {
  day,
  id: 'Ahri',
  win: true
};
test('single profile starts empty, backup is reversible and validated', () => {
  const p = fresh(' 새싹#KR1 ');
  assert.equal(p.name, '새싹#KR1');
  assert.equal(p.games.length, 0);
  assert.deepEqual(validate(JSON.parse(JSON.stringify(p))), p);
  assert.equal(growth(p.coachLog).level, 1);
  for (const edit of [{
    win: 1
  }, {
    day: '2025-02-31'
  }, {
    id: 'invalid'
  }, {
    kda: [0, -1, 1]
  }, {
    kda: [1]
  }]) assert.throws(() => validate({
    ...p,
    games: [{
      ...sample,
      ...edit
    }]
  } as any));
  assert.throws(() => validate({
    ...p,
    version: 2
  } as any));
  assert.throws(() => validate({
    ...p,
    practice: {
      constructor: {
        days: 1,
        last: day
      }
    }
  } as any));
});
test('missing KDA is not a zero. Compare exact calendar days only', () => {
  const report = summarize([sample, {
    ...sample,
    kda: [0, 3, 13]
  }, {
    ...sample,
    day: before,
    kda: [1, 6, 9]
  }], day);
  assert.equal(report.now.n, 2);
  assert.equal(report.now.full, 1);
  assert.equal(report.now.a, 13);
  assert.equal(report.high, true);
  assert.equal(report.perfect, false);
  assert.equal(report.champs[0].id, sample.id);
  assert.equal(report.champs[0].g, 3);
  assert.equal(report.streak, 3);
  assert.equal(summarize([{
    ...sample,
    day: previous(before)
  }], day).old.n, 0);
  assert.equal(summarize([sample], day).high, false);
});
test('training, unlocks and reset are local to a single player', () => {
  const log = Object.fromEntries(Array.from({
    length: 7
  }, (_, i) => [i, {
    task: 1,
    record: false
  }]));
  assert.equal(growth(log).xp, 90);
  const rewards = collection([summarize(Array(5).fill(sample), day)], fresh('test'));
  assert(rewards.items.includes('ears'));
  assert.equal(collection([summarize([], day)], fresh('new')).items.length, 0);
});
test('Korean IME clusters, normal letters and three simultaneous picks', () => {
  for (const q of ['ㄷㅁㅄ', 'ㄷㅁㅂㅅ', 'ㄷㅁㅄ'.normalize('NFKC'), '대마법사', 'ᄃᄆᄇᄉ']) {
    assert.equal(searchRunes(q)[0]?.n, '대마법사');
    assert(match('대마법사', q));
  }
  assert.deepEqual(three('ㄷㅁㅄ / 거인 / 유레카').cards.map(x => x.rune?.n), ['대마법사', '거인', '유레카']);
  assert.equal(searchRunes('ㄷㅁㅄ', 'silver').length, 0);
});
test('every champion has tips, skills, portraits, combos and two build guides', () => {
  const context = {
    window: {
      COACH_DATA: {} as Record<string, any>
    }
  };
  const html = readFileSync('docs/index.html', 'utf8');
  for (const file of readdirSync('docs/data')) {
    assert(html.includes('./data/' + file));
    runInNewContext(readFileSync('docs/data/' + file, 'utf8'), context);
  }
  const data = context.window.COACH_DATA;
  for (const c of C) {
    const guide = data['skills/' + c.id];
    assert(guide && c.tip && drills[c.id] && threats[c.id] && data['c/' + c.id], c.id);
    assert(guide.skills.length >= 5 && guide.combos.length >= 2, c.id);
    for (const skill of guide.skills) assert(skill.easy && skill.detail && data['sprite/' + skill.sprite], c.id);
    for (const [keys, tip, when] of guide.combos) assert(keys.length && tip && when, c.id);
    assert.equal(buildChoices(c).length, 2);
    for (const choice of buildChoices(c)) {
      assert(choice.why && plans[choice.code]);
      for (const item of plans[choice.code]) assert(data['sprite/' + I[item][3]]);
    }
  }
  for (const a of A) assert(data['a/' + a.id], a.n);
});
test('situational rankings keep every augment exactly once', () => {
  for (const build of Object.keys(plans)) {
    const table = adapt(readTiers(build), build, [2087], [3157], ['Ahri', 'Braum']);
    const ids = Object.values(table.rows).flat();
    assert.equal(ids.length, A.length);
    assert.equal(new Set(ids).size, A.length);
  }
  assert.equal(readTiers('m').grades.get(2087), 'A');
});
