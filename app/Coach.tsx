import { asset } from '../lib/data';
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { gates, looks, titles, thresholds, stage, growth } from '../lib/progress';
import { Pet as Mong } from './Closet';
export { Mong };
export function Classroom({
  level,
  xp,
  open,
  text,
  champ,
  guide,
  wear
}: {
  wear: number;
  champ: {
    id: string;
    n: string;
  };
  guide: () => void;
  level: number;
  xp: number;
  open: () => void;
  text: string;
}) {
  const next = thresholds[gates[stage(level) + 1] - 1],
    begin = thresholds[gates[stage(level)] - 1];
  return <section className="classroom">
    <button className="teacher" onClick={guide} aria-label={champ.n + ' 공략 보기'}>
      <img className="face" src={asset('c/' + champ.id)} alt="" />
    </button>
    <div className="speech">
      <h3>포로의 성장교실 <span>Lv. {level} {titles[stage(wear)]}</span></h3>
      <p>
        {text}
      </p>
    </div>
    <button className="learn" onClick={open} aria-label="멍코치 성장 단계 보기">
      <span>
        {next ? '다음 모습까지 ' + (next - xp) + ' XP' : '최종 모습 달성!'}
        <ChevronRight size={17} />
      </span>
      <progress aria-label="다음 모습까지 경험치" value={next ? xp - begin : 100} max={next ? next - begin : 100} />
    </button>
  </section>;
}
export function Wardrobe({
  stats,
  wear,
  equip
}: {
  stats: ReturnType<typeof growth>;
  wear: number;
  equip: (n: number) => void;
}) {
  const {
    days,
    level,
    xp,
    base,
    end,
    records,
    left,
    target
  } = stats;
  const [pick, select] = useState<number | null>(null);
  const now = stage(level),
    s = pick ?? stage(wear);
  return <>
    <section className="panel level">
      <Mong level={wear} />
      <div>
        <h2>Lv. {level} · {titles[stage(wear)]}</h2>
        <progress aria-label="레벨 진행도" max={end ? end - base : 1} value={end ? xp - base : 1} />
        <p>누적 {xp} XP · {end ? '레벨 업까지 ' + (end - xp) + ' XP' : '최고 레벨 달성!'}</p>
      </div>
    </section>
    <section className="panel wardrobe">
      <h3>포로의 성장교실 · 멍코치 성장 앨범</h3>
      <p>
        {target ? <><b>{looks[now + 1]}까지 {target - xp} XP</b> · 신기록 보너스 없이 미션 {left}일 더</> : '모든 모습과 칭호를 모았어요!'}
      </p>
      <div className="lookbook">
        {gates.map((gate, i) => <button key={i} onClick={() => select(i)} aria-pressed={s === i}>
          <Mong level={gate} />
          <b>Lv. {gate}</b>
          <small>
            {i === stage(wear) ? '착용 중' : gate > level ? '미리 보기' : '보유'}
          </small>
        </button>)}
      </div>
      <div className="outfit">
        <div><strong>
            {looks[s]}
          </strong> · {titles[s]}<p>
            {s > now ? '누적 ' + thresholds[gates[s] - 1] + ' XP에 열려요.' : s === stage(wear) ? '홈에 표시하는 모습과 칭호예요.' : '다시 착용해도 레벨은 유지돼요.'}
          </p></div>
        {s <= now && s !== stage(wear) && <button className="subaction" onClick={() => equip(gates[s])}>착용하기</button>}
      </div>
      <div className="stamps">
        <b>훈련 {days}일 · 신기록 보너스 {records}회</b>
        <div>
          {Array.from({
            length: 7
          }, (_, i) => <span key={i} className={i < (days % 7 || +!!days * 7) ? 'stamped' : ''}>
            {i + 1}
          </span>)}
        </div>
        <p>
          {days && days % 7 === 0 ? '일곱 칸 완성! 20 XP를 받았어요.' : 7 - days % 7 + '일 더 훈련하면 보너스 20 XP!'}
        </p>
      </div>
      <p className="muted">하루 첫 미션 +10 XP · 훈련 7일마다 +20 XP · 미션 완료 시 그날 이전 최고 어시스트를 넘었다면 +5 XP. 하루 쉬어도 누적돼요.</p>
    </section>
  </>;
}
