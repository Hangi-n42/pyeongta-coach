import { asset, sprite } from '../lib/data';
import { searchRunes } from '../lib/quick';
import QuickCompare from "./QuickCompare";
import CoachAside from "./CoachAside";
import { Battle, Library } from './Battle';
import { Closet } from './Closet';
import { adapt } from '../lib/battle';
import { collection, prizes } from '../lib/training';
import { Mong, Classroom, Wardrobe } from './Coach';
import { growth as trainingStats, stage } from '../lib/progress';
import AugmentRanks from './AugmentRanks';
import { buildChoices, readTiers } from '../lib/recommend';
import { useMemo } from 'react';
import Skills from "./Skills";
import { useState as state, useEffect as effectHook, useRef } from 'react';
import { House, Swords, BookOpen, ChartNoAxesCombined, Trophy, Star, Search, ChevronRight, ChevronLeft, Target, Check, Settings2, Gamepad2, Sparkles, Plus, X, Zap, RotateCcw, ExternalLink } from "lucide-react";
import { A, I, match, groups, roles, picks, plans, pct, effect, counters, linkAug, tasks } from '../lib/coach';
const nav: any[] = [['홈', House], ['챔피언', Swords], ['증강 도감', BookOpen], ['성장 기록', ChartNoAxesCombined], ['업적', Trophy]];
const rar: any = {
  prismatic: '프리즘',
  gold: '골드',
  silver: '실버'
};
const sortName = (x: any, y: any) => x.n.localeCompare(y.n, 'ko');
const pic = (x: any) => <img className="face" alt="" src={asset('c/' + x.id)} />;
const icon = (x: any) => <span className={'rune ' + x.r}>
    <img src={asset('a/' + x.id)} alt="" />
  </span>;
