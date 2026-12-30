import { asset, sprite } from '../lib/data';
import safety from '../lib/safety.json';
import { useState } from 'react';
import { Crosshair, Shield, Footprints, Swords, Check, Search, ChevronDown, Target, X } from 'lucide-react';
import { C, I, match, plans, roles } from '../lib/coach';
import { buildChoices, lookup } from '../lib/recommend';
import { champions, threats, combos, linkedItems, enemyInfo, searchChampion, type Champ, type Aug } from '../lib/battle';
import { drills, mastery, steps, ranks, type Practice } from '../lib/training';
type Player = Champ & {
  w: number;
  g: number;
};
const lessons: Record<string, [number, number, string, string, string, string, string]> = {
  wall: [53, 48, '아군 바로 앞', '적이 들어오면 한 걸음 뒤의 딜러를 먼저 봐요.', '맨 앞에서 혼자 돌진하기', '아군 사거리 안에서 교전 열기', '다음 진입을 끊을 스킬 하나 남기기'],
  guard: [37, 52, '딜러 한 걸음 앞', '아군 딜러와 적 돌진 경로 사이를 막아요.', '딜러를 두고 깊이 추격하기', '적이 다가올 길을 몸으로 막기', '아군을 물 적부터 확인하기'],
  back: [22, 32, '앞줄 뒤 사선', '탱커 뒤에서 가장 가까운 적부터 때리고 한 발씩 물러나요.', '먼 딜러만 노리다 앞으로 걷기', '안전하게 닿는 적부터 공격하기', '공격 사이에 옆으로 한 걸음 움직이기'],
  cast: [30, 70, '앞줄 옆 두 걸음 뒤', '아군과 겹치지 않게 옆으로 서서 스킬이 돌아올 때만 나와요.', '아군과 겹쳐 광역기 맞기', '옆으로 한 걸음 비켜 다른 각 만들기', '핵심 스킬이 빗나가면 뒤로 빠지기'],
  flank: [57, 79, '교전 옆 수풀', '정면으로 먼저 들어가지 말고 방해기가 빠지면 옆으로 돌아요.', '적의 첫 기절을 몸으로 받기', '아군이 먼저 시선을 끈 뒤 진입하기', '들어가기 전에 돌아올 위치 정하기'],
  fighter: [47, 26, '아군 앞줄 옆', '첫 공격을 받아낼 아군과 보조를 맞추고 한 명에게 붙어요.', '적 다섯 명 사이로 혼자 들어가기', '아군과 같은 적을 노리기', '적진 깊숙이 쫓기 전에 아군 위치 확인하기'],
  support: [23, 60, '우리 딜러 옆', '아군과 한 번에 맞지 않게 간격을 두고 보호할 거리를 지켜요.', '견제하려고 딜러보다 앞으로 나가기', '우리 딜러 옆에서 사거리 지키기', '아군이 물릴 때 쓸 보호 수단 남기기'],
  attached: [24, 50, '주력 아군과 함께', '지금 공격받는 아군과 다음에 옮겨갈 아군을 정해요.', '체력이 낮은 아군을 늦게 찾기', '들어갈 아군의 체력을 먼저 확인하기', '안전할 때 다음 대상을 미리 정하기']
};
const profiles: Record<string, string> = {
  Braum: 'guard',
  TahmKench: 'guard',
  Taric: 'guard',
  Shen: 'guard',
  Poppy: 'guard',
  Alistar: 'wall',
  Yuumi: 'attached',
  Rakan: 'fighter',
  Pyke: 'flank',
  Kennen: 'flank',
  Fiddlesticks: 'flank',
  Neeko: 'flank',
  MasterYi: 'flank',
  Karthus: 'cast',
  Swain: 'fighter',
  Mordekaiser: 'fighter',
  Lillia: 'fighter',
  Gwen: 'fighter',
  Graves: 'fighter',
  Nilah: 'fighter',
  Samira: 'fighter',
  Yasuo: 'fighter',
  Yone: 'fighter',
  Kayn: 'flank',
  Rumble: 'fighter',
  Sylas: 'fighter',
  Vladimir: 'fighter',
  Lissandra: 'flank',
  Ekko: 'flank',
  Shaco: 'flank'
};
function formation(c: Champ) {
  return profiles[c.id] || ({
    a: 'back',
    o: 'back',
    p: 'cast',
    t: 'wall',
    s: 'support',
    f: 'fighter',
    l: 'flank',
    x: 'flank'
  } as Record<string, string>)[c.role] || 'cast';
}
function Field({
  c
}: {
  c: Champ;
}) {
  const role = formation(c);
  const [x, y, position, hint, error, fix, check] = lessons[role];
  const save = safety[c.id as keyof typeof safety];
  const risk: Record<string, string> = {
    wall: '첫 진입에 방해 기술을 전부 쓰기',
    guard: '눈앞의 탱커만 보며 싸우기',
    back: '제자리에 서서 평타만 넣기',
    cast: '스킬이 빗나간 뒤에도 앞에 서 있기',
    flank: '퇴로를 정하지 않고 수풀에서 나오기',
    fighter: '도망가는 적만 보며 추격하기',
    support: '작은 견제에 보호 스킬을 전부 쓰기',
    attached: '물린 뒤에야 옮겨갈 아군 찾기'
  };
  const [bad, good] = drills[c.id];
  const missteps = [[bad, good], [error, fix], [risk[role], check]];
  if (c.id === 'Ahri') missteps[2] = ['매혹이 빗나가도 끝까지 쫓기', '구슬이 돌아올 선만 맞추고 빠지기'];
  if (c.id === 'Braum') missteps[2] = ['표식을 여러 적에게 흩뿌리기', '아군과 같은 적의 표식 네 개 채우기'];
  if (c.id === 'Alistar') missteps[2] = ['기절을 한 번에 몰아 쓰기', '띄운 적이 내려올 때 E 강화 평타 이어 쓰기'];
  if (c.id === 'Blitzcrank') missteps[2] = ['미니언에 그랩 낭비하기', '옆으로 걸어 당길 경로부터 확인하기'];
  return <div className="lessonGrid">
    <div>
      <div className="fieldMap" role="img" aria-label={c.n + ' 추천 위치 · ' + position + ' · 왼쪽은 아군, 오른쪽은 적군'}>
        <svg viewBox="0 0 400 165" preserveAspectRatio="none" aria-hidden>
          <path d="M0 20H400 M0 145H400" stroke="#abcbd8" strokeWidth="4" strokeDasharray="14 4" />
          <path d="M200 20V145" stroke="#b2cdd5" strokeDasharray="5 5" strokeWidth="2" />
          <path d="M107 12h77l-9 20h-56z M194 151h80l-10-23h-55z" fill="#89d1ae" stroke="#468e7a" strokeWidth="2" />
          <path d="M310 82H230l14-9m-14 9 14 9" fill="none" stroke="#e88378" strokeDasharray="6 3" strokeWidth="3" />
        </svg>
        <label>아군</label>
        <label>상대</label>
        {[[13, 49], [37, 33], [40, 72], [48, 53], [68, 35], [68, 65], [82, 48], [88, 72], [88, 29]].map(([u, v], i) => Math.hypot(u - x, (v - y) * .45) > 9 && <i key={i} style={{
          left: u + '%',
          top: v + '%'
        }} className={i >= 4 ? 'foe' : ''} />)}
        <img src={asset('c/' + c.id)} style={{
          left: x + '%',
          top: y + '%'
        }} alt="내 위치" />
      </div>
      <b className="post">
        <Footprints size={17} />
        {position}
      </b>
      <p>
        {hint}
      </p>
      <div className="saveTip">
        <i aria-hidden style={{
          backgroundImage: sprite(save.sprite),
          backgroundPosition: '-' + save.x + 'px -' + save.y + 'px'
        }} />
        <div>
          <b>생존 팁 · {save.key} {save.name}</b>
          <p>
            {save.tip}
          </p>
        </div>
      </div>
    </div>
    <div>
      <h4>한타 실수 TOP 3</h4>
      {missteps.map(([a, b], i) => <div className="misstep" key={a}>
        <b>{i + 1} · {a}</b>
        <p>↳ {b}</p>
      </div>)}
      <small>역할별 연습 우선순위예요. 실제 실수 횟수와 무관해요.</small>
    </div>
  </div>;
}
function Item({
  n
}: {
  n: number;
}) {
  const j = I[n];
  return <span className="tinyGear">
    <i style={{
      backgroundImage: sprite(j[3]),
      backgroundPosition: '-' + j[4] + 'px -' + j[5] + 'px'
    }} />
    {j[0]}
  </span>;
}
function SearchBox({
  hint,
  q,
  set
}: {
  hint: string;
  q: string;
  set: (q: string) => void;
}) {
  return <div className="field">
    <Search />
    <input type="search" value={q} aria-label={hint} placeholder={hint} onChange={e => set(e.target.value)} />
    {q && <button aria-label="검색어 지우기" onClick={() => set('')}>
      <X />
    </button>}
  </div>;
}
function Enemy({
  ids,
  onChange,
  build,
  c,
  setBuild
}: {
  ids: string[];
  onChange: (v: string[]) => void;
  build: string;
  c: Champ;
  setBuild: (v: string) => void;
}) {
  const [q, set] = useState('');
  const {
    count,
    ad,
    ap,
    options
  } = enemyInfo(ids, build);
  const list = C.filter(x => !ids.includes(x.id) && searchChampion(x, q)).sort((a, b) => a.n.localeCompare(b.n, 'ko'));
  const choices = buildChoices(c);
  const suggest = choices.find(x => count('tank') >= 2 ? ['b', 'o'].includes(x.code) : count('dive') >= 2 ? ['s', 't'].includes(x.code) : count('poke') >= 2 ? x.code === 'p' : false);
  return <div className="lessonGrid">
    <div>
      <div className="row">
        <h4>상대 챔피언 {ids.length} / 5</h4>
        {!!ids.length && <button className="link" onClick={() => onChange([])}>비우기</button>}
      </div>
      {ids.length < 5 && <>
        <SearchBox q={q} set={set} hint="상대 이름 · 초성 · 영문" />
        <div className="enemyGrid">
          {list.map(x => <button key={x.id} onClick={() => {
            onChange([...ids, x.id]);
            set('');
          }}>
            <img loading="lazy" alt="" src={asset('c/' + x.id)} />
            {x.n}
          </button>)}
          {!list.length && <p>검색 결과가 없어요.</p>}
        </div>
      </>}
      {!!ids.length && <>
        <h4>현재 빌드의 대응 후보</h4>
        <p>주요 피해 · 물리 {ad}명 / 마법 {ap}명 / 혼합 {ids.length - ad - ap}명</p>
        {suggest && suggest.code !== build && <button className="subaction" onClick={() => setBuild(suggest.code)}>{roles[suggest.code]} 전환 · {suggest.why}</button>}
        {options.map(x => <div className="counterLine" key={x.n}>
          <Item n={x.n} />
          <p>
            {x.why}
          </p>
        </div>)}
        <small>기본 성향을 바탕으로 한 후보예요. 실제 피해와 아이템은 게임 안에서 확인해요.</small>
      </>}
    </div>
    <div>
      <h4>먼저 피할 스킬</h4>
      {!ids.length && <p className="hint">상대 초상화를 고르면 위험한 스킬과 피하는 법을 한 명씩 짚어 줄게요.</p>}
      {ids.map(id => {
        const t = threats[id],
          n = champions.get(id)!.n;
        return <div key={id} className="danger">
        <div>
          <img src={asset('c/' + id)} alt="" />
          <span style={{
              backgroundImage: sprite(t.sprite),
              backgroundPosition: '-' + t.x + 'px -' + t.y + 'px'
            }} />
        </div>
        <div>
          <b>{n} · {t.key} {t.name}</b>
          <p>
            {t.avoid}
          </p>
        </div>
        <button aria-label={n + ' 제외'} onClick={() => onChange(ids.filter(x => x !== id))}>
          <X size={17} />
        </button>
      </div>;
      })}
    </div>
  </div>;
}
const gearPool = [...new Set<number>([...linkedItems.map(x => x.item), ...(Object.values(plans).flat() as number[]), ...Object.keys(I).map(Number).filter(n => n < 10000 && I[n][2] >= 1500)])].filter(n => n !== 3026 && I[n] && I[n][3]);
function Gear({
  ids,
  onChange,
  base,
  see
}: {
  ids: number[];
  onChange: (v: number[]) => void;
  base: number[];
  see: (a: Aug) => void;
}) {
  const [q, set] = useState('');
  const options = [...new Set([...base, ...gearPool])].filter(n => I[n] && !ids.includes(n) && match(I[n][0], q));
  const pairs = linkedItems.filter(x => ids.includes(x.item));
  return <div className="lessonGrid">
    <div>
      <h4>지금 가진 아이템 {ids.length} / 6</h4>
      <div className="gearPick">
        {ids.map(n => <button className="active" key={n} onClick={() => onChange(ids.filter(i => i !== n))}>
          <Item n={n} />
          <X size={16} />
        </button>)}
      </div>
      {ids.length < 6 && <>
        <SearchBox hint="아이템 이름 · 초성" q={q} set={set} />
        <div className="gearPick scroller">
          {options.map(n => <button key={n} onClick={() => {
            onChange([...ids, n]);
            set('');
          }}>
            <Item n={n} />
          </button>)}
          {!options.length && <p>일치하는 아이템이 없어요.</p>}
        </div>
      </>}
    </div>
    <div>
      <h4>함께 검토할 증강</h4>
      {!pairs.length && <p className="hint">
        {ids.length ? '등록된 연계가 없어 기본 추천을 유지해요.' : '위에 보이는 빌드는 예시예요. 직접 산 아이템을 고르면 연계가 있는 증강의 순위에 반영돼요.'}
      </p>}
      <div className="gearLinks">
        {pairs.map(v => <button key={v.aug + '-' + v.item} onClick={() => see(lookup.get(v.aug)!)}>
          <img src={asset('a/' + v.aug)} alt="" />
          <span>
            <b>{lookup.get(v.aug)?.n} · {I[v.item][0]}</b>
            {v.why}
          </span>
        </button>)}
      </div>
      <small>아이템과 증강의 등장 여부는 게임 안에서 확인해요.</small>
    </div>
  </div>;
}
export function Battle({
  c,
  build,
  setBuild,
  enemies,
  opponents,
  gear,
  equip,
  base,
  see,
  practice,
  high,
  train,
  day,
  initial
}: {
  c: Player;
  build: string;
  setBuild: (s: string) => void;
  enemies: string[];
  opponents: (s: string[]) => void;
  gear: number[];
  equip: (s: number[]) => void;
  base: number[];
  see: (a: Aug) => void;
  practice?: Practice[string];
  high: number;
  train: () => void;
  day: string;
  initial?: number;
}) {
  const [tab, set] = useState(initial ?? -1);
  const m = mastery(c, practice, high);
  const done = practice?.last === day;
  return <section className="battle panel">
    <div className="battleTabs">
      {['한타 교실', '상대 분석' + (enemies.length ? ' ' + enemies.length : ''), '내 아이템' + (gear.length ? ' ' + gear.length : ''), '숙련도'].map((n, i) => {
        const Icon = [Footprints, Shield, Swords, Target][i];
        return <button key={i} aria-expanded={tab === i} onClick={() => set(i === tab ? -1 : i)}>
        <Icon size={17} />
        {n}
      </button>;
      })}
    </div>
    {tab === 0 && <Field c={c} />}
    {tab === 1 && <Enemy c={c} build={build} setBuild={setBuild} ids={enemies} onChange={opponents} />}
    {tab === 2 && <Gear ids={gear} onChange={equip} base={base} see={see} />}
    {tab === 3 && <div className="lessonGrid">
      <div>
        <h3>{c.n} · {m.title}</h3>
        <progress max={m.next || steps[5]} value={m.score} />
        <b>{m.score}점 · {m.next ? ranks[m.index + 1] + '까지 ' + (m.next - m.score) + '점' : '최고 단계 달성'}</b>
        <p>경험 {m.experience} · 승리 {m.wins} · 훈련 {m.training} · 기록 {m.high}</p>
        <details>
          <summary>숙련도 계산 기준</summary>
          <p>기록한 판수 × 3점에 승수 × 3 × 판수 ÷ (판수 + 10)의 정수 부분을 더해요. 판수가 적으면 승률의 영향이 작아요. 승리한 날짜마다 2점, 전용 훈련은 하루 5점씩 최대 60점이에요.</p>
          <p>
            {ranks.map((t, i) => t + ' ' + steps[i]).join(' · ')}
          </p>
        </details>
      </div>
      <div>
        <h4>전용 미션 · {m.sessions}일 성공</h4>
        <p>
          {drills[c.id][1]}
        </p>
        <button className="action" disabled={done} onClick={train}>
          <Check size={17} />
          {done ? '오늘 훈련 완료' : '경기에서 해냈어요'}
        </button>
        <small>경기 후 직접 체크해요. 챔피언마다 하루 한 번, 멍코치 경험치와 별도예요.</small>
      </div>
    </div>}
  </section>;
}
export function Library({
  pick,
  focus
}: {
  pick: (a: Aug) => void;
  focus?: number;
}) {
  const [q, set] = useState(''),
    [filter, choose] = useState('all'),
    [limit, more] = useState(8);
  const filtered = combos.filter(t => (!focus || t.a === focus || t.b === focus) && (filter === 'all' || filter === t.kind) && [lookup.get(t.a)?.n, lookup.get(t.b)?.n, t.theme].some(v => v && match(v, q)));
  if (focus && !combos.some(t => t.a === focus || t.b === focus)) return null;
  return <details className={'pairs ' + (focus ? '' : 'panel')}>
    <summary><Crosshair size={18} />{focus ? '함께 볼 증강' : '증강 시너지 도감'} · {filtered.length}쌍 <ChevronDown size={17} /></summary>
    {!focus && <SearchBox hint="증강 이름이나 주제 검색" q={q} set={v => {
      set(v);
      more(8);
    }} />}
    <div className="chips">
      {['전체', '잘 맞아요', '조건 확인'].map((label, i) => <button key={i} className={filter === ['all', 'good', 'care'][i] ? 'active' : ''} onClick={() => {
        choose(['all', 'good', 'care'][i]);
        more(8);
      }}>
        {label}
      </button>)}
    </div>
    <small>효과 설명에 따른 조합 예시예요. 게임에서 두 증강이 모두 나올 때 참고해요.</small>
    <div className="pairGrid">
      {filtered.slice(0, limit).map(p => <article key={p.a + '-' + p.b} className={p.kind}>
        <strong>{p.kind === 'care' ? '조건 확인' : '잘 맞아요'} · {p.theme}</strong>
        <div>
          {[p.a, p.b].map(id => <button disabled={id === focus} key={id} onClick={() => pick(lookup.get(id)!)}>
            <img alt="" loading="lazy" src={asset('a/' + id)} />
            {lookup.get(id)?.n}
          </button>)}
        </div>
        <p>
          {p.why}
        </p>
      </article>)}
    </div>
    {!filtered.length && <p>이 조건에 해당하는 조합이 없어요.</p>}
    {limit < filtered.length && <button className="subaction wide" onClick={() => more(limit + 12)}>더 보기 · {limit} / {filtered.length}</button>}
  </details>;
}
