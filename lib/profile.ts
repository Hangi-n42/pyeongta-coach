import { C, A, tasks } from './coach';
import type { Log } from './progress';
import { prizes, type Practice } from './training';
export type Match = {
  day: string;
  id: string;
  win: boolean;
  kda?: [number, number, number];
};
export type Profile = {
  version: 1;
  name: string;
  games: Match[];
  fav: string[];
  seen: string[];
  saved: number[];
  practice: Practice;
  coachLog: Log;
  accessory: string;
  outfit: number;
};
export function fresh(name: string): Profile {
  return {
    version: 1,
    name: name.trim(),
    games: [],
    fav: [],
    seen: [],
    saved: [],
    practice: {},
    coachLog: {},
    accessory: '',
    outfit: 0
  };
}
export const today = () => new Date(Date.now() + 32400000).toISOString().slice(0, 10);
export const previous = (day: string) => new Date(Date.parse(day) - 86400000).toISOString().slice(0, 10);
const champions = new Set(C.map(c => c.id)),
  augs = new Set(A.map(a => a.id));
function check(ok: unknown): asserts ok {
  if (!ok) throw Error('기록 형식을 확인하세요.');
}
const integer = (n: number, max: number) => Number.isInteger(n) && n >= 0 && n <= max;
const validDay = (s: string) => typeof s === 'string' && /^20\d\d-\d\d-\d\d$/.test(s) && s <= today() && new Date(s).toISOString().slice(0, 10) === s;
export function validate(p: Profile): Profile {
  check(p?.version === 1 && typeof p.name === 'string' && p.name.trim().length > 0 && p.name.length <= 32);
  const result = fresh(p.name);
  check(Array.isArray(p.games) && p.games.length <= 20000);
  result.games = p.games.map(({
    day,
    id,
    win,
    kda
  }) => {
    check(validDay(day) && champions.has(id) && typeof win === 'boolean');
    check(kda === undefined || Array.isArray(kda) && kda.length === 3 && kda.every(v => integer(v, 999)));
    return {
      day,
      id,
      win,
      kda
    };
  }).sort((a, b) => b.day.localeCompare(a.day));
  for (const key of ['fav', 'seen'] as const) {
    check(Array.isArray(p[key]) && p[key].every(id => champions.has(id)));
    result[key] = [...new Set(p[key])];
  }
  check(Array.isArray(p.saved) && p.saved.every(id => augs.has(id)));
  result.saved = [...new Set(p.saved)];
  for (const [id, {
    days,
    last
  }] of Object.entries(p.practice)) {
    check(champions.has(id) && integer(days, 40000) && validDay(last));
    result.practice[id] = {
      days,
      last
    };
  }
  for (const [day, {
    task,
    record
  }] of Object.entries(p.coachLog)) {
    check(validDay(day) && integer(task, tasks.length - 1) && typeof record === 'boolean');
    result.coachLog[day] = {
      task,
      record
    };
  }
  check(integer(p.outfit, 10) && (!p.accessory || prizes.some(([key]) => key === p.accessory)));
  result.outfit = p.outfit;
  result.accessory = p.accessory || '';
  return result;
}
export function summarize(games: Match[], day: string) {
  const yesterday = previous(day);
  const totals = new Map<string, {
    w: number;
    g: number;
    added: number;
    days: Set<string>;
  }>();
  let streak = 0,
    run = 0,
    wins = 0,
    perfect = false,
    prior = -1,
    best = -1;
  const daily = (date: string) => {
    const rows = games.filter(g => g.day === date),
      details = rows.filter(g => g.kda);
    const avg = (i: number) => !details.length ? 0 : details.reduce((s, g) => s + g.kda![i], 0) / details.length;
    return {
      n: rows.length,
      w: rows.filter(g => g.win).length,
      full: details.length,
      a: avg(2),
      d: avg(1),
      k: avg(0)
    };
  };
  const now = daily(day),
    old = daily(yesterday);
  games.forEach((g, i) => {
    const c = totals.get(g.id) ?? {
      w: 0,
      g: 0,
      added: games.length - i,
      days: new Set<string>()
    };
    c.g++;
    if (g.win) {
      c.w++;
      wins++;
      c.days.add(g.day);
      streak = Math.max(streak, ++run);
      if (g.kda?.[1] === 0) perfect = true;
    } else run = 0;
    totals.set(g.id, c);
    if (g.kda) {
      if (g.day === day) best = Math.max(best, g.kda[2]);else if (g.day < day) prior = Math.max(prior, g.kda[2]);
    }
  });
  const champs = C.map(c => {
    const t = totals.get(c.id);
    return {
      ...c,
      w: t?.w || 0,
      g: t?.g || 0,
      added: t?.added || 0
    };
  }).sort((a, b) => b.g - a.g || b.w - a.w || b.added - a.added || a.n.localeCompare(b.n, 'ko'));
  const top = champs.slice().sort((a, b) => b.w - a.w)[0];
  const record = Object.fromEntries(champs.map(c => [c.n.replaceAll(' ', ''), c.w]));
  const highByChampion = Object.fromEntries(Array.from(totals, ([id, t]) => [id, t.days.size]));
  const high = prior >= 0 && best > prior;
  const praise = high ? '어시스트 신기록 ' + best + '개!' : now.w ? '오늘 ' + now.w + '승 달성!' : wins ? top.n + ' 누적 ' + top.w + '승!' : games.length ? champs[0].n + ' ' + champs[0].g + '판 연습!' : '첫 한타, 같이 가자!';
  const comparison = !old.n || !now.n ? '어제와 오늘 경기 기록이 모두 있으면 변화를 보여줘요.' : !old.full || !now.full ? '어제 ' + old.n + '판 ' + old.w + '승 · 오늘 ' + now.n + '판 ' + now.w + '승. 이틀 모두 K/D/A를 남기면 한타 지표도 비교해요.' : '판당 어시스트 ' + old.a.toFixed(1) + ' → ' + now.a.toFixed(1) + ' · 데스 ' + old.d.toFixed(1) + ' → ' + now.d.toFixed(1) + ' (어제 ' + old.full + '판 → 오늘 ' + now.full + '판). ' + (now.a > old.a ? '한타에서 아군을 도운 횟수가 늘었어요. ' : now.d < old.d ? '평균 데스를 줄였어요. ' : '다음엔 아군의 진입 거리를 먼저 봐요. ');
  const focus = now.full && old.full && now.d > old.d ? 3 : now.full && old.full && now.a < old.a ? 0 : games[0] ? ({
    t: 6,
    s: 0,
    a: 1,
    o: 1,
    f: 6,
    m: 2,
    b: 2,
    l: 3,
    x: 3,
    p: 5
  } as Record<string, number>)[champs.find(c => c.id === games[0].id)!.role] ?? 0 : 0;
  return {
    champs,
    highByChampion,
    record,
    streak,
    perfect,
    wins,
    now,
    old,
    high,
    praise,
    comparison,
    focus,
    top
  };
}
