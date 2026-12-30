import { A, C, I, match } from './coach';
import { patterns, lookup, readTiers } from './recommend';
import threatData from './threats.json';
import library from './synergies.json';
export type Champ = typeof C[number];
export type Aug = typeof A[number];
export type Table = ReturnType<typeof readTiers>;
export const threats = threatData as Record<string, typeof threatData.Ahri>;
export const searchChampion = (c: Champ, q: string) => match(c.n, q) || match(c.id, q) || c.id === 'MonkeyKing' && match('wukong', q);
export const champions = new Map(C.map(c => [c.id, c]));
export const combos = library.pairs;
export const linkedItems = library.items;
export function enemyInfo(ids: string[], build: string) {
  const enemies = ids.map(id => threats[id]).filter(Boolean);
  const count = (tag: string) => enemies.filter(x => x.tags.includes(tag) || x.damage === tag).length;
  const ad = count('ad'),
    ap = count('ap');
  const options: {
    n: number;
    why: string;
  }[] = [];
  const add = (when: boolean, gear: number[], why: string) => {
    const n = gear[build === 't' ? 0 : 'mbx'.includes(build) ? 1 : build === 's' ? 3 : build === 'f' ? 4 : 5] || gear[2];
    if (when && I[n] && !options.some(v => v.n === n)) options.push({
      n,
      why
    });
  };
  add(count('heal') > 0, [3075, 3165, 3033, 3165], '회복형 상대가 있어요. 아군의 치유 감소를 먼저 확인해요.' + (build === 't' ? ' 가시 갑옷은 상대가 나를 평타로 때려야 해요.' : ''));
  add(count('shield') > 0 && 'lp'.includes(build), [6695, 6695, 6695, 6695], '보호막을 자주 쓰는 적에게 물리 공격으로 보호막 효율을 줄여요.');
  add(count('tank') >= 2, [8020, 6653, 3153, 4005, 3071], '단단한 앞줄이 둘 이상이에요. ' + (build === 't' ? '아군 마법 딜러가 있다면 마법 저항력을 깎아요.' : build === 's' ? '둔화로 아군의 후속 공격을 도와요.' : build === 'f' ? '물리 피해로 방어력을 깎아요.' : '체력 비례 피해를 고려해요.'));
  add(ap > ad, [2504, 3102, 3156, 3190], '마법 피해 비중이 높아 보여요. 첫 공격을 버틸 준비를 해요.');
  add(count('dive') > 0 || count('burst') > 1, [3109, 3157, 6673, 3190, 6333], '파고드는 적이나 순간 폭딜에 대비해 생존 수단을 남겨요.');
  add(ad > ap, [3143, 3157, 6673, 3190, 6333], '물리 피해가 더 많아 보여요. ' + (build === 't' ? '특히 치명타 딜러가 강할 때 고려해요.' : '방어 수단을 보충해요.'));
  add(count('cc') > 0, [3111, 3102, 3139, 3222, 3111], '방해 기술을 조심해요. 공중에 뜨는 효과는 강인함과 해제로 막을 수 없어요.');
  add(enemies.length > 0 && !options.length, [3190, 3157, 6673, 3190, 3053], '피해가 섞이거나 판단이 어렵다면 일단 한 번 더 버틸 대안을 챙겨요.');
  return {
    count,
    ad,
    ap,
    options: options.slice(0, 3)
  };
}
export function adapt(base: Table, build: string, own: number[], gear: number[], enemies: string[]) {
  const {
    count
  } = enemyInfo(enemies, build);
  const notes = new Map<number, string[]>(),
    scores = new Map<number, number>();
  for (const a of A) {
    const why: string[] = [];
    const tier = base.grades.get(a.id);
    let score = tier === 'A' ? 20 : tier === 'B' ? 10 : 0;
    const adjust = (amount: number, reason: string) => {
      score += amount;
      why.push(reason);
    };
    if (own.includes(a.id)) {
      scores.set(a.id, -500);
      continue;
    }
    for (const p of combos) {
      const mate = p.a === a.id ? p.b : p.b === a.id ? p.a : 0;
      if (mate && own.includes(mate)) adjust(p.kind === 'good' ? 15 : -13, (p.kind === 'good' ? '시너지' : '주의') + ' · ' + lookup.get(mate)?.n + ' — ' + p.why);
    }
    for (const row of linkedItems) if (a.id === row.aug && gear.includes(row.item)) adjust(12, I[row.item][0] + ' · ' + row.why);
    const [test, message] = patterns[build] || [];
    if (test?.test(a.s)) adjust(4, message + '에 어울리는 효과');
    if (count('dive') >= 2 && /경직 상태|피해 감소|생명선/.test(a.s)) adjust(6, '돌진에 대비한 생존 효과');
    if (count('tank') >= 2 && /관통력|적 최대 체력|대상의 최대 체력/.test(a.s)) adjust(6, '단단한 상대 공략');
    if (count('cc') >= 2 && /강인함/.test(a.s)) adjust(5, '기절·속박에 대비');
    scores.set(a.id, score);
    notes.set(a.id, why);
  }
  const sort = (x: number, y: number) => (scores.get(y) ?? -10) - (scores.get(x) ?? -10) || (base.position.get(x) ?? 999) - (base.position.get(y) ?? 999);
  const rows: Table['rows'] = {},
    position = new Map<number, number>();
  for (const [rar, ids] of Object.entries(base.rows)) {
    rows[rar] = [...ids].sort(sort);
    rows[rar].forEach((v, i) => position.set(v, i));
  }
  return {
    ...base,
    rows,
    position,
    notes,
    sort
  };
}
