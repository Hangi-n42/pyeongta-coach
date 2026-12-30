import { useState } from 'react';
import { C, match } from '../lib/coach';
import { today, type Match } from '../lib/profile';
import { asset } from '../lib/data';
export function Journal({
  list,
  initial,
  add
}: {
  list: typeof C;
  initial: string;
  add: (g: Match) => void;
}) {
  const [id, pick] = useState(initial),
    [q, search] = useState(''),
    [win, choose] = useState<boolean>();
  const [day, set] = useState(today);
  const [stats, change] = useState(['', '', '']);
  const candidates = list.filter(c => match(c.n, q) || match(c.id, q) || c.id === 'MonkeyKing' && match('wukong', q));
  const ready = stats.every(s => s === '') || stats.every(s => /^\d{1,3}$/.test(s));
  return <form className="setup" onSubmit={e => {
    e.preventDefault();
    if (id && win !== undefined && ready) add({
      id,
      day,
      win,
      kda: stats[0] !== '' ? stats.map(Number) as Match['kda'] : undefined
    });
  }}>
    <label>경기 날짜 · 한국 시간<input type="date" value={day} min="2000-01-01" max={today()} onChange={e => set(e.target.value)} required /></label>
    <label>챔피언 {id && '· ' + C.find(c => c.id === id)?.n}<input type="search" value={q} placeholder="이름 또는 초성" onChange={e => {
        search(e.target.value);
        pick('');
      }} /></label>
    <div className="loggrid">
      {candidates.map(c => <button type="button" key={c.id} aria-pressed={id === c.id} onClick={() => pick(c.id)}>
        <img alt="" src={asset('c/' + c.id)} />
        {c.n}
      </button>)}
      {!candidates.length && <p>검색 결과가 없어요.</p>}
    </div>
    <div className="outcomes">
      {[true, false].map(w => <button type="button" className="subaction" aria-pressed={win === w} key={String(w)} onClick={() => choose(w)}>
        {w ? '승리' : '패배'}
      </button>)}
    </div>
    <div>
      <small>킬 / 데스 / 어시스트는 선택이에요. 입력하려면 세 칸을 모두 채워 주세요.</small>
      <div className="outcomes">
        {['킬', '데스', '어시스트'].map((label, i) => <label key={i}>
          {label}
          <input type="text" inputMode="numeric" pattern="[0-9]{1,3}" maxLength={3} value={stats[i]} onChange={e => change(stats.map((s, j) => j === i ? e.target.value : s))} />
        </label>)}
      </div>
    </div>
    <button className="action" disabled={!id || win === undefined || !ready || !day}>한 판 저장하기</button>
  </form>;
}