const item = (i: any) => {
  let j = I[i];
  return j ? <span className="kit" key={i} title={j[1] || j[0]}>
    <i style={{
      backgroundImage: sprite(j[3]),
      backgroundPosition: '-' + j[4] + 'px -' + j[5] + 'px'
    }} />
    <span>
      {j[0]}
    </span>
  </span> : null;
};
const rating = (w: number, n: number) => (w + 4) / (n + 8);
import { Legal, Storage, type Save } from './Storage';
import { summarize, today, validate, type Profile, type Match } from '../lib/profile';
import { Journal } from './Journal';
export default function Page({
  prefs,
  save
}: {
  prefs: Profile;
  save: Save;
}) {
  const [pane, open] = state(0),
    [search, query] = state(''),
    [filter, setFilter] = state('전체'),
    [sort, setSort] = state('많이 한 순'),
    [c, choose] = state<any>(null),
    [modal, show] = state(''),
    [build, setBuild] = state(''),
    [own, ownSet] = state<number[]>([]),
    [compare, compareSet] = state<number[]>([]),
    [aq, setAq] = state(''),
    [tier, setTier] = state(''),
    [sit, setSit] = state(''),
    [detail, see] = state<any>(null),
    [pick, pickSet] = state<string[]>([]),
    [mode, setMode] = state('승리 우선'),
    [team, setTeam] = state<string[]>([]),
    [toast, notify] = state(''),
    [keyDay, daySet] = state(today);
  const [quick, rememberQuick] = state({
    value: '',
    filter: ''
  });
  const [enemies, setEnemies] = state<string[]>([]),
    [gear, setGear] = state<number[]>([]),
    [panel, tab] = state(-1);
  const [play, celebrate] = state<{
    title: string;
    msg: string;
  } | null>(null);
  const timer = useRef<any>(null);
  const flash = (s: string) => {
    notify(s);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => notify(''), 3200);
  };
  effectHook(() => {
    let f = (e: KeyboardEvent) => {
      if (modal === '빠른 비교') return;
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.isComposing && c && !modal && !detail && !(e.target as HTMLElement)?.closest?.('input,textarea,select,[contenteditable]')) {
        e.preventDefault();
        show('빠른 비교');
        return;
      }
      if (e.key === 'Escape' && !e.isComposing) {
        if (detail) see(null);else if (modal) show('');else if (c) choose(null);
      }
    };
    window.addEventListener('keydown', f);
    document.body.style.overflow = modal || detail ? 'hidden' : '';
    return () => window.removeEventListener('keydown', f);
  }, [modal, c, detail]);
  // Keep battle selections only until this tab reloads.
  const session = useRef<Record<string, string>>({}).current;
  const games = prefs.games;
  const summary = useMemo(() => summarize(games, keyDay), [games, keyDay]);
  const {
    champs,
    highByChampion,
    top: heroChamp,
    now,
    old,
    high,
    praise,
    wins,
    comparison
  } = summary;
  const id = (name: string) => champs.find(x => x.id === name)!;
  const stats = trainingStats(prefs.coachLog),
    {
      level,
      xp
    } = stats;
  const wear = prefs.outfit && prefs.outfit <= level ? prefs.outfit : level;
  const rewards = collection([summary], prefs);
  const accessory = rewards.items.includes(prefs.accessory) ? prefs.accessory : "";
  const done = !!prefs.coachLog[keyDay],
    task = prefs.coachLog[keyDay]?.task ?? summary.focus;
  const emotion = [high ? 'star' : done ? 'heart' : ''];
  const [limit, more] = state(15);
  effectHook(() => {
    const tick = setInterval(() => daySet(today()), 15000);
    return () => {
      clearInterval(tick);
      clearTimeout(timer.current);
      document.body.style.overflow = '';
    };
  }, []);
  effectHook(() => {
    if (!play) return;
    const t = setTimeout(() => celebrate(null), 3600);
    return () => clearTimeout(t);
  }, [play]);
  function update<K extends keyof Profile>(k: K, v: Profile[K]) {
    return save({
      ...prefs,
      [k]: v
    });
  }
  function practice() {
    if (prefs.practice[c?.id]?.last === keyDay) return;
    if (update('practice', {
      ...prefs.practice,
      [c?.id]: {
        last: keyDay,
        days: (prefs.practice[c?.id]?.days || 0) + 1
      }
    })) flash(c.n + ' 전용 훈련 성공! 숙련도에 반영했어요.');
  }
  function complete() {
    if (done) return;
    const coachLog = {
      ...prefs.coachLog,
      [keyDay]: {
        task,
        record: high
      }
    };
    const next = trainingStats(coachLog),
      evolve = stage(next.level) > stage(level);
    if (save({
      ...prefs,
      coachLog,
      outfit: evolve ? 0 : prefs.outfit
    })) celebrate({
      title: evolve ? '멍코치 진화!' : next.level > level ? '레벨 업!' : '오늘의 미션 성공!',
      msg: '+' + (next.xp - xp) + ' XP · Lv. ' + next.level
    });
  }
  function add(g: Match) {
    let next: Profile;
    try {
      next = validate({
        ...prefs,
        games: [g, ...games]
      });
    } catch {
      return alert('날짜와 입력값을 확인해 주세요. 최대 20,000판까지 기록할 수 있어요.');
    }
    if (!save(next)) return;
    const after = summarize(next.games, keyDay);
    const nextRewards = collection([after], next);
    const unlocked = prizes.filter(([k]) => !rewards.items.includes(k) && nextRewards.items.includes(k)).map(p => p[1]);
    const secret = nextRewards.secrets.filter((s, i) => s.ok && !rewards.secrets[i].ok).map(s => s.title);
    const newBest = g.kda && games.some(x => x.kda) && games.every(x => !x.kda || x.kda[2] < g.kda![2]);
    const title = [...unlocked, ...secret, ...(newBest ? ['어시스트 신기록!'] : [])].join(' · ');
    go(3);
    celebrate({
      title: title || '한 판 기록 완료!',
      msg: id(g.id).n + ' · ' + (g.win ? '승리' : '다음 판엔 미션에 도전해 봐요.')
    });
  }
  function go(i: number) {
    celebrate(null);
    open(i);
    query('');
    setTier('');
    setFilter('전체');
    choose(null);
    show('');
    see(null);
    setSort('많이 한 순');
    window.scrollTo(0, 0);
  }
  const toggle = (a: any[], v: any) => a.includes(v) ? a.filter(e => e !== v) : [...a, v];
  function fav(k: string) {
    update('fav', toggle(prefs.fav, k));
    flash(prefs.fav.includes(k) ? '즐겨찾기를 해제했어요.' : '즐겨찾기에 고정했어요.');
  }
  function visit(x: any, section = -1) {
    tab(section);
    rememberQuick({
      value: '',
      filter: ''
    });
    setEnemies(JSON.parse(session['enemies' + x.id] || '[]'));
    setGear(JSON.parse(session['items' + x.id] || '[]'));
    choose(x);
    open(1);
    show('');
    setBuild(x.role);
    setSit('');
    setAq('');
    setTier('');
    ownSet(JSON.parse(session['pick' + x.id] || '[]'));
    compareSet([]);
    see(null);
    update('seen', [x.id, ...prefs.seen.filter((i: string) => i !== x.id)].slice(0, 20));
    window.scrollTo(0, 0);
  }
  const menu = (v: string) => {
    show(v);
    setAq('');
    setTier('');
  };
  const validC = (x: any, q: string) => match(x.n, q) || match(x.id, q) || x.id === 'MonkeyKing' && match('wukong', q);
  const found = champs.filter(x => validC(x, search) && (filter === '전체' || groups[x.role] === filter)).filter(x => sort === '즐겨찾기' ? prefs.fav.includes(x.id) : sort === '최근 열람' ? prefs.seen.includes(x.id) : true);
  if (sort === '가나다순') found.sort(sortName);
  if (sort === '최근 열람') found.sort((a, b) => prefs.seen.indexOf(a.id) - prefs.seen.indexOf(b.id));
  if (sort === '최근 플레이') found.sort((a, b) => b.added - a.added);
  if (sort === '많이 한 순') found.sort((a, b) => +prefs.fav.includes(b.id) - +prefs.fav.includes(a.id));
  const header = <header>
    <div className="wrap row">
      <button className="logo" onClick={() => go(0)}><Mong level={wear} accessory={accessory} mood={emotion[0]} />평타가 안나가유</button>
      <nav>
        {nav.map(([n, Icon], i) => <button key={i} onClick={() => go(i)} className={pane === i ? 'on' : ''}>
          <Icon />
          {n}
        </button>)}
      </nav>
      <button aria-label="내 정보" className="profile" onClick={() => menu('내 정보')}>
        {pic(heroChamp)}
        <span>
          {prefs.name}
        </span>
        <Settings2 size={18} />
      </button>
    </div>
  </header>;
  const field = (v: string, set: any, ph: string) => <div className="field">
    <Search />
    <input aria-label={ph} value={v} placeholder={ph} onChange={e => set(e.target.value)} onKeyDown={e => {
      if (!e.nativeEvent.isComposing && e.keyCode !== 229 && e.key === 'Enter' && ph.startsWith('챔피언') && found.length && !modal) visit(found[0]);
    }} />
    {v && <button aria-label="검색 지우기" onClick={() => set('')}>
      <X />
    </button>}
  </div>;
  const searchBox = field(search, query, '챔피언 검색 (이름, 초성, 영문)');
  const cards = (limit: number) => <div className={'cards ' + (limit ? 'compact' : '')}>
    {found.slice(0, limit || 200).map(x => <div className="champ" key={x.id}>
      <button className="champMain" onClick={() => visit(x)}>
        {pic(x)}
        <span>
          <b>
            {x.n}
          </b>
          <small>
            {x.g ? limit && x.w * 2 < x.g ? x.g + '판 · ' + groups[x.role] : x.g + '판 · ' + pct(x.w, x.g) : groups[x.role]}
          </small>
        </span>
        {!limit && <p>
          {x.tip}
        </p>}
      </button>
      <button aria-label={x.n + ' 즐겨찾기'} className={'pin ' + (prefs.fav.includes(x.id) ? 'filled' : '')} onClick={() => fav(x.id)}>
        <Star size={17} />
      </button>
    </div>)}
    {!found.length && <p className="empty">해당 챔피언이 없어요. 검색어나 필터를 바꿔 보세요.</p>}
  </div>;
  const mission = <section className="panel mission">
    <div className="row">
      <span className="tag"><Target size={19} /> 오늘의 미션</span>
      <b className="xp">+10 XP</b>
    </div>
    <h3>
      {tasks[task][0]}
    </h3>
    <p>
      {tasks[task][1]}
    </p>
    <button disabled={done} className="action wide" onClick={complete}>
      <Check />
      {done ? '오늘 훈련 완료' : '오늘 해냈어요'}
    </button>
  </section>;
  const summaryCard = <section className="panel summary">
    <div className="row">
      <h3>내 기록</h3>
      <button className="link" onClick={() => go(3)}>성장 기록<ChevronRight /></button>
    </div>
    <div className="mini">
      <span>경기<b>{games.length}판</b></span>
      <span>승리<b>{wins}승</b></span>
      <span>승률<b>
          {pct(wins, games.length)}
        </b></span>
    </div>
    {games.length > 0 && wins * 2 < games.length && <p className="coaching">
      {tasks[task][1]}
    </p>}
  </section>;
  const log = <button className="action" onClick={() => menu('경기 기록')}><Plus /> 한 판 기록</button>;
  const home = <>
    <div className="hero">
      <button className="heroDog" aria-label="멍코치 성장 앨범 열기" onClick={() => go(4)}>
        <Mong level={wear} accessory={accessory} mood={emotion[0]} />
      </button>
      <div className="intro">
        <span className="tag"><Sparkles size={19} />{prefs.name}의 성장 교실</span>
        <h1>
          {praise}
        </h1>
        <p>
          {games.length ? heroChamp.tip + '.' : '챔피언을 고르면 스킬과 증강을 바로 볼 수 있어요.'}
        </p>
        {log}
      </div>
    </div>
    <Classroom wear={wear} level={level} xp={xp} text={games.length ? comparison : '즐겨찾기 별을 누르면 자주 쓰는 챔피언을 맨 앞에 둘 수 있어요.'} champ={heroChamp} guide={() => visit(heroChamp)} open={() => go(4)} />
    <div className="homeGrid">
      <div className="maincol">
        <div className="title row">
          <h2>
            <Swords />
            {games.length ? '자주 하는 챔피언' : '챔피언 찾기'}
          </h2>
          <button className="link" onClick={() => go(1)}>전체 보기 <ChevronRight /></button>
        </div>
        {searchBox}
        {cards(search.trim() ? 0 : 8)}
        <button className="subaction wide" onClick={() => menu('챔피언 선택 도우미')}><Gamepad2 /> 어떤 챔피언을 고를까?</button>
      </div>
      <aside>
        {mission}
        {summaryCard}
      </aside>
    </div>
  </>;
  const chips = (arr: string[], active: string, set: any) => <div className="chips">
    {arr.map(k => <button key={k} className={active === k ? 'active' : ''} onClick={() => set(k)}>
      {k}
    </button>)}
  </div>;
  const catalog = <>
    <div className="row title">
      <h2><Swords />챔피언 공략</h2>
      <button className="subaction" onClick={() => menu('챔피언 선택 도우미')}><Gamepad2 />선택 도우미</button>
    </div>
    <div className="tools">
      {searchBox}
      <select aria-label="챔피언 정렬" value={sort} onChange={e => setSort(e.target.value)}>
        {['많이 한 순', '가나다순', '즐겨찾기', '최근 열람', '최근 플레이'].map(s => <option key={s}>
          {s}
        </option>)}
      </select>
    </div>
    {chips(['전체', '탱커', '원딜', '마법사', '서포터', '전사', '암살자'], filter, setFilter)}
    {sort === '최근 플레이' && <p>가장 최근에 기록한 챔피언부터 보여줘요.</p>}
    {cards(0)}
  </>;
  const ar = (n: number) => A.find(x => x.id === n)!;
  const selected = own.map(ar).filter(Boolean);
  const take = (a: any) => {
    if (!own.includes(a.id) && own.length >= 6) return flash('담은 증강을 먼저 빼 주세요.');
    let next = toggle(own, a.id);
    ownSet(next);
    session['pick' + c.id] = JSON.stringify(next);
    if (!prefs.saved.includes(a.id)) update('saved', [...prefs.saved, a.id]);
    see(null);
    flash(next.includes(a.id) ? '내 증강에 담았어요.' : '증강을 뺐어요.');
  };
  const fixed = useMemo(() => readTiers(build), [build]);
  const table = useMemo(() => adapt(fixed, build, own, gear, enemies), [fixed, build, own, gear, enemies]);
  const idx = (a: any) => table.position.get(a.id) ?? 999;
  const grade = (a: any) => table.grades.get(a.id);
  const tiers = <div className="chips">
    {Object.entries({
      all: '전체',
      ...rar
    }).map(([key, text]: any) => <button key={key} className={(tier || 'all') === key ? 'active' : ''} onClick={() => setTier(key === 'all' ? '' : key)}>
      {text}
    </button>)}
  </div>;
  const cmp = (a: any) => {
    if (compare.length >= 3 && !compare.includes(a.id)) return flash('선택한 증강을 다시 눌러 빼 주세요.');
    compareSet(toggle(compare, a.id));
    setAq('');
  };
  function augList(isModal = false) {
    const term = (isModal ? aq : search).trim();
    const direct = new Set(term ? searchRunes(term, tier) : []);
    const found = A.filter(a => (!tier || a.r === tier) && (direct.has(a) || match(a.n, term) || match(effect(a), term))).sort((x, y) => Number(direct.has(y)) - Number(direct.has(x)) || (c ? idx(x) - idx(y) : 0) || sortName(x, y));
    return <>
    {tiers}
    <div className={isModal ? 'auggrid tiny' : 'auggrid'}>
      {found.map(a => <button key={a.id} className={'aug ' + (compare.includes(a.id) && isModal ? 'picked' : '')} onClick={() => isModal ? modal === '증강 비교' ? cmp(a) : take(a) : see(a)}>
        {icon(a)}
        <span>
          <small>{rar[a.r]} {c && grade(a) ? grade(a) + ' 추천' : ''} {own.includes(a.id) && c ? '· 보유' : ''}</small>
          <b>
            {a.n}
          </b>
        </span>
        {!isModal && <p>
          {effect(a)}
        </p>}
        {isModal && compare.includes(a.id) && <Check />}
      </button>)}
      {!found.length && <p>일치하는 증강이 없어요.</p>}
    </div>
  </>;
  }
  const book = <>
    <div className="row title">
      <h2><BookOpen />증강 도감</h2>
      <span className="count">{A.length}종</span>
    </div>
    {field(search, query, '증강 이름, 초성, 효과 검색')}
    {!search && !tier && prefs.saved.length > 0 && <div className="savedRunes">
      <b>담아 본 증강</b>
      {[...prefs.saved].reverse().map(ar).filter(Boolean).map(a => <button key={a.id} title={a.n} aria-label={a.n + ' 설명'} onClick={() => see(a)}>
        {icon(a)}
      </button>)}
    </div>}
    <Library pick={see} />
    {augList()}
  </>;
  function noteFor(a: any) {
    let [itemId, reason] = linkAug(a, build || 'm');
    let similar = selected.filter(x => x.id !== a.id && itemId && linkAug(x, build)[0] === itemId);
    return <>
    <p>
      {effect(a)}
    </p>
    {c && table.notes.get(a.id)?.map(t => <p className="fitNote" key={t}>
      {t}
    </p>)}
    {!modal && <Library key={a.id} focus={a.id} pick={see} />}
    {c && <div className="hint">
      <b>{grade(a) ? grade(a) + ' · ' + roles[build] + ' 입문 추천' : '효과 직접 확인'} · {/퀘스트|처치|적중|사용 시/.test(effect(a)) ? '조건부 발동' : '효과 확인'}</b>
      <p>
        {reason}
      </p>
      {itemId && <p>함께 검토할 아이템 · {I[itemId]?.[0]}</p>}
      {similar.length > 0 && <p>{similar.map(x => x.n).join(', ')}와 같은 방향이에요. 중복 제한은 게임 설명을 확인하세요.</p>}
    </div>}
  </>;
  }
  const protector = c && build === 's' && c.role === 't';
  const startItem = protector ? 2051 : plans[build]?.[0];
  const base = protector ? [3190, 3111, 3109, 3107, 3110, 6665] : c ? build === c.role && picks[c?.id] ? picks[c?.id].slice(1) : plans[build].slice(1) : [];
  const addon = selected.map(a => Number(linkAug(a, build)[0])).filter(i => i && !base.includes(i) && (['m', 'b', 'x'].includes(build) ? [3157, 3115, 3089, 4645, 4633].includes(i) : build === 't' ? [3084, 3083, 6662, 6665, 3190].includes(i) : build === 's' ? [3504, 6617, 3107, 3190].includes(i) : [3031, 3153, 3053, 3161].includes(i)));
  const adjusted = addon.length ? [...base.slice(0, 4), addon.at(-1), base[5]].filter(Boolean) : base;
  const actual = adjusted;
  const flex = sit ? counters[sit][build === 't' ? 0 : 'mbx'.includes(build) ? 1 : build === 's' ? 3 : 2] : null;
  const guidePage = c && <>
    <button className="link" onClick={() => {
      choose(null);
      setTier('');
      query('');
    }}><ChevronLeft />챔피언 목록</button>
    <div className="champhead">
      {pic(c)}
      <div>
        <h2>{c.n} <button aria-label="즐겨찾기" className={prefs.fav.includes(c.id) ? 'filled' : ''} onClick={() => fav(c.id)}>
            <Star />
          </button></h2>
        <p>{c.tip}.</p>
        <CoachAside id={c.id} />
      </div>
      <button className="action" onClick={() => menu('빠른 비교')}><Zap />증강 빠른 비교<kbd className="qKey">/</kbd></button>
    </div>
    <div className="buildChoice" role="group" aria-label="상황별 빌드">
      {buildChoices(c).map(({
        code,
        why
      }) => <button key={code} aria-pressed={code === build} onClick={() => setBuild(code)}>
        <b>{roles[code]} 빌드{code === build && <Check size={16} />}</b>
        <span>
          {why}
        </span>
      </button>)}
    </div>
    <div className="panel owned" id="owned"><b>내 증강</b>{selected.map(a => <button key={a.id} onClick={() => take(a)}>
        {icon(a)}
        {a.n}
        <X size={15} />
      </button>)}<button className="subaction" onClick={() => menu('증강 담기')}><Plus />담기</button> {!!(own.length || gear.length || enemies.length || compare.length || quick.value) && <button className="link" onClick={() => {
        ownSet([]);
        compareSet([]);
        rememberQuick({
          value: '',
          filter: ''
        });
        setGear([]);
        setEnemies([]);
        setBuild(c.role);
        setSit('');
        for (const k of ['pick', 'items', 'enemies']) delete session[k + c.id];
      }}><RotateCcw />새 게임</button>}</div>
    <div className="jump">
      <button className="subaction" onClick={() => {
        choose(null);
        setTier('');
        query('');
      }}><ChevronLeft />목록</button>
      <button className="subaction" onClick={() => document.getElementById("skills")?.scrollIntoView()}>스킬</button>
      <button className="subaction" onClick={() => document.getElementById("runes")?.scrollIntoView()}>증강</button>
      <button className="subaction" onClick={() => document.getElementById("gear")?.scrollIntoView()}>아이템</button>
      <button className="subaction" onClick={() => menu('빠른 비교')}>빠른 비교</button>
    </div>
    <Battle key={'b' + c.id} initial={panel} c={c} build={build} setBuild={setBuild} gear={gear} equip={v => {
      setGear(v);
      session['items' + c.id] = JSON.stringify(v);
    }} enemies={enemies} opponents={v => {
      setEnemies(v);
      session['enemies' + c.id] = JSON.stringify(v);
    }} base={actual} see={see} practice={prefs.practice?.[c?.id]} high={highByChampion[c?.id]} train={practice} day={keyDay} />
    <div className="row">
      <button className="subaction" onClick={() => menu("경기 기록")}><Plus />이 챔피언으로 기록</button>
    </div>
    <Skills key={c.id} id={c.id} />
    <div className="twocol">
      <AugmentRanks key={c.id} base={fixed} caption={[roles[build], "증강 " + own.length, "아이템 " + gear.length, "상대 " + enemies.length].join(" · ")} table={table} champ={c} onPick={see} own={own} />
      <div className="stack">
        <section className="panel" id="gear">
          <div className="row gearTitle">
            <h3><Swords /> 아이템 빌드</h3>
            <a className="link" href={'https://lol.ps/aram-mayhem/champion/' + c.k} target="_blank" rel="noreferrer">LOL.PS <ExternalLink /></a>
          </div>
          <div className="gearContext"><b>
              {roles[build]}
            </b> · {buildChoices(c).find(x => x.code === build)?.why}</div>
          <p className="muted">역할별 입문 예시{addon.length ? ' · 담은 증강에 맞춘 예시' : ''}</p>
          <b>시작 후보</b>
          <div className="kitrow">
            {item(startItem)}
          </div>
          <b>코어와 신발</b>
          <div className="kitrow">
            {actual.map(item)}
          </div>
          {selected.map(a => <div key={a.id} className="hint"><b>
              {a.n}
            </b> · {linkAug(a, build)[1]}{linkAug(a, build)[0] && <p>{actual.includes(linkAug(a, build)[0]) ? '현재 구성' : '추가 검토'} · {I[String(linkAug(a, build)[0])]?.[0]}</p>}</div>)}
          <h4>상대 조합에 맞춰 보기</h4>
          {chips(Object.keys(counters), sit, (v: string) => setSit(v === sit ? '' : v))}
          {sit && <div className="hint">
            {item(flex)}
            <p>
              {counters[sit][4]}
            </p>
          </div>}
        </section>
        <section className="panel">
          <h3><Gamepad2 /> 플레이 팁</h3>
          <p>스킬 우선순위　<b>
              {c.id === 'Aphelios' ? '공격력 · 물리 관통력 · 공격 속도' : c.order.toUpperCase().split('').join(' › ')}
            </b></p>
          <p>주문 후보　<b>점멸 · {'ftxl'.includes(build) ? '표식' : '유체화'}</b></p>
          <div className="hint">
            {c.g ? c.g + '판 ' + c.w + '승 ' + (c.g - c.w) + '패 · ' + pct(c.w, c.g) : '첫 도전'}
            <p>{c.g >= 5 && c.w / c.g > .6 ? '승리 경험이 쌓인 챔피언이에요. ' : c.g >= 5 && c.w / c.g < .4 ? '승패보다 이번 한타에서 한 가지만 연습해 봐요. ' : ''}{c.tip}.</p>
          </div>
        </section>
      </div>
    </div>
  </>;
  const compareWindow = <>
    <button className="subaction" onClick={() => menu('빠른 비교')}><Zap size={18} />빠른 비교</button>
    <p className="muted">현재 빌드와 보유 효과를 반영한 추천 순서예요. A는 빌드 추천, B는 관련 효과예요.</p>
    <div className="compare">
      {[...compare].sort(table.sort).map(ar).filter(Boolean).map(a => <article key={a.id}>
        <button className="augline" onClick={() => cmp(a)}>
          {icon(a)}
          {a.n}
          <X size={17} />
        </button>
        {noteFor(a)}
        <button className="subaction" onClick={() => take(a)}>
          {own.includes(a.id) ? '내 증강에서 빼기' : '내 증강에 담기'}
        </button>
      </article>)}
      {compare.length < 3 && <div className="empty">{compare.length} / 3 선택 · 아래에서 증강을 골라 보세요.</div>}
    </div>
  </>;
  const picker = <>
    {chips(['승리 우선', '성장 우선'], mode, setMode)}
    <h4>아군에게 이미 있는 역할</h4>
    <div className="chips">
      {['탱커', '원딜', '마법사', '서포터', '암살자', '전사'].map(r => <button key={r} className={team.includes(r) ? 'active' : ''} onClick={() => setTeam(toggle(team, r))}>
        {r}
      </button>)}
    </div>
    <p className="muted">승리 우선은 승률에 4승 4패를 더해 소수 경기의 영향을 줄여요. 성장 우선은 연습이 필요한 픽을, 두 모드 모두 부족한 역할을 우대해요.</p>
    {pick.map(id).filter(Boolean).map(x => ({
      ...x,
      score: (mode === '승리 우선' ? 1 : -1) * rating(x.w, x.g) + (team.includes(groups[x.role]) ? 0 : .15)
    })).sort((x, y) => y.score - x.score).map(x => <div key={x.id} className="choice">
      <button className="champMain" onClick={() => visit(x)}>
        {pic(x)}
        <span>
          <b>{x.n} · {x.g}판 {pct(x.w, x.g)}</b>
          <small>{groups[x.role]} {team.includes(groups[x.role]) ? '역할 중복' : '보완'} · {x.d > 6 ? '숙련 필요' : x.d > 3 ? '난도 보통' : '입문 가능'}</small>
          <small>
            {x.tip}
          </small>
        </span>
      </button>
      <button onClick={() => pickSet(toggle(pick, x.id))}>
        <X />
      </button>
    </div>)}
    {field(aq, setAq, '후보 검색')}
    <div className="pickgrid">
      {champs.filter(x => validC(x, aq)).map(x => <button className={pick.includes(x.id) ? 'picked' : ''} key={x.id} onClick={() => {
        if (pick.length >= 6 && !pick.includes(x.id)) return flash('최대 6명까지 비교할 수 있어요.');
        pickSet(toggle(pick, x.id));
        setAq('');
      }}>
        {pic(x)}
        {x.n}
      </button>)}
    </div>
  </>;
  const growthReport = <>
    <div className="row title">
      <h2>성장 기록</h2>
      {log}
    </div>
    <div className="twocol">
      <div className="stack">
        <section className="panel">
          <h3>
            {praise}
          </h3>
          <p>
            {comparison}
          </p>
          <p>어제 {old.n}판 {old.w}승 · 오늘 {now.n}판 {now.w}승 · 최장 {summary.streak}연승</p>
          <small>한국 시간 기준이에요. 적은 판수나 서로 다른 역할의 수치로 실력을 단정하지 않아요.</small>
          <h4>다음 한타에서 해 볼 일</h4>
          <p>
            {games.length ? id(games[0].id).tip + '. ' : ''}
            {tasks[summary.focus][1]}
          </p>
        </section>
        <section className="panel">
          <h3>내가 기록한 경기</h3>
          {!games.length && <p>처음엔 챔피언과 승패만 남겨도 충분해요.</p>}
          {games.slice(0, limit).map((g, i) => <div className="logrow" key={i}>
            <button className="link" onClick={() => visit(id(g.id))}>
              {pic(id(g.id))}
              {id(g.id).n}
            </button>
            <span><b>
                {g.win ? '승리' : '패배'}
              </b> {g.kda?.join(' / ')}<small>
                {g.day}
              </small></span>
            <button aria-label="경기 삭제" onClick={() => {
              if (confirm('이 한 판을 삭제할까요? 경기 통계와 관련 업적은 다시 계산하고, 받은 미션 XP는 유지해요.')) update('games', games.filter((_, j) => i !== j));
            }}>
              <X />
            </button>
          </div>)}
          {games.length > limit && <button className="subaction" onClick={() => more(limit + 15)}>더 보기</button>}
        </section>
      </div>
      <aside>
        {summaryCard}
        {mission}
      </aside>
    </div>
  </>;
  const trophy = <>
    <Wardrobe stats={stats} wear={wear} equip={n => update('outfit', n)} />
    <Closet level={wear} owned={rewards} current={accessory} change={v => update('accessory', v)} celebrate={celebrate} />
  </>;
  const info = <Storage prefs={prefs} save={save} />;
  const logForm = <Journal list={champs} initial={c?.id || prefs.seen[0] || games[0]?.id || ''} add={add} />;
  return <div className={(pane === 1 || pane === 2 ? 'inGame ' : '') + (c ? 'inGuide' : '')}>
    {header}
    <main className="wrap">
      {pane === 0 ? home : pane === 1 ? c ? guidePage : catalog : pane === 2 ? book : pane === 3 ? growthReport : trophy}
      <Legal />
    </main>
    {modal === '빠른 비교' && c && <QuickCompare champ={c} grades={fixed.grades} initial={quick.value} initialFilter={quick.filter} save={(value, filter) => rememberQuick({
      value,
      filter
    })} close={() => show('')} details={ids => {
      compareSet(ids);
      menu('증강 비교');
    }} />}
    {modal !== '빠른 비교' && (modal || detail) && <div className="shade" onClick={e => {
      if (e.target === e.currentTarget) detail ? see(null) : show('');
    }}>
      <div key={detail?.id || modal} role="dialog" aria-modal="true" aria-label={detail?.n || modal} className={'dialog ' + (detail || ['내 정보', '맞춤 훈련'].includes(modal) ? 'narrow' : '')}>
        <div className="row dialoghead">
          <h2>
            {detail ? detail.n : modal}
          </h2>
          <button aria-label="닫기" onClick={() => detail ? see(null) : show('')}>
            <X />
          </button>
        </div>
        {detail ? <>
          <div className="owned">
            {icon(detail)}
            <b>
              {rar[detail.r]}
            </b>
          </div>
          {noteFor(detail)}
          {c && <button className="action" onClick={() => take(detail)}>
            {own.includes(detail.id) ? '내 증강에서 빼기' : '내 증강에 담기'}
          </button>}
        </> : modal === '내 정보' ? info : modal === '경기 기록' ? logForm : modal === '챔피언 선택 도우미' ? picker : <>
          {modal === '증강 비교' && compareWindow}
          {field(aq, setAq, '증강 이름 또는 초성 검색')}
          {augList(true)}
        </>}
      </div>
    </div>}
    {play && !modal && pane !== 1 && pane !== 2 && <div className="cheers" role="status">
      <Mong level={level} />
      <div>
        <strong><Sparkles size={19} /> {play.title}</strong>
        <p>
          {play.msg}
        </p>
      </div>
      <button aria-label="축하 닫기" onClick={() => celebrate(null)}>
        <X size={20} />
      </button>
      {Array.from({
        length: 14
      }, (_, i) => <i key={i} style={{
        left: 3 + 7 * i + '%',
        animationDelay: i % 5 * .09 + 's'
      }} />)}
    </div>}
    {toast && <div className="toast" role="status">
      {toast}
    </div>}
  </div>;
}
