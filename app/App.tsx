import { createRoot } from 'react-dom/client';
import { useState, useEffect } from 'react';
import { Mong } from './Coach';
import Page from './Page';
import { fresh, validate, type Profile } from '../lib/profile';
import { Legal, Restore } from './Storage';
const key = 'pyeongta-coach:v1';
function load() {
  try {
    const raw = localStorage.getItem(key);
    return {
      profile: raw ? validate(JSON.parse(raw)) : null,
      error: ''
    };
  } catch {
    return {
      profile: null,
      error: '저장된 기록을 읽을 수 없어요. 브라우저 저장 권한을 확인하거나 백업을 복원하세요.'
    };
  }
}
function App() {
  const [data, set] = useState(load),
    [name, rename] = useState(''),
    [version, bump] = useState(0);
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === key || !e.key) {
        set(load());
        bump(v => v + 1);
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  function save(profile: Profile | null, reset = false) {
    try {
      if (profile) localStorage.setItem(key, JSON.stringify(profile));else localStorage.removeItem(key);
      if (reset) {
        bump(v => v + 1);
        rename('');
        document.body.style.overflow = '';
        window.scrollTo(0, 0);
      }
      set({
        profile,
        error: ''
      });
      return true;
    } catch {
      alert('저장 공간이나 이용 권한을 확인해 주세요. 변경 사항을 저장하지 못했어요.');
      return false;
    }
  }
  if (data.profile) return <Page key={version} prefs={data.profile} save={save} />;
  return <main className="welcome wrap">
    <section className="hero">
      <div className="intro">
        <span className="tag">증바람 입문 교실</span>
        <h1>평타가 <em>안나가유</em></h1>
        <p>첫 판부터 멍코치와 함께!</p>
      </div>
      <div className="heroDog">
        <Mong level={1} />
      </div>
    </section>
    <form className="panel setup" onSubmit={e => {
      e.preventDefault();
      if (name.trim() && !data.error) save(fresh(name), true);
    }}>
      <h2>뭐라고 불러 줄까?</h2>
      <label>닉네임 <small>태그는 선택이에요</small>
   <input autoComplete="off" maxLength={32} value={name} onChange={e => rename(e.target.value)} placeholder="예) 한타새싹 또는 한타새싹#KR1" required /></label>
      <button className="action wide" disabled={!name.trim() || !!data.error}>멍코치와 시작하기</button>
      <p>닉네임은 이 브라우저에서 쓸 이름이에요. 자동 전적 조회 없이 공략을 바로 보고, 경기 후 챔피언과 승패를 남기면 성장 기록이 쌓여요.</p>
      <small>한 브라우저에 한 명만 저장해요. 기기를 바꾸거나 사이트 데이터를 지우기 전에 백업하세요.</small>
      {data.error && <p role="alert">
        {data.error}
      </p>}
      <Restore save={save} />
    </form>
    <Legal />
  </main>;
}
createRoot(document.getElementById('root')!).render(<App />);
