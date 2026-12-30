import { useState } from 'react';
import { LockKeyhole, Sparkles, Check, Shirt } from 'lucide-react';
import { prizes, collection } from '../lib/training';
import { stage, looks } from '../lib/progress';
const designs: Record<string, React.ReactNode> = {
  sprout: <g stroke="#15233f" strokeWidth="6" fill="#95e645">
    <path d="M144 69Q144 30 132 27" fill="none" />
    <path d="M144 46C84 51 89-17 144 46M144 44C157 0 222 28 144 44" />
    <path d="M177 21l3-11m6 17 10-7" stroke="#ffc126" />
  </g>,
  mustache: <path stroke="#251c29" strokeWidth="4" fill="#794125" d="M145 158Q129 146 113 161Q92 178 76 151C64 184 112 208 145 177C178 208 226 184 214 151Q198 178 177 161Q161 146 145 158Z" />,
  glasses: <g fill="#172443" stroke="#101731" strokeWidth="6">
    <path d="M40 129L77 133M215 133L250 127M135 140Q145 132 155 140" fill="none" />
    <path d="M65 127H136Q139 173 101 171Q68 170 65 127M154 127H225Q222 170 189 171Q151 173 154 127" />
    <path stroke="white" d="M81 149l12-12m-3 19 16-16m62 9 12-12m-1 19 16-16" />
  </g>,
  scarf: <g fill="#f75356" stroke="#1a213f" strokeWidth="6">
    <path d="M177 216Q188 266 239 258L226 240L245 227Q209 234 195 207Z" />
    <path d="M54 193Q145 221 227 193L218 217Q144 243 65 218Z" />
    <path d="M81 209l28 5" stroke="#fff0dd" />
  </g>,
  hat: <g fill="#273462" stroke="#101836" strokeWidth="5" transform="rotate(7 145 55)">
    <path d="M90 50v34Q138 64 202 79V53Z" />
    <path d="M42 45L132 15L150 23L160 17L241 46L144 73Z" />
    <path d="M146 44L215 48V92" fill="none" stroke="#ffc938" />
    <path d="M207 104l7-24 12 24Z" fill="#ffc938" />
  </g>,
  crown: <g transform="rotate(-14 143 46)" stroke="#131938" strokeWidth="6" fill="#ffd33d">
    <path d="M88 36l32 11 23-32 24 31 34-18-9 52Q139 65 98 80Z" />
    {[[88, 35], [143, 15], [202, 28]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" />)}
    <path d="M145 40l10 12-10 10-10-10Z" strokeWidth="3" fill="#ff5b68" />
  </g>,
  ears: <g fill="#fff3db" stroke="#181e3e" strokeWidth="6">
    {[false, true].map(m => <g key={String(m)} transform={m ? 'translate(290 0) scale(-1 1)' : ''}>
      <path d="M41 125Q25 62 48 27Q94 53 106 82Z" />
      <path d="M54 98l-2-43 32 28Z" fill="#ff98af" stroke="none" />
    </g>)}
  </g>,
  claw: <g stroke="#121d3a" strokeWidth="6" fill="#ffcf3f" transform="rotate(20 222 185)">
    <path d="M204 220v-50h37v50Z" fill="#606ba0" />
    <path d="M192 179l-6-38 30-27-8 41 17 14 16-17-5-39 26 27-4 38-31 14Z" />
    <path d="M191 201h61v21h-61Z" />
    <circle cx="224" cy="183" r="9" fill="#6ce6ff" />
  </g>
};
const offsets = [[0, 0], [-20, -6], [0, -22], [-17, -15]];
export function Pet({
  level,
  accessory = '',
  mood = ''
}: {
  level: number;
  accessory?: string;
  mood?: string;
}) {
  const s = stage(level),
    [x, y] = offsets[s],
    top = ['ears', 'crown', 'sprout', 'hat'].includes(accessory);
  return <span role="img" aria-label={[looks[s], prizes.find(p => p[0] === accessory)?.[1], ({
    star: '신남',
    heart: '기쁨',
    tear: '울먹임'
  } as any)[mood]].filter(Boolean).join(' · ')} className={'mong fur' + s}>
    {(designs[accessory] || mood) && <svg className="dogArt" viewBox="0 0 290 290" aria-hidden strokeLinecap="round" strokeLinejoin="round">
      <g transform={'translate(' + x + ' ' + y + ')'}>
        {mood === 'tear' && <g fill="#7edbff" stroke="#15233f" strokeWidth="3">
          <path d="M99 154q-22 38 0 38t0-38M194 157q-22 38 0 38t0-38" />
        </g>}
        {mood === 'heart' && <g fill="#ff8a9b">
          <ellipse cx="92" cy="169" rx="15" ry="8" />
          <ellipse cx="204" cy="170" rx="15" ry="8" />
          <path d="M227 59C196 37 226 17 227 35C240 13 265 39 227 59Z" stroke="#13203b" strokeWidth="4" />
        </g>}
        {mood === 'star' && [99, 194].map(v => <path key={v} transform={'translate(' + v + ' ' + (v === 99 ? 142 : 147) + ')'} d="M0-14L5-5 15-4 8 4 9 13 0 9-9 13-8 4-15-4-5-5Z" fill="#ffd638" stroke="#101735" strokeWidth="4" />)}
        <g transform={top ? 'translate(0 ' + (s === 3 ? -25 : 0) + ')' : ''}>
          {designs[accessory]}
        </g>
      </g>
    </svg>}
  </span>;
}
type Props = {
  level: number;
  owned: ReturnType<typeof collection>;
  current: string;
  change: (n: string) => void;
  celebrate: (v: {
    title: string;
    msg: string;
  }) => void;
};
export function Closet({
  level,
  owned,
  current,
  change,
  celebrate
}: Props) {
  const [preview, set] = useState(current);
  const prize = prizes.find(v => v[0] === preview),
    allowed = !preview || owned.items.includes(preview);
  return <>
    <section className="panel closet">
      <h3><Shirt />멍코치 옷장 <small>{owned.items.length} / {prizes.length}</small></h3>
      <div className="fitting">
        <div>
          <Pet level={level} accessory={preview} />
          <b>
            {prize?.[1] || '기본 모습'}
          </b>
          {prize && <small>
            {prize[2]}
          </small>}
          <button disabled={!allowed || current === preview} className="action" onClick={() => change(preview)}>
            {!allowed ? '아직 잠김' : current === preview ? '착용 중' : preview ? '착용하기' : '벗기'}
          </button>
        </div>
        <div className="closetGrid">
          {[['', '기본 모습'], ...prizes].map(([id, title]) => <button key={id} aria-pressed={preview === id} onClick={() => set(id)}>
            <Pet level={level} accessory={id} />
            <b>
              {title}
            </b>
            {id === current ? <Check /> : id && !owned.items.includes(id) ? <LockKeyhole /> : null}
          </button>)}
        </div>
      </div>
    </section>
    <section className="panel mystery">
      <h3><Sparkles />숨은 업적 · {owned.secrets.filter(s => s.ok).length} / {owned.secrets.length}</h3>
      <div>
        {owned.secrets.map((s, i) => <button key={i} className={s.ok ? 'unsealed' : ''} disabled={!s.ok} onClick={() => celebrate({
          title: s.title,
          msg: s.detail
        })}>
          {s.ok ? <Sparkles /> : <LockKeyhole />}
          <b>
            {s.ok ? s.title : '???'}
          </b>
          <small>
            {s.ok ? s.detail : '비밀 업적 ' + (i + 1)}
          </small>
        </button>)}
      </div>
    </section>
  </>;
}
