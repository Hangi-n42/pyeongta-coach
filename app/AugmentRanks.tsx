import { asset } from '../lib/data';
import { useState } from 'react';
import { Bolt, ChevronDown, ExternalLink, Search, X } from 'lucide-react';
import { A, match } from '../lib/coach';
import { readTiers, rarityNames, lookup } from '../lib/recommend';
type Aug = (typeof A)[number];
import type { adapt } from '../lib/battle';
type Props = {
  caption: string;
  base: ReturnType<typeof readTiers>;
  champ: {
    id: string;
    n: string;
  };
  table: ReturnType<typeof adapt>;
  onPick: (a: Aug) => void;
  own: number[];
};
export default function AugmentRanks({
  champ,
  base,
  caption,
  table,
  onPick,
  own
}: Props) {
  const [custom, apply] = useState(true);
  const [filter, setFilter] = useState('');
  const [query, setQuery] = useState('');
  const [opened, expand] = useState<Record<string, boolean>>({});
  const q = query.trim();
  const lists = Object.entries(rarityNames).filter(([r]) => !filter || filter === r).map(([r, name]) => {
    const ranked = (custom ? table : base).rows[r].map(id => lookup.get(id)!);
    const options = q ? ranked.filter(a => match(a.n, q)) : ranked;
    return {
      r,
      name,
      options
    };
  });
  return <section className="panel ranks" id="runes">
    <h3><Bolt /> 증강 추천 순위</h3>
    <p className="muted">자체 기준 · A 빌드 추천 / B 관련 효과 / – 직접 확인</p>
    <div className="chips">
      <button className={custom ? 'active' : ''} aria-pressed={custom} onClick={() => apply(true)}>맞춤 추천</button>
      <button className={!custom ? 'active' : ''} aria-pressed={!custom} onClick={() => apply(false)}>빌드 기준</button>
    </div>
    <p className="muted">
      {custom ? caption + ' · 상황에 따라 순서만 조정해요.' : champ.n + ' 선택 빌드 기준'}
    </p>
    <div className="field">
      <Search />
      <input type="search" placeholder="선택지 검색 · 이름 또는 초성" aria-label="추천 증강 검색" value={query} onChange={e => setQuery(e.target.value)} />
      {query && <button aria-label="추천 검색 지우기" onClick={() => setQuery('')}>
        <X />
      </button>}
    </div>
    <div className="chips">
      {Object.entries({
        '': '전체',
        ...rarityNames
      }).map(([r, name]) => <button key={r} aria-pressed={filter === r} className={filter === r ? 'active' : ''} onClick={() => setFilter(r)}>
        {name}
      </button>)}
    </div>
    {lists.every(g => !g.options.length) && <p className="empty">검색 결과가 없어요. {filter && <button className="link" onClick={() => setFilter('')}>전체 등급 검색</button>}</p>}
    {lists.map(({
      r,
      name,
      options
    }) => !options.length ? null : <div key={r} className={'rankBlock ' + r}>
      <div className="rTitle">
        <b>
          {name}
        </b>
        <small>
          {q ? '검색 결과 ' + options.length + '개' : (opened[r] ? options.length : Math.min(12, options.length)) + ' / ' + options.length + '개'}
        </small>
      </div>
      <div className="ranking">
        {options.slice(0, q || opened[r] ? options.length : 12).map(a => {
          const grade = table.grades.get(a.id),
            note = custom ? table.notes.get(a.id)?.[0] : null;
          return <button className="augline" key={a.id} onClick={() => onPick(a)}>
          <span className={'rune ' + a.r}>
            <img loading="lazy" src={asset('a/' + a.id)} alt="" />
          </span>
          <span>
            {a.n}
            {own.includes(a.id) && <small> · 보유</small>}
            {note && <small className="fitReason">
              {note.split(' — ')[0].split(' · ').slice(0, note.startsWith('시너지') || note.startsWith('주의') ? 2 : 1).join(' · ')}
            </small>}
          </span>
          <strong className={'rankGrade grade' + grade}>
            {grade || '–'}
          </strong>
        </button>;
        })}
      </div>
      {!q && options.length > 12 && <button className="reveal" aria-expanded={!!opened[r]} onClick={e => {
        if (opened[r]) e.currentTarget.parentElement?.scrollIntoView({
          block: 'start'
        });
        expand({
          ...opened,
          [r]: !opened[r]
        });
      }}>{name} {opened[r] ? '접기' : options.length + '개 전체 보기'} <ChevronDown size={17} /></button>}
    </div>)}
    <div className="rankFoot">
      <a target="_blank" rel="noreferrer" href={'https://op.gg/ko/lol/modes/aram-mayhem/' + champ.id.toLowerCase() + '/augments'}>OP.GG에서 확인 <ExternalLink size={14} /></a>
      <small>통계가 아닌 입문 가이드예요. 게임에 나온 선택지와 발동 조건을 확인하세요.</small>
    </div>
  </section>;
}
