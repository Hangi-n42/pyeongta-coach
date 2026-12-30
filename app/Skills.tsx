import { sprite } from '../lib/data';
import CoachAside from "./CoachAside";
import { useRef, useState } from "react";
import { ChevronDown, CirclePlay, ExternalLink, X, BookOpen, Target } from "lucide-react";
type Skill = {
  key: string;
  name: string;
  easy: string;
  detail: string;
  cd?: string;
  mana?: string;
  tip?: string;
  sprite: string;
  x: number;
  y: number;
  sources: string[];
  poster?: string;
};
type Guide = {
  slug: string;
  skills: Skill[];
  combos: [keys: string[], tip: string, when: string][];
  ref?: string;
};
function Demo({
  skill,
  link
}: {
  skill: Skill;
  link: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [speed, setSpeed] = useState(1);
  const [failed, fail] = useState(false);
  const [waiting, wait] = useState(true);
  return <div className="skillMovie">
    {!failed && <video ref={ref} autoPlay muted playsInline controls loop poster={skill.poster} aria-label={skill.name + " 공식 스킬 시연"} onError={() => fail(true)} onLoadedData={() => wait(false)} onRateChange={e => setSpeed(e.currentTarget.playbackRate)}>
      {skill.sources.map((src, i) => <source key={src} onError={() => {
        if (i === skill.sources.length - 1) fail(true);
      }} src={src} type={src.endsWith("mp4") ? "video/mp4" : "video/webm"} />)}
    </video>}
    {failed ? <p role="status">이 브라우저에서 영상을 불러오지 못했어요. 아래 공식 페이지에서 확인해 주세요.</p> : waiting && <p role="status">공식 영상을 불러오는 중…</p>}
    <div className="clipTools">
      {!failed && <div role="group" aria-label="재생 속도">
        {[0.5, 0.75, 1].map(n => <button key={n} aria-pressed={speed === n} onClick={() => {
          if (ref.current) ref.current.playbackRate = n;
        }}>{n}×</button>)}
      </div>}
      <a className="link" href={link} target="_blank" rel="noreferrer">라이엇 공식 페이지 <ExternalLink /></a>
    </div>
  </div>;
}
export default function Skills({
  id
}: {
  id: string;
}) {
  const data = window.COACH_DATA['skills/' + id] as Guide;
  const [index, select] = useState(0);
  const [detail, expand] = useState(false);
  const [video, show] = useState(false);
  const s = data.skills[index];
  const official = 'https://www.leagueoflegends.com/ko-kr/champions/' + data.slug + '/';
  return <section id="skills" className="panel skills" aria-label="스킬 가이드">
    <div className="skillTop">
      <div>
        <h3><BookOpen /> 스킬 한눈에 보기</h3>
        <div className="skillKeys" role="group" aria-label="스킬 선택">
          {data.skills.map((t, i) => <button key={t.key} title={t.name} aria-pressed={index === i} aria-label={(i ? t.key : "P 패시브") + " " + t.name} onClick={() => {
            if (i !== index) {
              select(i);
              expand(false);
              if (!t.sources.length) show(false);
            }
          }}>
            <span aria-hidden style={{
              backgroundImage: sprite(t.sprite),
              backgroundPosition: '-' + t.x + 'px -' + t.y + 'px'
            }} />
            <b>
              {t.key}
            </b>
          </button>)}
        </div>
      </div>
      <div className="skillCopy">
        <div aria-live="polite">
          <h4>
            <b>
              {index ? s.key : "패시브"}
            </b>
            {s.name}
          </h4>
          <p>{s.easy}.</p>
          <CoachAside id={id} skill={s.key} />
        </div>
        <div className="skillActions">
          <button className="link" aria-expanded={detail} onClick={() => expand(!detail)}>
            {detail ? '자세한 설명 접기' : '자세히 보기'}
            <ChevronDown style={{
              transform: detail ? 'rotate(180deg)' : ''
            }} />
          </button>
          {!s.sources.length ? <small>공식 영상 없음</small> : <button className="subaction" aria-expanded={video} onClick={() => show(!video)}>
            {video ? <X /> : <CirclePlay />}
            {video ? '영상 닫기' : '영상 보기'}
          </button>}
        </div>
      </div>
    </div>
    {(detail || video) && <div className="skillMore">
      {detail && <div className="skillDetail">
        <strong>{s.name} · 세부 효과</strong>
        <p>
          {s.detail}
        </p>
        {(s.cd || s.mana) && <div className="skillStats">
          {s.cd && <span>기본 재사용 대기시간 <b>{s.cd.split('/').join(' / ')}초</b></span>}
          {s.mana && <span>마나 소모 <b>
              {s.mana.split('/').join(' / ')}
            </b></span>}
        </div>}
        {s.tip && <p className="skillTip"><b>한타 팁</b> {s.tip}</p>}
        <small>라이엇 Data Dragon 16.24.1 기준 · 여러 수치는 스킬 레벨 순서예요. 증바람 밸런스 조정, 증강, 아이템에 따라 실제 효과가 달라질 수 있어요.</small>
      </div>}
      {video && <Demo key={s.key} skill={s} link={official} />}
    </div>}
    <details className="combos">
      <summary>
        <span>스킬 콤보와 팁 <b>
            {data.combos.length}
          </b></span>
        <ChevronDown size={19} />
      </summary>
      <div className="comboGrid">
        {data.combos.map(([keys, advice, when], j) => <article key={j}>
          <strong className="comboWhen">
            <Target size={16} aria-hidden="true" />
            {when}
          </strong>
          <div className="comboKeys">
            {keys.map((key, i) => <span key={i}>
              {i > 0 && <i aria-hidden>›</i>}
              <kbd>
                {key === '평' ? '평타' : key === '자기R' ? '자신 R' : key}
              </kbd>
            </span>)}
          </div>
          <p>
            {advice}
          </p>
        </article>)}
      </div>
      <div className="comboRefs">
        <small>왼쪽부터 순서대로 · 같은 키는 재사용하거나 대기시간이 끝나면 눌러요.</small>
        <a href={official} target="_blank" rel="noreferrer">공식 스킬 <ExternalLink size={14} /></a>
        {data.ref && <a href={data.ref} target="_blank" rel="noreferrer">참고 콤보 <ExternalLink size={14} /></a>}
      </div>
    </details>
  </section>;
}
