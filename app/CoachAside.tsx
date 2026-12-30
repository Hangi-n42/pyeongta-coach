const asides: Record<string, {
  intro: string;
  key: string;
  skill: string;
}> = {
  Blitzcrank: {
    intro: '그랩을 신중하게 써다오… 제발.',
    key: 'Q',
    skill: '잠깐… 아무무는 걸어오게 두렴.'
  },
  Alistar: {
    intro: '다 잡은 적을 W로 방생하지 말아다오…',
    key: 'W',
    skill: '들이받을 땐 닿기 직전에 Q란다. 우리 딜러를 물었을 땐 멀리 보내 줘도 좋고.'
  },
  Braum: {
    intro: '방패는 스킬이 날아오는 쪽으로… 멍코치는 네 등 뒤에 있단다.',
    key: 'E',
    skill: '우리 딜러 앞에 서서 화살이 오는 쪽을 보렴. 딜러랑 눈을 맞출 때가 아니란다…'
  },
  Ahri: {
    intro: '아리야… 궁이 세 번이라고 세 번 다 앞으로 갈 필요는 없단다.',
    key: 'R',
    skill: '적 코앞까지 붙지 말고 옆으로 슝! 나는 때리고 상대는 못 때리는 거리에서 스킬을 돌려다오.'
  }
};
export default function CoachAside({
  id,
  skill
}: {
  id: string;
  skill?: string;
}) {
  const line = asides[id];
  if (!line || skill !== undefined && skill !== line.key) return null;
  return <small className="grab">멍코치 ㅣ {skill === undefined ? line.intro : line.skill}</small>;
}
