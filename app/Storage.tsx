import { useState } from 'react';
import { validate, today, type Profile } from '../lib/profile';
export type Save = (p: Profile | null, reset?: boolean) => boolean;
export function Legal() {
  return <footer className="legal">
  <a rel="noreferrer" target="_blank" href="https://github.com/Hangi-n42/pyeongta-coach">GitHub · 소스와 사용법</a> · <a href="./NOTICE.txt">라이선스</a>
  <p>공략 자료 16.24 · 개인 연습용 비공식 도구예요. 실제 게임의 설명과 수치를 먼저 확인하세요.</p>
  <small lang="en">평타가 안나가유 is not endorsed by Riot Games and does not reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.</small>
 </footer>;
}
export function Restore({
  save
}: {
  save: Save;
}) {
  return <label className="restore">백업 가져오기<input type="file" accept=".json,application/json" onChange={async e => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      try {
        if (file.size > 4000000) throw Error();
        const next = validate(JSON.parse(await file.text()));
        if (confirm(next.name + ' · ' + next.games.length + '판을 복원할까요? 기존 기록 전체를 대체해요.')) save(next, true);
      } catch {
        alert('올바른 평타가 안나가유 백업이 아니에요. 기존 기록은 그대로예요.');
      }
    }} /></label>;
}
export function Storage({
  prefs,
  save
}: {
  prefs: Profile;
  save: Save;
}) {
  const [name, set] = useState(prefs.name);
  function download() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(prefs)], {
      type: 'application/json'
    }));
    a.download = 'pyeongta-backup-' + today() + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  return <div className="setup">
    <label>닉네임<input value={name} maxLength={32} onChange={e => set(e.target.value)} /></label>
    <button className="subaction" disabled={!name.trim() || name.trim() === prefs.name} onClick={() => save({
      ...prefs,
      name: name.trim()
    })}>기록 유지하고 이름 변경</button>
    <p>이 브라우저에 한 명의 기록만 보관해요. 자동 동기화는 없어요. 다른 기기로 옮길 때는 백업을 사용하세요. 파일에 닉네임과 경기 기록이 포함돼요.</p>
    <button className="action" onClick={download}>기록 백업하기</button>
    <Restore save={save} />
    <button className="dangerBtn" onClick={() => {
      if (confirm('이 브라우저에 저장한 닉네임, 경기 기록, 훈련과 업적을 모두 삭제하고 다시 시작할까요? 복구하려면 백업이 필요해요.')) save(null, true);
    }}>기록 삭제하고 새로 시작</button>
  </div>;
}
