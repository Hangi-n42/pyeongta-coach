import { asset } from '../lib/data';
'use client';
import { useEffect, useRef, useState } from 'react';
import { Check, Plus, RotateCcw, Search, X, Zap, RefreshCw } from 'lucide-react';
import { put, resolveToken, searchRunes, slots, three, type Rune } from '../lib/quick';
import { rarityNames } from '../lib/recommend';
import effects from '../lib/shortEffects.json';
type Props = {
  champ: {
    id: string;
    n: string;
  };
  grades: Map<number, string>;
  initial: string;
  initialFilter: string;
  save: (value: string, filter: string) => void;
  close: () => void;
  details: (ids: number[]) => void;
};
const brief: Record<string, string> = effects;
const badge = (a: Rune) => <span className={'rune ' + a.r}>
    <img loading="lazy" src={asset('a/' + a.id)} alt="" />
  </span>;
export default function QuickCompare({
  champ,
  grades,
  initial,
  initialFilter,
  save,
  close,
  details
}: Props) {
  const [rarity, filter] = useState(initialFilter);
  const [query, change] = useState(initial);
  const dismiss = () => {
    save(query, rarity);
    close();
  };
  const [edit, editSlot] = useState(-1);
  const [draft, type] = useState('');
  const box = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null);
  const {
    parts,
    cards,
    overflow
  } = three(query, rarity);
  const editing = edit !== -1;
  if (editing) cards[edit] = resolveToken(draft, rarity);
  const index = editing ? edit : cards.findIndex(x => x.token && !x.rune);
  const target = cards[index];
  const options = target?.token ? target.options : editing ? searchRunes('', rarity) : [];
  const picked = cards.flatMap(x => x.rune ? [x.rune.id] : []);
  const focus = () => input.current?.focus({
    preventScroll: true
  });
  useEffect(() => {
    const node = box.current!,
      vv = window.visualViewport;
    const update = () => {
      node.style.setProperty('--q-height', (vv?.height || innerHeight) + 'px');
      node.style.setProperty('--q-top', (vv?.offsetTop || 0) + 'px');
    };
    update();
    node.showModal();
    focus();
    vv?.addEventListener('resize', update);
    vv?.addEventListener('scroll', update);
    return () => {
      vv?.removeEventListener('resize', update);
      vv?.removeEventListener('scroll', update);
      node.close();
    };
  }, []);
  const end = () => {
    editSlot(-1);
    type('');
    focus();
  };
  function replace(i: number) {
    editSlot(i);
    type('');
    focus();
  }
  function pick(a: Rune) {
    change(put(parts, index, a));
    end();
  }
  function reset() {
    change('');
    filter('');
    end();
  }
  const done = target?.rune;
  const label = editing ? slots[edit] + ' 증강 교체' : '증강 3개 동시 검색';
  return <dialog className="quick" ref={box} aria-label="증강 빠른 비교" onCancel={e => {
    e.preventDefault();
    if (editing) end();else dismiss();
  }} onClick={e => {
    if (e.target === box.current) dismiss();
  }}>
    <section className="qPanel">
      <div className="qTitle">
        <img alt="" src={asset('c/' + champ.id)} />
        <h2>{champ.n} <span>입문 추천</span></h2>
        <button className="qDetails" disabled={editing || overflow || index >= 0} onClick={() => {
          save(query, rarity);
          details([...new Set(picked)]);
        }}>상세 비교</button>
        <button aria-label="빠른 비교 닫기" onClick={dismiss}>
          <X />
        </button>
      </div>
      <div className="qFilters" role="group" aria-label="증강 등급">
        {['', 'silver', 'gold', 'prismatic'].map(k => <button key={k} aria-pressed={k === rarity} onClick={() => {
          filter(k);
          focus();
        }}>
          {k && <i className={k} />}
          {rarityNames[k] || '전체'}
        </button>)}
      </div>
      <div className="qCards" aria-live="polite">
        {cards.map(({
          token,
          rune: a,
          options
        }, i) => {
          const grade = a && grades.get(a.id);
          const note = token ? options.length ? options.length + '개 후보' : '결과 없음' : '직접 선택';
          return <button key={i} className={'qCard ' + (i === index ? 'qActive ' : '') + (a ? 'qReady' : '')} disabled={overflow} aria-label={slots[i] + ' ' + (a ? a.n + ' ' + (grade ? grade + ' 추천' : '미분류') : note) + ' 교체'} onClick={() => replace(i)}>
          <span className="qPosition">
            {slots[i]}
            {a ? <RefreshCw size={14} /> : null}
          </span>
          {a ? <>
            <span className="qGrade">
              {badge(a)}
              <strong data-grade={grade || '-'}>
                {grade || '—'}
              </strong>
            </span>
            <b>
              {a.n}
            </b>
            <small>
              {!grade && '미분류 · '}
              {brief[a.id]}
            </small>
          </> : <>
            <span className="qEmpty">
              {token ? <Search size={23} /> : <Plus size={25} />}
            </span>
            <b>
              {token || '증강 선택'}
            </b>
            <small>
              {token ? note : '눌러서 찾기'}
            </small>
          </>}
        </button>;
        })}
      </div>
      <div className="qTools">
        <div className="qBar">
          <label>
            <Search size={20} />
            <input ref={input} value={editing ? draft : query} maxLength={124} placeholder={editing ? slots[edit] + ' 새 증강 검색' : '예) 대마 ㅊㅇㅇ 난공'} aria-label={label} spellCheck={false} autoComplete="off" autoCorrect="off" autoCapitalize="off" enterKeyHint="done" onChange={e => editing ? type(e.target.value) : change(e.target.value)} onKeyDown={e => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return;
              if (e.key === 'Enter') {
                e.preventDefault();
                if (editing && done) pick(done);else if (!editing) input.current?.blur();
              }
            }} />
          </label>
          {editing ? <button onClick={end}>취소</button> : <button aria-label="검색 초기화" onClick={reset}><RotateCcw size={17} />초기화</button>}
        </div>
        {overflow ? <p className="qWarning">세 칸까지 비교해요. 증강 안의 띄어쓰기는 붙여 주세요.</p> : target ? <div className="qResults">
          <p>{slots[index]} · {options.length ? editing && done ? '눌러서 교체해요' : '후보를 고르거나 더 입력해요' : rarity ? '등급을 전체로 바꾸거나 이름을 확인해요' : '이름이나 초성을 확인해요'}</p>
          {!!options.length && <div className="qList" key={index + rarity + (target?.token || '')}>
            {options.map(a => <button key={a.id} onClick={() => pick(a)} onMouseDown={e => e.preventDefault()}>
              {badge(a)}
              <span>
                {a.n}
              </span>
              <b>
                {grades.get(a.id) || '—'}
              </b>
              {editing && a === done && <Check size={16} />}
            </button>)}
          </div>}
        </div> : <p className="qHint">
          <Zap size={16} />
          {picked.length === 3 ? '카드를 누르면 그 자리만 바꿔요' : '이름·초성을 한 칸씩 띄어 쓰세요'}
          <span>A 추천 · B 관련 효과 · – 미분류</span>
        </p>}
      </div>
    </section>
  </dialog>;
}
