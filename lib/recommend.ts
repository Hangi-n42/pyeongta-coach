import { A, deck, alternatives, custom } from './coach';
export const rarityNames: Record<string, string> = {
  prismatic: '프리즘',
  gold: '골드',
  silver: '실버'
};
export const lookup = new Map(A.map(a => [a.id, a]));
export const patterns: Record<string, [RegExp, string]> = {
  t: [/추가 체력|최대 체력.*증가|방어력과 마법 저항력|피해량이 감소/, '앞줄에서 버티기'],
  f: [/근접|흡혈|공격력.*증가/, '근접 지속전'],
  a: [/치명타 확률|공격 속도|기본 공격 사거리/, '평타 화력'],
  o: [/적중 시|공격 속도/, '반복 적중'],
  b: [/지속 피해|스킬 가속|화상/, '긴 한타'],
  m: [/주문력.*증가|스킬 가속|스킬로 피해/, '스킬 화력'],
  x: [/주문력.*증가|마법 관통력/, '마법 폭딜'],
  l: [/물리 관통력|방어구 관통력/, '물리 폭딜'],
  p: [/스킬 가속|물리 관통력/, '장거리 견제'],
  s: [/아군.*보호막|체력 회복 및 보호막|아군.*회복/, '아군 지원']
};
export function readTiers(build: string) {
  const rows: Record<string, number[]> = {},
    position = new Map<number, number>(),
    grades = new Map<number, string>();
  const priority = new Set(build ? deck(build) : []);
  const test = patterns[build]?.[0];
  const weight = (id: number) => grades.get(id) === 'A' ? 2 : grades.get(id) === 'B' ? 1 : 0;
  for (const r of Object.keys(rarityNames)) {
    rows[r] = A.filter(a => a.r === r).map(a => {
      // No estimated win rates. Keep unclassified entries visible.
      if (priority.has(a.n)) grades.set(a.id, 'A');else if (test?.test(a.s) && !a.n.includes('업그레이드') && !a.s.includes('전환')) grades.set(a.id, 'B');
      return a.id;
    }).sort((a, b) => weight(b) - weight(a));
    rows[r].forEach((id, i) => position.set(id, i));
  }
  return {
    rows,
    position,
    grades
  };
}
const conditions: Record<string, string> = {
  m: '물몸 딜러가 많고 한 번에 잡을 때',
  b: '체력 높은 탱커가 많아 한타가 길 때',
  a: '아군이 지켜 줘서 평타를 계속 칠 때',
  o: '단단한 앞줄부터 여러 번 때려야 할 때',
  p: '평타 사거리가 위험해 멀리서 견제할 때',
  t: '우리 팀에 먼저 들어가 버틸 사람이 없을 때',
  s: '우리 딜러를 살리면 한타를 이길 때',
  f: '앞줄이 이미 있고 붙어서 오래 싸울 때',
  l: '방어력이 낮은 뒷줄에 바로 닿을 때',
  x: '이동기 빠진 물몸 딜러를 한 번에 잡을 때'
};
const specific: Record<string, Record<string, string>> = {
  Alistar: {
    x: '다른 탱커가 있고 W·Q로 딜러를 노릴 때'
  },
  Braum: {
    s: '적 돌진이 많아 우리 원딜을 지켜야 할 때'
  },
  Jinx: {
    a: '로켓 치명타로 뭉친 적을 때릴 때',
    o: '미니건으로 앞줄을 오래 칠 수 있을 때'
  },
  Soraka: {
    s: '내가 뒤에서 아군을 계속 회복시킬 때'
  },
  Yuumi: {
    s: '잘 큰 아군 한 명을 오래 살려야 할 때',
    m: '아군이 단단해 Q 견제가 더 필요할 때'
  },
  Sona: {
    s: '여러 아군이 계속 견제에 맞을 때'
  },
  Blitzcrank: {
    m: '우리 앞줄이 충분하고 끌어온 적을 바로 잡을 때'
  },
  Ashe: {
    p: '적 사거리가 길어 W로 먼저 체력을 깎을 때'
  },
  Ezreal: {
    p: '앞으로 가기 위험해 Q 위주로 싸울 때'
  },
  MasterYi: {
    o: '적 방해기가 빠져 평타를 연달아 넣을 때'
  },
  Yasuo: {
    a: '아군이 띄워 주고 치명타로 밀어붙일 때'
  },
  Yone: {
    a: '적의 방해기가 적어 계속 베어도 될 때'
  },
  Nilah: {
    a: '적 근접 챔피언 여럿을 함께 때릴 때'
  },
  Samira: {
    a: '아군이 먼저 묶어 줘서 궁을 끝까지 쓸 때'
  },
  Garen: {
    f: '침묵과 회전으로 적 딜러에 붙을 수 있을 때'
  },
  Malphite: {
    t: '상대 물리 딜러가 많고 앞줄이 필요할 때'
  },
  Kaisa: {
    m: '들어가기 어려워 W로 멀리서 견제할 때'
  },
  Lux: {
    s: '아군이 뭉쳐 W 보호막을 여럿 받을 때'
  }
};
export const buildChoices = (c: {
  id: string;
  role: string;
}) => {
  const first = c.role;
  const special: Record<string, string> = {
    Samira: 'f',
    Nilah: 'f',
    Graves: 'f',
    Zyra: 'm'
  };
  const next = special[c.id] || (custom[c.id] === first || !custom[c.id] ? alternatives[first] : custom[c.id]);
  return [first, next].map(code => ({
    code,
    why: specific[c.id]?.[code] || conditions[code]
  }));
};
