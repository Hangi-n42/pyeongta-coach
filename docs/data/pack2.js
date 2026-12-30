Object.assign(window.COACH_DATA ||= {}, {
 "skills/Illaoi": {
  "slug": "illaoi",
  "skills": [
   {
    "key": "P",
    "name": "고대신의 예언자",
    "easy": "주변 벽에 주기적으로 촉수가 자라요",
    "detail": "일라오이와 그녀의 숙주는 근처의 통과할 수 없는 지형에 촉수를 소환합니다. 촉수는 영혼과 숙주, 그리고 혹독한 가르침 스킬의 희생양을 공격합니다. 촉수에게 맞는 적들은 물리 피해를 입습니다.",
    "sprite": "passive1.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_P1.jpg"
   },
   {
    "key": "Q",
    "name": "촉수 강타",
    "easy": "앞으로 긴 촉수를 내리쳐요",
    "detail": "촉수의 피해량이 증가합니다. 사용 시 일라오이가 촉수로 내리쳐 물리 피해를 입힙니다.",
    "sprite": "spell5.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_Q1.jpg",
    "cd": "10/9/8/7/6",
    "mana": "40/45/50/55/60"
   },
   {
    "key": "W",
    "name": "혹독한 가르침",
    "easy": "적을 찍으면 가까운 촉수도 함께 공격해요",
    "detail": "일라오이가 대상으로 도약해 물리 피해를 입히며, 근처의 촉수 또한 대상을 공격합니다.",
    "sprite": "spell5.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_W1.jpg",
    "cd": "4",
    "mana": "30"
   },
   {
    "key": "E",
    "name": "영혼의 시험",
    "easy": "영혼을 당겨 때리면 본체도 피해를 받아요",
    "detail": "일라오이가 적의 몸에서 영혼을 분리해 자신의 앞에 서게 만듭니다. 영혼은 자신이 입는 피해량의 일부를 원래의 대상에게 돌려줍니다. 대상이 처치되거나 영혼에서 너무 멀어지면, 대상은 숙주가 되어 촉수를 소환하기 시작합니다.",
    "sprite": "spell5.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_E1.jpg",
    "cd": "16/15/14/13/12",
    "mana": "35/40/45/50/55"
   },
   {
    "key": "R",
    "name": "믿음의 도약",
    "easy": "주변 적을 찍고 맞힌 만큼 촉수를 불러요",
    "detail": "일라오이가 자신의 성상을 바닥에 내리쳐 근처 적들에게 물리 피해를 입힙니다. 피해를 입는 적 챔피언 한 명당 하나의 촉수가 소환됩니다.",
    "sprite": "spell5.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0420/ability_0420_R1.jpg",
    "cd": "120/95/70",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q"
    ],
    "영혼을 뽑아 본체와 한 줄에 놓일 때 둘 다 내려쳐요.",
    "영혼과 본체를 동시에 때릴 때"
   ],
   [
    [
     "E",
     "R",
     "W"
    ],
    "적과 영혼이 모두 가까울 때 궁을 쓰고 W로 촉수를 움직여요.",
    "적 여러 명이 내게 달라붙었을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/illaoi/combos"
 },
 "skills/Irelia": {
  "slug": "irelia",
  "skills": [
   {
    "key": "P",
    "name": "아이오니아의 열정",
    "easy": "스킬을 맞힐수록 평타가 빨라지고 강해져요",
    "detail": "이렐리아의 스킬이 적에게 적중하면 중첩이 쌓이며, 중첩에 따라 추가 공격 속도가 적용됩니다. 최대 중첩이 쌓이면 적중 시 피해도 증가합니다.",
    "sprite": "passive1.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_P1.jpg"
   },
   {
    "key": "Q",
    "name": "칼날 쇄도",
    "easy": "표식 있는 적이나 막타를 노리면 바로 다시 돌진해요",
    "detail": "이렐리아가 돌진해 대상을 공격하고 체력을 회복합니다. 대상에게 표식이 있거나 칼날 쇄도로 적을 처치하면 칼날 쇄도의 재사용 대기시간이 초기화됩니다.",
    "sprite": "spell5.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_Q1.jpg",
    "cd": "10/9/8/7/6",
    "mana": "15"
   },
   {
    "key": "W",
    "name": "저항의 춤",
    "easy": "버튼을 누르며 공격을 버틴 뒤 앞을 베어요",
    "detail": "이렐리아가 칼날에 힘을 충전한 뒤 공격합니다. 충전 중에는 이렐리아가 받는 물리 피해량이 감소하며 충전을 오래 할수록 공격이 강력해집니다.",
    "sprite": "spell5.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_W1.jpg",
    "cd": "20/18/16/14/12",
    "mana": "70/75/80/85/90"
   },
   {
    "key": "E",
    "name": "쌍검협무",
    "easy": "두 칼날 사이의 적을 기절시키고 표시해요",
    "detail": "이렐리아가 칼날 두 개를 던진 후 두 칼날이 서로를 향해 날아갑니다. 날아가는 칼날에 맞은 적은 피해를 입으며 기절한 뒤 표식이 생깁니다.",
    "sprite": "spell5.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_E1.jpg",
    "cd": "16/14.5/13/11.5/10",
    "mana": "50"
   },
   {
    "key": "R",
    "name": "선봉진격검",
    "easy": "칼날을 던져 적에게 표식을 남기고 퇴로를 좁혀요",
    "detail": "이렐리아가 칼날 다발을 발사합니다. 적 챔피언에게 적중하면 칼날 다발이 넓게 펼쳐지며 이때 칼날에 적중한 모든 적에게 피해를 주고 표식을 남깁니다. 또한 칼날이 형성한 결계를 적이 통과하면 피해를 입고 둔화됩니다.",
    "sprite": "spell5.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0039/ability_0039_R1.jpg",
    "cd": "125/105/85",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "E",
     "Q",
     "평",
     "Q"
    ],
    "양쪽에서 검을 맞혀 표식을 달고 첫 돌진 뒤 평타를 섞어요.",
    "한 명을 기절시키고 따라붙을 때"
   ],
   [
    [
     "R",
     "Q",
     "E",
     "E",
     "Q"
    ],
    "궁 표식을 먼저 돌진으로 쓰고 새 표식을 붙여 또 들어가요.",
    "한타에서 적진 깊이 파고들 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/irelia/combos"
 },
 "skills/Ivern": {
  "slug": "ivern",
  "skills": [
   {
    "key": "P",
    "name": "숲의 친구",
    "easy": "정글 몬스터를 풀어주는 능력이라 칼바람에선 쓸 곳이 적어요",
    "detail": "아이번은 에픽 몬스터를 제외한 몬스터와는 서로 공격할 수 없지만, 대신 정글 캠프에 마법의 덤불을 심을 수 있습니다. 덤불은 시간이 지나면서 점점 자라나고, 완전히 자라난 후 클릭하면 몬스터가 풀려나며 아이번은 골드와 경험치를 얻게 됩니다.",
    "sprite": "passive1.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_P1.jpg"
   },
   {
    "key": "Q",
    "name": "덩굴뿌리",
    "easy": "적을 묶고 아군이 그 적에게 달려들 수 있게 해요",
    "detail": "아이번이 덩굴뿌리를 던져 적중한 적을 속박하고 피해를 입힙니다. 아군은 속박된 대상에게 돌진할 수 있습니다.",
    "sprite": "spell5.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_Q1.jpg",
    "cd": "14/13/12/11/10",
    "mana": "60"
   },
   {
    "key": "W",
    "name": "수풀 가꾸기",
    "easy": "수풀을 심고 그 안에서 아군과 더 강하게 때려요",
    "detail": "아이번과 주변 아군이 수풀 속에 있으면 기본 공격 시 추가 마법 피해를 입힙니다. 이 스킬을 사용하면 수풀을 심을 수 있습니다.",
    "sprite": "spell5.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_W1.jpg",
    "mana": "30"
   },
   {
    "key": "E",
    "name": "보호의 씨앗",
    "easy": "아군에게 잠시 후 터지는 보호막을 줘요",
    "detail": "아이번이 아군에게 보호막을 씌웁니다. 보호막은 잠시 후 폭발하며 적에게 피해를 입히고 둔화시킵니다. 적중한 적이 없으면 보호막이 재생성됩니다.",
    "sprite": "spell5.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_E1.jpg",
    "cd": "11/10/9/8/7",
    "mana": "70"
   },
   {
    "key": "R",
    "name": "데이지!",
    "easy": "데이지를 불러 앞에서 함께 싸우게 해요",
    "detail": "아이번이 파수꾼 친구 데이지를 소환해 함께 싸우도록 합니다. 다시 사용하면 데이지에게 공격 또는 이동을 지시합니다.",
    "sprite": "spell5.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0427/ability_0427_R1.jpg",
    "cd": "140/130/120",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "E",
     "Q"
    ],
    "적을 묶고 나에게 보호막을 씌운 뒤 다시 Q로 붙어 폭발시켜요.",
    "묶은 적에게 직접 들어갈 때"
   ],
   [
    [
     "R",
     "E",
     "Q"
    ],
    "데이지에게 보호막을 주고 적을 묶어 데이지가 붙어 있게 해요.",
    "데이지를 앞세워 추격할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/ivern/combos"
 },
 "skills/Janna": {
  "slug": "janna",
  "skills": [
   {
    "key": "P",
    "name": "순풍",
    "easy": "나를 향해 오는 아군이 더 빨리 움직여요",
    "detail": "아군이 잔나를 향해 움직일 때 이동 속도가 증가합니다. 잔나가 적중 시 및 서풍으로 추가 이동 속도의 일정 비율만큼 추가 마법 피해를 입힙니다.",
    "sprite": "passive1.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_P1.jpg"
   },
   {
    "key": "Q",
    "name": "울부짖는 돌풍",
    "easy": "회오리를 준비했다 날려 달려오는 적을 띄워요",
    "detail": "잔나가 기압과 온도를 국지적으로 변경하여 시간이 지나면 점점 커지는 작은 폭풍을 생성합니다. 스킬을 다시 사용하면 폭풍을 날려보낼 수 있습니다. 폭풍은 스킬을 사용한 방향으로 날아가며, 경로에 있는 적들에게 피해를 입히고 공중으로 띄워 올립니다.",
    "sprite": "spell5.png",
    "x": 0,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_Q1.jpg",
    "cd": "14",
    "mana": "90/95/100/105/110"
   },
   {
    "key": "W",
    "name": "서풍",
    "easy": "적 한 명을 느리게 해요",
    "detail": "잔나가 기본 지속 효과로 정령을 소환하여 이동 속도를 높이고 다른 유닛 사이로 지나갈 수 있게 됩니다. 스킬을 활성화할 경우 적에게 피해를 입히고 이동 속도를 늦출 수 있습니다.",
    "sprite": "spell5.png",
    "x": 48,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_W1.jpg",
    "cd": "8/7.5/7/6.5/6",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "E",
    "name": "폭풍의 눈",
    "easy": "아군이나 포탑을 보호하고 공격력을 올려요",
    "detail": "잔나가 방어용 광풍을 만들어 아군 챔피언이나 포탑을 공격에서 보호하고 공격력을 높여줍니다.",
    "sprite": "spell5.png",
    "x": 96,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_E1.jpg",
    "cd": "16/15/14/13/12",
    "mana": "70/75/80/85/90"
   },
   {
    "key": "R",
    "name": "계절풍",
    "easy": "주변 적을 밀어내고 가만히 있으면 아군을 회복시켜요",
    "detail": "잔나가 자신을 마법의 폭풍으로 둘러싸며 적을 뒤로 밀어냅니다. 폭풍이 잦아들면 능력의 효과가 끝날 때까지 부드러운 바람이 아군을 치료합니다.",
    "sprite": "spell5.png",
    "x": 144,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0040/ability_0040_R1.jpg",
    "cd": "130/115/100",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "Q",
     "W"
    ],
    "적이 뛰어들 때 회오리를 바로 날리고 착지 뒤 둔화로 떼어내요.",
    "한 명이 아군에게 뛰어들 때"
   ],
   [
    [
     "E",
     "R"
    ],
    "아군에게 보호막을 주고 그 근처에서 밀쳐낸 뒤 안전하면 계속 회복해요.",
    "적 여럿을 밀어내고 아군을 살릴 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/janna/combos"
 },
 "skills/JarvanIV": {
  "slug": "jarvaniv",
  "skills": [
   {
    "key": "P",
    "name": "전장의 군가",
    "easy": "적마다 첫 평타가 더 아파요",
    "detail": "자르반의 첫 기본 공격이 적의 현재 체력에 비례하여 추가 물리 피해를 입힙니다. 이 효과에 이미 당한 적은 몇 초 동안 이 효과로 인한 피해를 다시 받지 않습니다.",
    "sprite": "passive1.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_P1.jpg"
   },
   {
    "key": "Q",
    "name": "용의 일격",
    "easy": "창을 뻗어 방어력을 깎고 깃발에 닿으면 날아가요",
    "detail": "자르반 4세가 창을 길게 늘여 창에 맞는 적에게 물리 피해를 입히고 방어력을 낮춥니다. 또한 이 스킬을 데마시아의 깃발에게 사용하면 자르반이 깃발 쪽으로 이동하며, 그 과정에서 부딪히는 적들을 모두 공중에 띄웁니다.",
    "sprite": "spell5.png",
    "x": 192,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_Q1.jpg",
    "cd": "10/9/8/7/6",
    "mana": "45/50/55/60/65"
   },
   {
    "key": "W",
    "name": "황금빛 방패",
    "easy": "주변 적을 늦추고 보호막을 얻어요",
    "detail": "자르반 4세가 데마시아의 고대 왕들의 힘을 빌려 피해를 흡수하는 보호막을 소환하고 주변 적의 이동 속도를 늦춥니다.",
    "sprite": "spell5.png",
    "x": 240,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_W1.jpg",
    "cd": "9",
    "mana": "30"
   },
   {
    "key": "E",
    "name": "데마시아의 깃발",
    "easy": "깃발을 꽂아 근처 아군이 더 빨리 때리게 해요",
    "detail": "데마시아의 긍지를 품은 자르반 4세의 공격 속도가 상승합니다. 데마시아의 깃발을 사용하면 자르반 4세가 데마시아의 깃발을 꽂아 마법 피해를 가하며, 주변 아군 챔피언의 공격 속도를 올려 줍니다.",
    "sprite": "spell5.png",
    "x": 288,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_E1.jpg",
    "cd": "12/11.5/11/10.5/10",
    "mana": "55"
   },
   {
    "key": "R",
    "name": "대격변",
    "easy": "한 명을 찍고 벽을 세워요. 다시 누르면 없애요",
    "detail": "자르반 4세가 적을 향해 엄청난 기세로 뛰어들어 주변 지역을 투기장으로 만들어버립니다. 착지하는 순간 주위 적들에게 피해를 입힙니다.",
    "sprite": "spell5.png",
    "x": 336,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0059/ability_0059_R1.jpg",
    "cd": "120/105/90",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "평"
    ],
    "적 뒤에 깃발을 꽂고 그쪽으로 창을 뻗어 적을 띄워요.",
    "직선상에 선 적을 띄우며 진입할 때"
   ],
   [
    [
     "R",
     "W",
     "E",
     "Q"
    ],
    "궁 안에서 늦춘 뒤 적이 넘어가면 깃발로 따라가거나 탈출해요.",
    "적을 가두고 이동기를 남겨둘 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/jarvaniv/combos"
 },
 "skills/Jax": {
  "slug": "jax",
  "skills": [
   {
    "key": "P",
    "name": "가차없는 맹공",
    "easy": "계속 때릴수록 평타가 빨라져요",
    "detail": "잭스가 연속해서 기본 공격을 가하면 공격 속도가 상승합니다.",
    "sprite": "passive1.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_P1.jpg"
   },
   {
    "key": "Q",
    "name": "도약 공격",
    "easy": "적이나 아군에게 뛰어가요",
    "detail": "잭스가 목표 유닛을 향해 뛰어오릅니다. 대상이 적일 경우 무기로 내려칩니다.",
    "sprite": "spell5.png",
    "x": 384,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_Q1.jpg",
    "cd": "8/7.5/7/6.5/6",
    "mana": "50"
   },
   {
    "key": "W",
    "name": "무기 강화",
    "easy": "다음 공격을 더 강하게 때려요",
    "detail": "잭스가 무기에 힘을 모아 다음 번 적을 공격할 때 강력한 추가 피해를 입힙니다.",
    "sprite": "spell5.png",
    "x": 432,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_W1.jpg",
    "cd": "7/6/5/4/3",
    "mana": "30"
   },
   {
    "key": "E",
    "name": "반격",
    "easy": "평타를 피하다가 주변 적을 기절시켜요",
    "detail": "잭스가 뛰어난 전투 실력으로 짧은 시간동안 적의 공격을 모두 피할 수 있게 됩니다. 공격을 피한 뒤에는 재빨리 반격해 주변의 적을 모두 기절시킵니다.",
    "sprite": "spell6.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_E1.jpg",
    "cd": "17/15/13/11/9",
    "mana": "50/60/70/80/90"
   },
   {
    "key": "R",
    "name": "무기의 달인",
    "easy": "주변을 치고 단단해져요. 평타에도 추가 피해가 붙어요",
    "detail": "매 세 번째 연속 공격마다 추가 마법 피해를 줍니다. 또 잭스는 이 스킬을 통해 자신의 주변에 피해를 입히고 결의를 다져, 잠깐 동안 방어력과 마법 저항력이 상승합니다.",
    "sprite": "spell6.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0024/ability_0024_R1.jpg",
    "cd": "110/100/90",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "E",
     "평",
     "W"
    ],
    "회피를 먼저 켜고 뛰어들어 기절시킨 다음 평타 직후 W를 써요.",
    "평타 위주의 적에게 먼저 뛰어들 때"
   ],
   [
    [
     "평",
     "W",
     "평",
     "Q"
    ],
    "근접전에서는 Q를 남겨 도망가는 적이나 빠질 아군에게 써요.",
    "이미 붙어서 싸우고 있을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/jax/combos"
 },
 "skills/Jayce": {
  "slug": "jayce",
  "skills": [
   {
    "key": "P",
    "name": "마법공학 축전기",
    "easy": "무기를 바꾸면 잠깐 빨라져요",
    "detail": "제이스가 무기를 바꾸면 잠시 동안 이동 속도가 증가합니다.",
    "sprite": "passive1.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_P1.jpg"
   },
   {
    "key": "Q",
    "name": "하늘로! / 전격 폭발",
    "easy": "망치는 뛰어들고 대포는 멀리서 쏴요",
    "detail": "해머 사용 시: 공중으로 도약해 적들에게 물리 피해를 입히고 이동 속도를 감소시킵니다. 캐논 사용 시: 적을 맞히거나 사거리 끝에 닿으면 폭발하는 전기 구체를 발사해 맞은 적 모두에게 물리 피해를 입힙니다.",
    "sprite": "spell6.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_Q1.jpg"
   },
   {
    "key": "W",
    "name": "전류 역장 / 초전하",
    "easy": "망치는 주위를 지지고 대포는 세 발을 빠르게 쏴요",
    "detail": "해머 사용 시: 기본 지속 효과: 매 공격 시마다 마나가 회복됩니다. 사용 시: 몇 초 동안 주위 적에게 피해를 입히는 전류 역장을 생성합니다. 캐논 사용 시: 동력이 대폭 증가하여 다음 몇 차례의 공격에 대한 공격 속도가 최대로 증가합니다.",
    "sprite": "spell6.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_W1.jpg"
   },
   {
    "key": "E",
    "name": "천둥 강타 / 가속 관문",
    "easy": "망치는 적을 밀고 대포는 탄환을 강화하는 문을 열어요",
    "detail": "해머 사용 시: 적에게 마법 피해를 가하고 짧은 거리 만큼 뒤로 밀쳐냅니다. 캐논 사용 시: 가속 관문을 열어, 이 관문을 통과하는 모든 아군 챔피언의 이동 속도를 증가시킵니다. 이 관문을 통해 전격 폭발을 발사할 경우 전기 구체의 이동 속도와 사거리가 증가하며, 피해량 또한 증가합니다.",
    "sprite": "spell6.png",
    "x": 192,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_E1.jpg"
   },
   {
    "key": "R",
    "name": "머큐리 캐논 / 머큐리 해머",
    "easy": "망치와 대포를 바꿔 스킬 세 개를 모두 바꿔요",
    "detail": "해머 사용 시: 머큐리 해머를 머큐리 캐논으로 변환하여 새로운 스킬을 사용하며 사거리가 늘어납니다. 변환 후 첫 번째 공격은 적의 방어력과 마법 저항력을 감소시킵니다. 캐논 사용 시: 머큐리 캐논을 머큐리 해머로 변환하여 새로운 스킬을 사용하며 방어력과 마법 저항력이 증가합니다. 변환 후 첫 번째 공격은 추가 마법 피해를 입힙니다.",
    "sprite": "spell6.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0126/ability_0126_R1.jpg"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "E"
    ],
    "대포로 쏘고 곧바로 내 앞에 관문을 놓아 탄환을 가속해요.",
    "멀리서 한 발로 견제할 때"
   ],
   [
    [
     "W",
     "R",
     "Q",
     "평",
     "E"
    ],
    "대포의 빠른 공격을 켜고 망치로 바꿔 붙어요. 적을 끝에 밀어내요.",
    "거리를 좁혀 때리고 밀어낼 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/jayce/combos"
 },
 "skills/Jhin": {
  "slug": "jhin",
  "skills": [
   {
    "key": "P",
    "name": "속삭임",
    "easy": "네 번째 탄은 강한 치명타예요. 쏘고 나면 재장전해요",
    "detail": "'속삭임'이라고 불리는 진의 총은 우월한 살상력을 위해 설계된 정밀 기계입니다. 발사 속도는 고정되어 있으며 총탄은 네 발만 장전됩니다. 네 발째 총탄은 진의 어두운 마법에 물들어 항상 치명타를 입히며 잃은 체력에 비례한 피해를 추가로 입힙니다. 속삭임으로 치명타를 발동시키면, 진의 이동 속도가 잠깐 동안 크게 상승합니다.",
    "sprite": "passive1.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_P1.jpg"
   },
   {
    "key": "Q",
    "name": "춤추는 유탄",
    "easy": "네 번 튀는 수류탄으로 막타를 치면 다음 피해가 커져요",
    "detail": "진이 마법 폭탄을 적에게 던집니다. 최대 네 명의 대상에게 적중하며, 적을 처치할 때마다 피해량이 증가합니다.",
    "sprite": "spell6.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_Q1.jpg",
    "cd": "7/6.5/6/5.5/5",
    "mana": "40/45/50/55/60"
   },
   {
    "key": "W",
    "name": "살상연희",
    "easy": "아군이나 내가 때린 적을 멀리서 묶어요",
    "detail": "진이 지휘봉을 휘두르며 엄청난 사거리를 지닌 한 발의 탄환을 발사합니다. 미니언과 몬스터는 관통하지만 챔피언에 맞으면 정지합니다. 적중한 대상이 좀 전에 연꽃 함정에 걸렸거나 진의 아군 또는 진에게 피해를 입었다면 속박됩니다.",
    "sprite": "spell6.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_W1.jpg",
    "cd": "12",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "E",
    "name": "강제 관람",
    "easy": "밟으면 느려졌다가 터지는 덫을 놔요",
    "detail": "진이 은신 상태에 있다가 밟으면 작동하는 연꽃 함정을 설치합니다. 함정이 작동하면 주위 적을 둔화시킨 후 날카로운 꽃잎들이 폭발하며 피해를 입힙니다. 죽음의 미학 - 진이 적 챔피언을 처치하면 사망한 챔피언 주위에 연꽃 함정이 피어납니다.",
    "sprite": "spell6.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_E1.jpg",
    "mana": "30"
   },
   {
    "key": "R",
    "name": "커튼 콜",
    "easy": "멀리서 네 발을 조준해 쏴요. 마지막이 특히 강해요",
    "detail": "진이 정신 집중을 해 속삭임을 견착식 저격포로 변신시킵니다. 엄청난 사거리에서 4발의 강력한 탄환을 발사하며, 탄환은 미니언과 몬스터는 관통하지만 챔피언에 맞으면 정지합니다. 적중당한 적은 둔화되며 잃은 체력에 비례한 추가 피해를 입습니다. 특별히 완벽하게 세공된 4번째 탄환은 더욱 강력하여 항상 치명타가 적용됩니다.",
    "sprite": "spell6.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0202/ability_0202_R1.jpg",
    "cd": "120/105/90",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "평",
     "Q",
     "평"
    ],
    "세 번째 탄 뒤 수류탄을 쓰고 네 번째 탄으로 마무리해요.",
    "탄창에 두 발이 남았을 때"
   ],
   [
    [
     "E",
     "W",
     "R"
    ],
    "덫을 밟아 표식이 생긴 적을 묶고 안전한 후방에서 궁을 쏴요.",
    "덫을 밟은 적을 멀리서 잡을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/jhin/combos"
 },
 "skills/Jinx": {
  "slug": "jinx",
  "skills": [
   {
    "key": "P",
    "name": "신난다!",
    "easy": "적 처치나 포탑 파괴에 참여하면 폭발적으로 빨라져요",
    "detail": "징크스는 적 챔피언이나 에픽 정글 몬스터 처치에 관여하거나 구조물 파괴를 도우면 이동 속도와 공격 속도가 대폭 상승합니다.",
    "sprite": "passive1.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_P1.jpg",
    "tip": "첫 처치에 관여해 빨라져도 아군의 앞줄을 지나치지 않도록 거리를 확인해요."
   },
   {
    "key": "Q",
    "name": "휘릭휘릭!",
    "easy": "빠른 기관총과 멀리 터지는 로켓을 바꿔요",
    "detail": "징크스는 '빵야빵야' 미니건과 '생선대가리' 로켓 런처 중에서 원하는 것을 선택하여 기본 공격을 변경할 수 있습니다. 미니건으로 공격하면 공격 속도가 상승하고, 로켓 런처로 공격하면 광역 피해를 입히고 사거리가 증가하지만 마나가 소모되고 공격 속도가 느려집니다.",
    "sprite": "spell6.png",
    "x": 0,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_Q1.jpg",
    "mana": "20",
    "tip": "가까운 한 명을 칠 때는 미니건, 멀리 뭉친 적을 칠 때는 로켓으로 바꿔요."
   },
   {
    "key": "W",
    "name": "빠직!",
    "easy": "일직선으로 쏴 적을 느리게 하고 위치를 밝혀요",
    "detail": "징크스가 빠직!으로 전기 충격파를 발사해 처음 적중한 적을 둔화시키고 위치를 드러내며 피해를 입힙니다.",
    "sprite": "spell6.png",
    "x": 48,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_W1.jpg",
    "cd": "8/7/6/5/4",
    "mana": "40/45/50/55/60",
    "tip": "준비 동작이 있으니 아군이 적을 묶은 순간에 맞춰 봐요."
   },
   {
    "key": "E",
    "name": "와작와작 뻥!",
    "easy": "적이 지나가면 발을 묶는 덫 세 개를 던져요",
    "detail": "징크스가 와작와작 지뢰를 일렬로 던지면 5초 후에 폭발하며 주변 적들을 불태웁니다. 와작와작 지뢰는 적 챔피언이 밟으면 물어뜯어 제자리에 묶습니다.",
    "sprite": "spell6.png",
    "x": 96,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_E1.jpg",
    "cd": "24/20.5/17/13.5/10",
    "mana": "90",
    "tip": "적이 도착하기 전에 미리 이동 경로에 깔아요. 물렸다면 내 발밑도 좋아요."
   },
   {
    "key": "R",
    "name": "초강력 초토화 로켓!",
    "easy": "멀리 있는 빈사 상태의 적에게 큰 로켓을 쏴요",
    "detail": "징크스가 맵을 가로지르는 강력한 로켓을 발사합니다. 발사 후 비행 거리에 비례해 로켓의 피해량이 증가합니다. 로켓은 적 챔피언과 충돌하면 폭발하며, 해당 챔피언과 주위의 적에게 잃은 체력에 비례하여 피해를 입힙니다.",
    "sprite": "spell6.png",
    "x": 144,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0222/ability_0222_R1.jpg",
    "cd": "85/65/45",
    "mana": "100",
    "tip": "날아가는 거리와 적이 잃은 체력을 활용해 멀리서 도망가는 적을 노려요."
   }
  ],
  "combos": [
   [
    [
     "평",
     "W",
     "평"
    ],
    "평타가 나간 직후 W를 맞혀 느려진 적을 따라 쏴요.",
    "평타 거리에서 적이 빠지려 할 때"
   ],
   [
    [
     "E",
     "W",
     "R"
    ],
    "아군이 묶은 발밑에 덫을 깔고 멀어지는 적에게 로켓을 날려요.",
    "아군이 묶은 적을 멀리서 마무리할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/jinx/combos"
 },
 "skills/Kaisa": {
  "slug": "kaisa",
  "skills": [
   {
    "key": "P",
    "name": "두 번째 피부",
    "easy": "표식을 여러 번 쌓으면 터지고 장비로 스킬을 강화해요",
    "detail": "카이사는 기본 공격으로 플라즈마 중첩을 쌓아 그에 따른 추가 마법 피해를 입힙니다. 아군의 이동 불가 효과가 적에게 적용됐을 때에도 플라즈마 중첩이 쌓입니다. 살아있는 무기 효과는 카이사가 구입하는 아이템에 따라 스킬을 강화시킵니다.",
    "sprite": "passive1.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_P1.jpg"
   },
   {
    "key": "Q",
    "name": "이케시아 폭우",
    "easy": "주변에 미사일을 쏴요. 적이 하나면 집중돼요",
    "detail": "카이사가 근처 적들을 추격하는 미사일 세례를 퍼붓습니다. 살아있는 무기: 이케시아 폭우가 발사하는 미사일 개수가 증가합니다.",
    "sprite": "spell6.png",
    "x": 192,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_Q1.jpg",
    "cd": "10/9/8/7/6",
    "mana": "55"
   },
   {
    "key": "W",
    "name": "공허추적자",
    "easy": "멀리서 광선을 맞혀 표식을 쌓아요",
    "detail": "카이사가 장거리 광선을 발사하며, 광선에 적중한 적에게 플라즈마 중첩이 쌓입니다. 살아있는 무기: 공허추적자 적중 시 플라즈마 중첩이 추가로 쌓이며 챔피언에게 적중 시 재사용 대기시간이 감소합니다.",
    "sprite": "spell6.png",
    "x": 240,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_W1.jpg",
    "cd": "20/18.5/17/15.5/14",
    "mana": "55/60/65/70/75"
   },
   {
    "key": "E",
    "name": "고속 충전",
    "easy": "잠시 달린 뒤 평타가 빨라져요",
    "detail": "카이사의 이동 속도가 잠시 동안 증가한 뒤 공격 속도가 증가합니다. 살아있는 무기: 고속 충전을 사용하면 잠시 투명 상태가 됩니다.",
    "sprite": "spell6.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_E1.jpg",
    "cd": "16/14.5/13/11.5/10",
    "mana": "30"
   },
   {
    "key": "R",
    "name": "사냥본능",
    "easy": "표식 있는 적 근처로 날아가 보호막을 얻어요",
    "detail": "카이사가 적 챔피언 근처로 돌진합니다.",
    "sprite": "spell6.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0145/ability_0145_R1.jpg",
    "cd": "130/100/70",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "평",
     "Q",
     "평"
    ],
    "미니언과 떨어진 적 옆에서 미사일을 한 명에게 몰아줘요.",
    "주변에 미니언이 없는 적을 칠 때"
   ],
   [
    [
     "W",
     "R",
     "평",
     "Q"
    ],
    "표식을 맞히고 적 앞이 아닌 옆의 안전한 자리로 날아가요.",
    "멀리 있는 적을 아군과 덮칠 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/kaisa/combos"
 },
 "skills/Kalista": {
  "slug": "kalista",
  "skills": [
   {
    "key": "P",
    "name": "전투 태세",
    "easy": "평타를 날릴 때 이동하면 짧게 뛰어요",
    "detail": "칼리스타가 기본 공격이나 꿰뚫는 창의 준비 동작을 하는 동안 이동 명령을 하면, 칼리스타가 기본 공격과 함께 해당 위치로 도약합니다.",
    "sprite": "passive1.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_P1.jpg"
   },
   {
    "key": "Q",
    "name": "꿰뚫는 창",
    "easy": "창을 던져 적을 잡으면 뒤까지 관통해요",
    "detail": "칼리스타가 빠르게 날아가는 창을 던집니다. 적이 처치될 경우 관통해 날아갑니다.",
    "sprite": "spell6.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_Q1.jpg",
    "cd": "9",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "W",
    "name": "감시하는 혼",
    "easy": "정찰하는 영혼을 보내고 계약한 아군과 같은 적을 때려요",
    "detail": "칼리스타와 계약을 맺은 아군이 같은 대상을 공격하면 추가 피해를 입힙니다. 사용 시 혼이 일정한 경로를 순찰하며 자기 앞의 지역을 드러냅니다.",
    "sprite": "spell6.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_W1.jpg"
   },
   {
    "key": "E",
    "name": "뽑아 찢기",
    "easy": "적에게 박아 둔 창을 한꺼번에 뽑아요",
    "detail": "공격 시 대상을 창으로 꿰뚫습니다. 재시전하면 대상에 박힌 창을 뜯어내서 둔화시키며, 주는 피해량이 증가합니다.",
    "sprite": "spell6.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_E1.jpg",
    "mana": "30"
   },
   {
    "key": "R",
    "name": "운명의 부름",
    "easy": "계약한 아군을 당겨 구하고 다시 뛰어들게 해요",
    "detail": "칼리스타가 계약을 맺은 아군을 자신에게로 순간 이동시킵니다. 계약자는 지정한 위치로 돌진하여 적 챔피언을 뒤로 밀어내는 스킬을 사용할 수 있습니다.",
    "sprite": "spell6.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0429/ability_0429_R1.jpg",
    "cd": "160/140/120",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "평",
     "평",
     "Q",
     "E"
    ],
    "창을 모은 뒤 Q가 맞는 순간 뽑아요. 평타마다 옆으로 뛰어요.",
    "옆으로 피하며 한 명을 계속 칠 때"
   ],
   [
    [
     "평",
     "Q",
     "E"
    ],
    "창을 꽂은 미니언을 Q로 처치해 뒤의 적에게 창을 넘겨요.",
    "딸피 미니언 뒤에 적이 있을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/kalista/combos"
 },
 "skills/Karma": {
  "slug": "karma",
  "skills": [
   {
    "key": "P",
    "name": "열정 응집",
    "easy": "적 챔피언에게 스킬을 맞히면 궁이 빨리 돌아와요",
    "detail": "카르마가 스킬로 피해를 입히면 만트라의 재사용 대기시간이 감소합니다.",
    "sprite": "passive1.png",
    "x": 336,
    "y": 96,
    "sources": []
   },
   {
    "key": "Q",
    "name": "내면의 열정",
    "easy": "닿으면 터지는 구슬로 적을 느리게 해요",
    "detail": "카르마가 영적인 에너지의 구체를 전방으로 던져, 적 유닛에게 부딪치면 폭발하며 피해를 입힙니다. 만트라 추가 효과: 만트라가 내면의 열정의 위력을 강화하여, 구체가 폭발한 잠시 후 원형 범위 내에 피해를 가합니다.",
    "sprite": "spell6.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_Q1.jpg",
    "cd": "9/8/7/6/5",
    "mana": "40/50/60/70/80"
   },
   {
    "key": "W",
    "name": "굳은 결의",
    "easy": "줄을 연결하고 끊어지지 않게 따라가면 묶어요",
    "detail": "카르마가 자신과 대상 적 사이에 끈을 만들어 피해를 주고 연결된 적의 위치를 드러냅니다. 끈이 끊어지지 않으면 적은 발이 묶이고 피해를 한 번 더 입습니다. 만트라 추가 효과: 카르마가 결속을 강화하여 체력을 회복하며 속박 지속시간이 증가합니다.",
    "sprite": "spell6.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_W1.jpg",
    "cd": "12",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "E",
    "name": "고무",
    "easy": "아군에게 보호막을 주고 잠시 빠르게 해요",
    "detail": "카르마가 보호막을 소환하여 적이 가하는 피해를 막아내고, 보호받는 아군은 이동 속도가 상승합니다. 만트라 추가 효과: 대상에게서 에너지가 흘러나와 보호막을 강화하고 주변 아군 챔피언들에게도 고무 효과를 적용합니다.",
    "sprite": "spell6.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_E1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "R",
    "name": "만트라",
    "easy": "다음 기본 스킬을 더 강하게 바꿔요",
    "detail": "카르마가 다음 스킬을 강화하여 추가 효과를 부여합니다. 만트라는 1레벨부터 사용할 수 있으며 스킬 포인트가 필요 없습니다.",
    "sprite": "spell6.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0043/ability_0043_R1.jpg",
    "cd": "40/38/36/34"
   }
  ],
  "combos": [
   [
    [
     "R",
     "Q"
    ],
    "적이 모이면 강화 Q를 발밑에 맞혀 두 번째 폭발을 노려요.",
    "한곳에 뭉친 적을 견제할 때"
   ],
   [
    [
     "W",
     "R",
     "E"
    ],
    "줄을 연결한 뒤 아군과 함께 빨라져 속박이 끝까지 이어지게 해요.",
    "아군과 함께 한 명을 추격할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/karma/combos"
 },
 "skills/Karthus": {
  "slug": "karthus",
  "skills": [
   {
    "key": "P",
    "name": "죽음 극복",
    "easy": "죽은 뒤에도 잠깐 제자리에서 스킬을 쓸 수 있어요",
    "detail": "카서스가 죽으면 영혼이 되어 스킬을 사용할 수 있습니다.",
    "sprite": "passive1.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_P1.jpg"
   },
   {
    "key": "Q",
    "name": "황폐화",
    "easy": "발밑에 폭발을 만들어요. 혼자 맞으면 더 아파요",
    "detail": "카서스가 특정 위치에 잠시 후 폭발을 일으켜 근처 적에게 피해를 입힙니다. 단일 대상에게는 더 큰 피해를 입힙니다.",
    "sprite": "spell6.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_Q1.jpg",
    "mana": "20/25/30/35/40"
   },
   {
    "key": "W",
    "name": "고통의 벽",
    "easy": "벽을 지난 적은 느려지고 마법에 약해져요",
    "detail": "카서스가 에너지를 빨아들이는 통행 가능한 벽을 생성합니다. 이 벽을 지나는 모든 적 유닛의 이동 속도와 마법 저항력이 일정 시간 감소합니다.",
    "sprite": "spell6.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_W1.jpg",
    "cd": "15",
    "mana": "70"
   },
   {
    "key": "E",
    "name": "부패",
    "easy": "켜 두면 주변에 계속 피해를 줘요",
    "detail": "카서스는 적에게서 마력을 훔쳐 적을 처치할 때마다 마나를 획득합니다. 또 카서스는 희생양의 영혼을 자신 주위에 둘러 적들에게 피해를 입힐 수도 있지만, 이럴 경우 마나가 매우 빨리 소모됩니다.",
    "sprite": "spell6.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_E1.jpg",
    "mana": "30/42/54/66/78"
   },
   {
    "key": "R",
    "name": "진혼곡",
    "easy": "준비한 뒤 모든 적 챔피언을 한꺼번에 때려요",
    "detail": "카서스가 3초 동안 정신 집중을 마치면 모든 적 챔피언이 피해를 입습니다.",
    "sprite": "spell6.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0030/ability_0030_R1.jpg",
    "cd": "200/180/160",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "W",
     "Q",
     "Q"
    ],
    "벽으로 늦추고 적 하나만 원에 걸치게 맞혀요.",
    "혼자 서 있는 적을 견제할 때"
   ],
   [
    [
     "E",
     "W",
     "Q",
     "R"
    ],
    "적이 붙으면 장판과 벽으로 버티고 안전한 곳이나 사후에 궁을 써요.",
    "적진에서 버티다 남은 적을 끝낼 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/karthus/combos"
 },
 "skills/Kassadin": {
  "slug": "kassadin",
  "skills": [
   {
    "key": "P",
    "name": "공허석",
    "easy": "마법 피해를 덜 받고 유닛을 통과해요",
    "detail": "카사딘이 받는 마법 피해가 감소하며, 유닛과의 충돌을 무시합니다.",
    "sprite": "passive1.png",
    "x": 432,
    "y": 96,
    "sources": []
   },
   {
    "key": "Q",
    "name": "무의 구체",
    "easy": "적의 집중을 끊고 마법 보호막을 얻어요",
    "detail": "카사딘이 대상에게 공허 에너지로 구성된 구체를 발사하여 피해를 입히고 정신 집중을 끊습니다. 여분의 에너지는 카사딘의 몸을 감싸 잠시 동안 보호막을 형성하며 마법 피해를 흡수합니다.",
    "sprite": "spell6.png",
    "x": 0,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_Q1.jpg",
    "cd": "9/8.5/8/7.5/7",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "W",
    "name": "황천의 검",
    "easy": "다음 평타를 강화하고 마나를 채워요",
    "detail": "기본 지속 효과: 카사딘의 기본 공격이 추가 마법 피해를 입힙니다. 사용 시: 카사딘의 다음 기본 공격이 큰 추가 마법 피해를 입히고 마나가 회복됩니다.",
    "sprite": "spell6.png",
    "x": 48,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_W1.jpg",
    "cd": "7",
    "mana": "1"
   },
   {
    "key": "E",
    "name": "힘의 파동",
    "easy": "앞으로 파동을 보내 적을 느리게 해요",
    "detail": "카사딘이 자신의 영역 안에서 사용된 스킬에서 에너지를 뽑아냅니다. 충전이 완료되면 힘의 파동을 사용하여 정면 원뿔 반경에 있는 적의 속도를 늦추고 피해를 입힐 수 있습니다.",
    "sprite": "spell6.png",
    "x": 96,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_E1.jpg",
    "cd": "21/20/19/18/17",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "R",
    "name": "균열 이동",
    "easy": "짧게 순간이동해요. 연달아 쓰면 피해와 마나 소모가 커져요",
    "detail": "카사딘이 가까운 지역으로 순간 이동하면서 주변 적 유닛에게 피해를 입힙니다. 짧은 시간 동안 여러 번의 균열 이동을 시전하면 마나를 추가로 소모하는 대신 추가 피해를 입힐 수 있습니다.",
    "sprite": "spell6.png",
    "x": 144,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0038/ability_0038_R1.jpg",
    "cd": "5/3.5/2",
    "mana": "40"
   }
  ],
  "combos": [
   [
    [
     "R",
     "E",
     "평",
     "W"
    ],
    "옆으로 뛰어들어 늦춘 뒤 첫 평타 직후 W로 다시 찔러요.",
    "옆에서 파고들어 빠르게 때릴 때"
   ],
   [
    [
     "Q",
     "R",
     "E"
    ],
    "마법 공격이 오기 전에 Q로 보호막을 받고 돌진해요. 복귀할 마나를 남겨요.",
    "마법 피해를 버티며 진입할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/kassadin/combos"
 },
 "skills/Katarina": {
  "slug": "katarina",
  "skills": [
   {
    "key": "P",
    "name": "탐욕",
    "easy": "떨어진 단검을 주우면 주변을 베고 처치에 참여하면 스킬이 빨리 돌아와요",
    "detail": "카타리나가 최근에 피해를 입힌 챔피언이 죽을 때마다 카타리나에게 적용 중인 스킬 재사용 대기시간이 크게 감소합니다. 카타리나가 단검을 다시 주우면 근처의 적을 모두 공격해 마법 피해를 입힙니다.",
    "sprite": "passive2.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_P1.jpg"
   },
   {
    "key": "Q",
    "name": "단검 투척",
    "easy": "튕기는 단검을 던져 첫 적 뒤에 떨어뜨려요",
    "detail": "카타리나가 대상에게 단검을 던집니다. 단검은 근처 적들에게 튕겼다가 땅에 떨어집니다.",
    "sprite": "spell6.png",
    "x": 192,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_Q1.jpg",
    "cd": "11/10/9/8/7"
   },
   {
    "key": "W",
    "name": "준비",
    "easy": "제자리에 단검을 던져 올리고 빨라져요",
    "detail": "카타리나가 단검을 머리 위로 던지며 이동 속도가 크게 빨라집니다.",
    "sprite": "spell6.png",
    "x": 240,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_W1.jpg",
    "cd": "15/14/13/12/11"
   },
   {
    "key": "E",
    "name": "순보",
    "easy": "단검이나 대상에게 순간이동해요",
    "detail": "카타리나가 대상에게 도약합니다. 대상이 적일 경우 대상에게 피해를 입히고, 대상이 적이 아닐 경우 가장 가까이에 있는 적에게 피해를 입힙니다.",
    "sprite": "spell6.png",
    "x": 288,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_E1.jpg",
    "cd": "12/11/10/9/8"
   },
   {
    "key": "R",
    "name": "죽음의 연꽃",
    "easy": "가만히 돌며 가까운 적들에게 단검을 던져요",
    "detail": "카타리나가 정신을 집중해 칼날의 돌풍을 일으켜 가장 가까운 적 챔피언 3명에게 엄청난 마법 피해를 입힙니다.",
    "sprite": "spell6.png",
    "x": 336,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0055/ability_0055_R1.jpg",
    "cd": "75/60/45"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "E",
     "W"
    ],
    "단검이 떨어지는 적 뒤로 이동해 주워요. 다음 이동은 퇴로에 남겨요.",
    "단검을 주우며 짧게 치고 빠질 때"
   ],
   [
    [
     "E",
     "W",
     "Q",
     "R"
    ],
    "적의 기절이 빠진 뒤 들어가요. 제자리 궁이 도는 동안 움직이지 마세요.",
    "내 궁을 끊을 적 스킬이 빠졌을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/katarina/combos"
 },
 "skills/Kayle": {
  "slug": "kayle",
  "skills": [
   {
    "key": "P",
    "name": "거룩한 승천",
    "easy": "레벨이 오를수록 평타가 멀리 나가고 강해져요",
    "detail": "챔피언 레벨 및 스킬 레벨이 오를수록 케일의 공격이 천상의 힘을 받아 강화됩니다. 케일의 날개가 불타오르면서 점차 공격 속도, 이동 속도, 공격 사거리, 기본 공격 시 화염파 발사 효과를 얻습니다.",
    "sprite": "passive2.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_P1.jpg"
   },
   {
    "key": "Q",
    "name": "광휘의 일격",
    "easy": "앞에 검을 날려 적을 느리고 약하게 만들어요",
    "detail": "케일이 차원문을 열어 적을 관통하는 천상의 검을 소환합니다. 검은 적중한 모든 대상에게 피해를 입히고 이동 속도와 방어력, 마법 저항력을 감소시킵니다.",
    "sprite": "spell6.png",
    "x": 384,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_Q1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "60/70/80/90/100"
   },
   {
    "key": "W",
    "name": "천상의 축복",
    "easy": "나와 아군을 회복시키고 빠르게 해요",
    "detail": "케일과 케일의 가장 가까운 아군이 신의 축복을 받아 체력을 회복하고 이동 속도가 증가합니다.",
    "sprite": "spell6.png",
    "x": 432,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_W1.jpg",
    "cd": "15",
    "mana": "70/75/80/85/90"
   },
   {
    "key": "E",
    "name": "화염주문검",
    "easy": "멀리서 체력이 낮은 적을 마무리해요",
    "detail": "기본 지속 효과: 천상의 검 '선의'가 케일이 공격하는 적에게 추가 마법 피해를 입힙니다. 사용 시: 다음 공격 시 천상의 화염으로 대상을 강타하여 대상이 잃은 체력에 비례해 추가 피해를 입힙니다.",
    "sprite": "spell7.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_E1.jpg",
    "cd": "8/7.5/7/6.5/6"
   },
   {
    "key": "R",
    "name": "신성한 심판",
    "easy": "나나 아군을 잠시 무적으로 만들고 검을 떨어뜨려요",
    "detail": "케일이 아군 한 명을 무적 상태로 만들고 예전 정의의 성위를 불러와 그 힘으로 신성한 검을 비처럼 쏟아부어 해당 챔피언 주변 지역을 정화합니다.",
    "sprite": "spell7.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0010/ability_0010_R1.jpg",
    "cd": "140/110/80",
    "mana": "100/50/0"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "평",
     "E"
    ],
    "저항력을 깎고 평타 후 E로 체력이 적은 적을 노려요.",
    "체력이 얼마 안 남은 적을 잡을 때"
   ],
   [
    [
     "W",
     "Q",
     "평"
    ],
    "추격당하면 나와 아군을 가속한 뒤 따라오는 적을 늦춰요.",
    "아군과 함께 추격을 피할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/kayle/combos"
 },
 "skills/Kayn": {
  "slug": "kayn",
  "skills": [
   {
    "key": "P",
    "name": "다르킨의 낫",
    "easy": "싸우며 힘을 모아 암살자나 다르킨으로 변신해요",
    "detail": "케인은 다르킨 무기 라아스트를 휘두르는 한편 제압하려고 하고, 라아스트는 케인을 잠식하려 합니다. 다르킨이 승리하거나, 아니면 케인이 라아스트를 제압해 그림자 암살자가 될 수도 있습니다. 다르킨: 챔피언에게 가한 스킬 피해에 비례해 체력을 회복합니다. 그림자 암살자: 적 챔피언과 전투 시작 후 첫 몇 초 동안 추가 피해를 입힙니다.",
    "sprite": "passive2.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_P1.jpg"
   },
   {
    "key": "Q",
    "name": "살상돌격",
    "easy": "짧게 돌진한 뒤 주변을 베어요",
    "detail": "케인이 앞으로 돌진하며 적을 공격합니다. 돌진 및 공격 시 모두 피해를 입힙니다.",
    "sprite": "spell7.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_Q1.jpg",
    "cd": "7/6.5/6/5.5/5",
    "mana": "40"
   },
   {
    "key": "W",
    "name": "몰아치는 낫",
    "easy": "길게 낫을 휘둘러 느리게 해요. 다르킨은 띄워요",
    "detail": "케인이 직선상의 대상 모두에게 피해를 입히고 둔화시킵니다.",
    "sprite": "spell7.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_W1.jpg",
    "cd": "13/12/11/10/9",
    "mana": "40/45/50/55/60"
   },
   {
    "key": "E",
    "name": "그림자의 길",
    "easy": "벽 안으로 들어가 이동해요",
    "detail": "케인이 지형을 통과해 이동할 수 있습니다.",
    "sprite": "spell7.png",
    "x": 192,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_E1.jpg",
    "cd": "21/19/17/15/13",
    "mana": "90"
   },
   {
    "key": "R",
    "name": "그림자의 지배",
    "easy": "방금 때린 적 안에 숨었다가 나오며 공격해요",
    "detail": "케인이 적에게 파고들었다가 빠져나오면서 큰 피해를 입힙니다.",
    "sprite": "spell7.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0141/ability_0141_R1.jpg",
    "cd": "120/100/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "W",
     "Q",
     "평"
    ],
    "먼저 느리게 하고 Q의 돌진과 회전을 모두 맞혀요.",
    "한 명을 늦추고 바짝 붙을 때"
   ],
   [
    [
     "Q",
     "R",
     "W"
    ],
    "공격한 적 안으로 들어가 반격을 피하고 나올 방향을 정해 W를 써요.",
    "적의 큰 기술을 피하며 반격할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/kayn/combos"
 },
 "skills/Kennen": {
  "slug": "kennen",
  "skills": [
   {
    "key": "P",
    "name": "폭풍의 표식",
    "easy": "표식을 세 개 쌓으면 기절시켜요",
    "detail": "케넨의 스킬에 3번 적중당한 적은 기절합니다.",
    "sprite": "passive2.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_P1.jpg"
   },
   {
    "key": "Q",
    "name": "천둥의 표창",
    "easy": "멀리 표창을 던져 표식을 붙여요",
    "detail": "케넨이 빠르게 날아가는 수리검을 날려 맞은 대상에게 피해를 입히고 폭풍의 표식을 남깁니다.",
    "sprite": "spell7.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_Q1.jpg",
    "cd": "7/6.25/5.5/4.75/4"
   },
   {
    "key": "W",
    "name": "전류 방출",
    "easy": "표식 있는 주변 적에게 번개를 한 번 더 내려요",
    "detail": "케넨이 기본 공격을 몇 번 하면 힘을 충전하여 다음 기본 공격 대상에게 폭풍의 표식을 남깁니다. 스킬 활성화시 이미 표식이 있는 대상에게 피해를 주며 또 다른 폭풍의 표식을 남길 수 있습니다.",
    "sprite": "spell7.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_W1.jpg",
    "cd": "13/11.25/9.5/7.75/6"
   },
   {
    "key": "E",
    "name": "번개 질주",
    "easy": "번개로 변해 적을 통과하며 표식을 묻혀요",
    "detail": "케넨이 번개로 변신하여 유닛을 뚫고 지나가며 폭풍의 표식을 남깁니다. 번개로 변신하면 이동 속도가 증가하며, 원래 모습으로 돌아오면 공격 속도가 증가합니다.",
    "sprite": "spell7.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_E1.jpg",
    "cd": "10/9/8/7/6"
   },
   {
    "key": "R",
    "name": "날카로운 소용돌이",
    "easy": "주변에 번개를 계속 내려 여러 명을 기절시켜요",
    "detail": "케넨이 번개의 폭풍을 소환하여 근처 적 챔피언을 공격하고 마법 피해를 입힙니다.",
    "sprite": "spell7.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0085/ability_0085_R1.jpg",
    "cd": "120"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "W",
     "평"
    ],
    "강화 평타를 준비하고 표창과 W를 맞혀 세 번째 표식으로 기절시켜요.",
    "강화 평타로 한 명을 기절시킬 때"
   ],
   [
    [
     "E",
     "R",
     "W"
    ],
    "적 사이를 통과하며 궁을 켜고 표식이 퍼진 뒤 W를 눌러요.",
    "적진에 뛰어들어 여럿을 묶을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/kennen/combos"
 },
 "skills/Khazix": {
  "slug": "khazix",
  "skills": [
   {
    "key": "P",
    "name": "보이지 않는 위협",
    "easy": "적에게 보이지 않다가 평타를 치면 더 아프고 느려져요",
    "detail": "동료로부터 고립된 근처 적에게 표식이 남습니다. 고립된 대상에게는 카직스의 스킬이 추가 효과를 발휘합니다. 카직스는 적의 시야에 노출되지 않을 때 보이지 않는 위협 효과를 받아, 다음 기본 공격으로 적 챔피언에게 추가 마법 피해를 입히고 몇 초간 둔화를 적용합니다.",
    "sprite": "passive2.png",
    "x": 192,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_P1.jpg"
   },
   {
    "key": "Q",
    "name": "공포 감지",
    "easy": "혼자 떨어진 적을 특히 세게 베어요",
    "detail": "대상에게 물리 피해를 줍니다. 고립된 대상에게는 피해량이 늘어납니다. 거대 갈고리 진화를 고립된 대상에게 사용 시, 재사용 대기시간이 일부 감소합니다. 또한, 카직스의 기본 공격과 공포 감지 범위도 증가합니다.",
    "sprite": "spell7.png",
    "x": 0,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_Q1.jpg",
    "cd": "4",
    "mana": "20"
   },
   {
    "key": "W",
    "name": "공허의 가시",
    "easy": "가시를 쏴요. 가까이서 터지면 회복해요",
    "detail": "카직스가 폭발하는 가시를 발사하여 적중한 적에게 물리 피해를 가합니다. 폭발 범위 안에 있으면 카직스의 체력이 회복됩니다. 가시 어깨 진화를 선택하면, 공허의 가시 세 개가 원뿔 형태로 발사되며 적중한 적에게 둔화를 걸고 2초 동안 적 챔피언을 드러냅니다. 고립된 대상에게는 둔화 효과가 증가합니다.",
    "sprite": "spell7.png",
    "x": 48,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_W1.jpg",
    "cd": "9",
    "mana": "55/60/65/70/75"
   },
   {
    "key": "E",
    "name": "도약",
    "easy": "원하는 곳으로 뛰어들어요",
    "detail": "카직스가 도약하여, 착지할 때 물리 피해를 가합니다. 날개 진화를 선택하면 도약 범위가 증가하며, 킬이나 어시스트를 기록하면 도약의 재사용 대기시간이 초기화됩니다.",
    "sprite": "spell7.png",
    "x": 96,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_E1.jpg",
    "cd": "20/18/16/14/12",
    "mana": "50"
   },
   {
    "key": "R",
    "name": "공허의 습격",
    "easy": "잠시 몸을 숨기고 빨라져요. 여러 번 쓸 수 있어요",
    "detail": "카직스의 스킬을 하나 진화시켜 고유한 추가 효과를 부여합니다. 공허의 습격을 활성화하면 카직스가 은신 상태가 되고 보이지 않는 위협이 발동되어, 이동 속도가 증가합니다. 활성 보호색 진화를 선택하면, 은신의 지속시간이 증가하며 공허의 습격을 추가로 사용할 수 있습니다.",
    "sprite": "spell7.png",
    "x": 144,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0121/ability_0121_R1.jpg",
    "cd": "100/85/70",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "W",
     "E",
     "Q",
     "평"
    ],
    "미니언과 떨어진 적을 맞힌 뒤 아군이 따라갈 수 있을 때만 뛰어요.",
    "무리에서 떨어진 적을 덮칠 때"
   ],
   [
    [
     "R",
     "평",
     "Q",
     "R"
    ],
    "은신을 풀며 강화 평타를 치고 두 번째 은신으로 반격을 피해요.",
    "은신으로 반격을 피하며 싸울 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/khazix/combos"
 },
 "skills/Kindred": {
  "slug": "kindred",
  "skills": [
   {
    "key": "P",
    "name": "킨드레드의 표식",
    "easy": "표적을 처치해 표식을 모으면 공격 범위가 늘어요",
    "detail": "킨드레드는 사냥감에게 표식을 남길 수 있습니다. 사냥에 성공하면 영구적으로 킨드레드의 기본 스킬이 강화됩니다. 사냥에 4회 성공하면 킨드레드의 기본 공격 사거리가 증가합니다.",
    "sprite": "passive2.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_P1.jpg"
   },
   {
    "key": "Q",
    "name": "화살 세례",
    "easy": "짧게 뛰며 화살을 쏴요",
    "detail": "킨드레드가 구르며 근처의 대상들에게 최대 세 발의 화살을 발사합니다.",
    "sprite": "spell7.png",
    "x": 192,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_Q1.jpg",
    "cd": "9",
    "mana": "35"
   },
   {
    "key": "W",
    "name": "늑대의 광기",
    "easy": "늑대가 싸우는 원 안에서 Q를 자주 쓸 수 있어요",
    "detail": "늑대가 분노하여 주변의 적들을 공격합니다. 양이 기본 지속 효과로 움직이고 공격하여 중첩을 얻습니다. 완전히 충전되면 양이 다음 번 공격할 때 체력을 회복합니다.",
    "sprite": "spell7.png",
    "x": 240,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_W1.jpg",
    "cd": "18/17/16/15/14",
    "mana": "40"
   },
   {
    "key": "E",
    "name": "차오르는 공포",
    "easy": "한 명을 느리게 한 뒤 세 번 공격해 마무리해요",
    "detail": "양이 신중하게 화살을 발사해 대상의 속도를 늦춥니다. 양이 대상을 두 번 더 공격하면 세 번째 공격 시 늑대가 적을 덮치게 만들어, 흉포한 공격으로 큰 피해를 입힙니다.",
    "sprite": "spell7.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_E1.jpg",
    "cd": "14/12.5/11/9.5/8"
   },
   {
    "key": "R",
    "name": "양의 안식처",
    "easy": "원 안의 아군과 적 모두 잠시 죽지 않아요",
    "detail": "양은 안식처 영역 안에 있는 모든 생명체를 죽음으로부터 지켜줍니다. 효과가 끝날 때까지는 아무도 죽지 않습니다. 효과가 끝나면 유닛들이 치유됩니다.",
    "sprite": "spell7.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0203/ability_0203_R1.jpg",
    "cd": "160/140/120",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "W",
     "Q",
     "평",
     "Q"
    ],
    "늑대 영역 안에서 옆으로 뛰어 Q를 빠르게 돌려요.",
    "늑대 영역 안에서 길게 싸울 때"
   ],
   [
    [
     "E",
     "평",
     "평",
     "평"
    ],
    "체력이 줄어든 적을 늦추고 같은 대상으로 끝까지 세 번 때려요.",
    "체력이 줄어든 적을 마무리할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/kindred/combos"
 },
 "skills/Kled": {
  "slug": "kled",
  "skills": [
   {
    "key": "P",
    "name": "겁쟁이 도마뱀 스칼",
    "easy": "스칼이 도망가도 싸우며 용기를 모으면 다시 탈 수 있어요",
    "detail": "클레드는 듬직한 친구 스칼을 타고 다닙니다. 스칼은 클레드 대신 피해를 입고, 스칼의 체력이 모두 소진되면 클레드가 스칼에게서 내립니다. 스칼에게서 내리면 클레드의 스킬이 바뀌고 챔피언에 대한 피해량이 줄어듭니다. 적과 싸우면 스칼의 용기를 회복시킬 수 있습니다. 용기가 최대치에 도달하면 스칼이 일부 체력을 회복한 채 나타나 클레드를 다시 태웁니다.",
    "sprite": "passive2.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_P1.jpg"
   },
   {
    "key": "Q",
    "name": "덫날리기",
    "easy": "탔을 땐 덫으로 당기고 내렸을 땐 총을 쏘며 밀려나요",
    "detail": "클레드가 밧줄에 묶인 덫을 던져 적 챔피언에게 피해를 입히고 붙잡습니다. 해당 챔피언과 잠시 동안 근거리를 유지하면 클레드 쪽으로 끌어당기면서 추가 물리 피해를 입힙니다. 스칼 미탑승 시에는 원거리 공격이 가능한 빵야!로 바뀝니다. 빵야!를 사용하면 클레드가 뒤로 밀려나며 스칼의 용기를 회복시킬 수 있습니다.",
    "sprite": "spell7.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_Q1.jpg"
   },
   {
    "key": "W",
    "name": "버럭버럭",
    "easy": "평타 네 번이 빨라지고 마지막이 강해요",
    "detail": "다음 네 번의 기본 공격 속도가 엄청나게 빨라집니다. 네 번째 공격은 피해량도 증가합니다.",
    "sprite": "spell7.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_W1.jpg"
   },
   {
    "key": "E",
    "name": "이랴!",
    "easy": "적을 뚫고 갔다가 맞힌 적에게 다시 돌진해요",
    "detail": "클레드가 돌진하며 물리 피해를 입히고 이동 속도가 일시적으로 상승합니다. 다시 스킬을 사용하면 최초 대상 쪽으로 돌진하여 동일한 양의 피해를 또 입힐 수 있습니다.",
    "sprite": "spell7.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_E1.jpg"
   },
   {
    "key": "R",
    "name": "돌겨어어억!!!",
    "easy": "아군이 따라오기 좋은 길을 만들며 돌진해요",
    "detail": "클레드와 스칼이 보호막을 쓴 채 목표 지점으로 돌진합니다. 돌진 경로 위에 있는 아군은 이동 속도가 빨라집니다. 스칼은 경로 위에 있는 첫 번째 적 챔피언에게 돌격합니다.",
    "sprite": "spell7.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0240/ability_0240_R1.jpg"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "평",
     "E"
    ],
    "스칼을 탄 채 돌진 중 덫을 걸고 상대가 멀어지면 다시 따라붙어요.",
    "스칼을 타고 도주하는 적을 쫓을 때"
   ],
   [
    [
     "R",
     "Q",
     "E"
    ],
    "궁으로 부딪친 뒤 덫을 던지고 줄이 끊기기 전에 돌진해요.",
    "멀리서 돌진해 한타를 열 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/kled/combos"
 },
 "skills/KogMaw": {
  "slug": "kogmaw",
  "skills": [
   {
    "key": "P",
    "name": "이케시아식 마무리",
    "easy": "죽으면 잠시 움직이다 터져요. 적에게 가까이 가세요",
    "detail": "코그모가 죽으면 4초 후 폭발하여 주변 적에게 고정 피해를 입힙니다.",
    "sprite": "passive2.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_P1.jpg"
   },
   {
    "key": "Q",
    "name": "부식성 침",
    "easy": "침을 뱉어 적의 방어력과 마법 저항력을 낮춰요",
    "detail": "코그모가 부식성 침을 발사하여 적에게 마법 피해를 입히고 잠깐 동안 대상의 방어력과 마법 방어력을 낮춥니다. 코그모는 추가 공격 속도를 얻습니다.",
    "sprite": "spell7.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_Q1.jpg",
    "cd": "7",
    "mana": "40"
   },
   {
    "key": "W",
    "name": "생체마법 폭격",
    "easy": "평타가 멀리 나가고 체력이 많은 적도 아프게 때려요",
    "detail": "코그모의 공격 사거리가 증가하고 %i:OnHit% 적중 시 피격 대상의 최대 체력에 비례한 마법 피해를 입힙니다.",
    "sprite": "spell7.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_W1.jpg",
    "cd": "17",
    "mana": "40"
   },
   {
    "key": "E",
    "name": "공허의 분비물",
    "easy": "끈적한 길을 만들어 적을 느리게 해요",
    "detail": "코그모가 특유의 진액을 발사하여 진액에 맞는 모든 적에게 피해를 입히며, 진액이 남긴 흔적 위에 있는 적의 이동 속도를 늦춥니다.",
    "sprite": "spell7.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_E1.jpg",
    "cd": "12",
    "mana": "40/55/70/85/100"
   },
   {
    "key": "R",
    "name": "살아있는 곡사포",
    "easy": "멀리서 떨어지는 포탄으로 약해진 적을 노려요",
    "detail": "코그모가 매우 멀리서 포탄을 발사하여 마법 피해를 입히고 은신하지 않은 대상의 모습을 드러나게 합니다. 체력이 낮은 적에게는 더 큰 피해를 입힙니다. 또한 짧은 시간 동안 여러 번 살아 있는 곡사포 스킬을 사용하면 마나가 추가로 소모됩니다.",
    "sprite": "spell7.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0096/ability_0096_R1.jpg",
    "cd": "2/1.5/1",
    "mana": "40"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "W",
     "평",
     "평"
    ],
    "단단한 앞줄의 저항력을 낮춘 뒤 긴 사거리로 때려요.",
    "단단한 앞줄부터 녹일 때"
   ],
   [
    [
     "E",
     "R",
     "Q"
    ],
    "느려지는 길을 깔고 이동할 지점에 포탄을 떨어뜨려요.",
    "평타 밖으로 달아나는 적을 노릴 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/kogmaw/combos"
 },
 "skills/KSante": {
  "slug": "ksante",
  "skills": [
   {
    "key": "P",
    "name": "불굴의 본능",
    "easy": "스킬로 표시한 적을 평타로 더 세게 때려요",
    "detail": "크산테의 스킬이 대상에게 표식을 남겨 다음번 기본 공격 시 추가 피해를 입힙니다. 총공세 시 크산테가 모든 기본 공격과 스킬로 입히는 피해량이 증가합니다.",
    "sprite": "passive2.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_P1.jpg"
   },
   {
    "key": "Q",
    "name": "엔토포 타격",
    "easy": "두 번 맞힌 다음 세 번째로 적을 끌어와요",
    "detail": "크산테가 타격해 짧은 일직선상에 있는 적에게 피해를 입히고 둔화시킵니다. 적중 시 엔토포 타격 중첩을 1회 얻습니다. 2회 중첩되면 크산테가 적들을 끌어당기는 충격파를 발사합니다. 총공세 시 재사용 대기시간이 감소합니다.",
    "sprite": "spell7.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_Q1.jpg",
    "cd": "3.5",
    "mana": "20"
   },
   {
    "key": "W",
    "name": "길을 여는 자",
    "easy": "버틴 뒤 돌진하며 적을 밀어요",
    "detail": "크산테가 충전하며 받는 피해량이 감소합니다. 이후 돌진하며 적을 뒤로 밀어내고 기절시킵니다. 총공세 시 피해량이 증가하고 더는 적을 뒤로 밀어내거나 기절시키지 않습니다.",
    "sprite": "spell7.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_W1.jpg",
    "cd": "14/13/12/11/10",
    "mana": "45"
   },
   {
    "key": "E",
    "name": "발놀림",
    "easy": "짧게 이동해 보호막을 얻고 아군에게도 줄 수 있어요",
    "detail": "크산테가 돌진해 보호막을 얻습니다. 아군을 대상으로 지정하면 크산테가 해당 아군에게 돌진하며 돌진 사거리가 증가하고 크산테와 아군 모두 보호막을 얻습니다. 총공세 시 재사용 대기시간이 감소하고 속도가 증가합니다.",
    "sprite": "spell7.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_E1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "45/50/55/60/65"
   },
   {
    "key": "R",
    "name": "총공세",
    "easy": "적을 멀리 밀어 벽 너머로 따라가 공격적으로 싸워요",
    "detail": "크산테가 적을 뒤로 밀어내며 경로에 있는 벽을 뚫고 날려 버립니다. 이후 총공세 상태에 돌입하고 적을 뒤쫓아 돌진하며, 이때 방어력이 감소하는 대신 피해량과 체력 회복량이 증가하고 변형된 스킬을 얻습니다.",
    "sprite": "spell7.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0897/ability_0897_R1.jpg",
    "cd": "120/100/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "평"
    ],
    "아군 쪽으로 이동하며 접근해 적을 느리게 하고 표식을 터뜨려요.",
    "아군에게 붙은 적을 늦출 때"
   ],
   [
    [
     "Q",
     "W",
     "R"
    ],
    "세 번째 Q로 당긴 뒤 벽을 향해 밀고 혼자 이길 적만 벽 너머로 데려가요.",
    "벽 옆에서 한 명을 떼어낼 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/ksante/combos"
 },
 "skills/Leblanc": {
  "slug": "leblanc",
  "skills": [
   {
    "key": "P",
    "name": "거울 환영",
    "easy": "체력이 떨어지면 잠깐 숨고 가짜를 만들어요",
    "detail": "르블랑의 체력이 40% 아래로 내려가면 1초 동안 투명 상태가 되며 거울 환영을 생성합니다. 환영은 피해를 입힐 수 없고 최대 8초까지 지속됩니다.",
    "sprite": "passive2.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_P1.jpg"
   },
   {
    "key": "Q",
    "name": "악의의 인장",
    "easy": "표식을 남겨 다른 스킬로 터뜨려요",
    "detail": "르블랑이 인장을 날려 대상에게 피해를 주고 3.5초 동안 표식을 남깁니다. 표식이 남은 대상을 스킬로 공격하면 인장이 폭발하며 추가 피해를 입힙니다. 인장이 명중하거나 폭발해 대상을 처치하면 소모한 마나를 돌려받고 이 스킬의 남은 재사용 대기시간이 감소합니다.",
    "sprite": "spell7.png",
    "x": 0,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_Q1.jpg",
    "cd": "6",
    "mana": "50"
   },
   {
    "key": "W",
    "name": "왜곡",
    "easy": "돌진해서 주변을 때리고 다시 누르면 돌아와요",
    "detail": "르블랑이 지정 위치로 돌진하여 해당 지점 주변 적에게 피해를 줍니다. 4초 안에 왜곡을 다시 사용하면 처음 위치로 돌아옵니다.",
    "sprite": "spell7.png",
    "x": 48,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_W1.jpg",
    "cd": "15/13.75/12.5/11.25/10",
    "mana": "60/70/80/90/100"
   },
   {
    "key": "E",
    "name": "환영 사슬",
    "easy": "사슬을 맞히고 가까이 있으면 적이 묶여요",
    "detail": "르블랑이 사슬을 던져 처음 명중한 적을 옭아맵니다. 대상이 1.5초 동안 사슬에 묶일 경우 대상을 속박하고 추가 피해를 입힙니다.",
    "sprite": "spell7.png",
    "x": 96,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_E1.jpg",
    "cd": "14/13.25/12.5/11.75/11",
    "mana": "50"
   },
   {
    "key": "R",
    "name": "모방",
    "easy": "마지막으로 쓴 기본 스킬을 다시 써요",
    "detail": "르블랑이 기본 스킬 중 하나를 모방해서 사용합니다.",
    "sprite": "spell7.png",
    "x": 144,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0007/ability_0007_R1.jpg"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "W",
     "W"
    ],
    "표식을 붙이고 돌진으로 터뜨린 뒤 반격 전에 복귀해요.",
    "빠르게 견제하고 제자리로 돌아올 때"
   ],
   [
    [
     "W",
     "E",
     "Q"
    ],
    "옆으로 뛰어 사슬을 맞히고 속박이 걸릴 때까지 줄을 유지해요.",
    "도망가는 적을 사슬로 붙잡을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/leblanc/combos"
 },
 "skills/LeeSin": {
  "slug": "leesin",
  "skills": [
   {
    "key": "P",
    "name": "질풍격",
    "easy": "스킬 사이에 평타를 끼우면 빨리 때리고 기력을 채워요",
    "detail": "리 신이 스킬을 사용하면 다음 두 번의 기본 공격 속도가 증가하며 기력을 회복합니다.",
    "sprite": "passive2.png",
    "x": 0,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_P1.jpg"
   },
   {
    "key": "Q",
    "name": "음파 / 공명의 일격",
    "easy": "음파를 맞힌 적에게 다시 눌러 날아가요",
    "detail": "음파: 리 신이 음파를 발사하여 적의 위치를 파악하며, 음파에 맞은 적에게 물리 피해를 입힙니다. 적이 음파에 명중하면 다음 3초 안에 공명의 일격을 시전할 수 있습니다. 공명의 일격: 리 신이 음파에 맞은 적에게 돌격해 적이 잃은 체력에 비례한 물리 피해를 입힙니다.",
    "sprite": "spell7.png",
    "x": 192,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_Q1.jpg",
    "cd": "10/9/8/7/6"
   },
   {
    "key": "W",
    "name": "방호 / 강철의 의지",
    "easy": "아군에게 날아가 보호하고 다시 누르면 공격으로 회복해요",
    "detail": "방호: 리 신이 대상 아군에게 돌격하여 자신에게 피해를 흡수하는 보호막을 생성합니다. 해당 아군이 챔피언일 경우 아군에게도 보호막이 적용됩니다. 방호를 사용하고 난 뒤 강철의 의지를 시전할 수 있습니다. 강철의 의지: 고된 수행으로 리 신이 전투에서 보다 잘 살아남을 수 있게 됩니다. 모든 피해 흡혈 효과를 얻습니다.",
    "sprite": "spell7.png",
    "x": 240,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_W1.jpg",
    "cd": "8"
   },
   {
    "key": "E",
    "name": "폭풍/무력화",
    "easy": "주변을 치고 다시 눌러 느리게 해요",
    "detail": "폭풍: 리 신이 바닥을 내리쳐 마법 피해를 입히고 은신한 유닛을 드러내는 충격파를 발생시킵니다. 폭풍이 적에게 명중하면 무력화를 사용할 수 있습니다. 무력화: 리 신이 폭풍에 피해를 입은 적을 약화시키며 이동 속도를 낮춥니다. 저하된 이동 속도는 시간이 지남에 따라 점차 회복됩니다.",
    "sprite": "spell7.png",
    "x": 288,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_E1.jpg",
    "cd": "8"
   },
   {
    "key": "R",
    "name": "용의 분노",
    "easy": "적을 걷어차 뒤에 있는 적까지 띄워요",
    "detail": "리 신이 강력한 돌려차기로 적 챔피언을 뒤로 밀어내고 공격 대상과 대상과 부딪히는 모든 적에게 물리 피해를 입힙니다. 공격 대상과 부딪힌 적은 짧은 시간 공중에 떠오릅니다. 이 기술은 제시 페링이 전수한 기술이지만, 리 신은 적을 맵 밖으로 날려버리지는 않습니다.",
    "sprite": "spell7.png",
    "x": 336,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0064/ability_0064_R1.jpg",
    "cd": "110/85/60"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "Q",
     "평",
     "E"
    ],
    "음파를 맞혀도 먼저 아군 거리를 확인하고 따라가서 느리게 해요.",
    "아군이 따라올 수 있는 적을 물 때"
   ],
   [
    [
     "Q",
     "R",
     "Q"
    ],
    "가까운 적에게 음파를 묻히고 뒤쪽 적을 향해 찬 다음 따라가요.",
    "앞줄을 차서 뒷줄까지 띄울 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/leesin/combos"
 },
 "skills/Leona": {
  "slug": "leona",
  "skills": [
   {
    "key": "P",
    "name": "햇빛",
    "easy": "스킬로 표시한 적을 아군이 때리면 더 아파요",
    "detail": "공격 스킬은 대상에게 1.5초 동안 햇빛 효과를 부여합니다. 아군 챔피언이 햇빛에 걸린 적을 공격하면 햇빛 효과가 사라지며 추가 마법 피해를 줍니다.",
    "sprite": "passive2.png",
    "x": 48,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_P1.jpg"
   },
   {
    "key": "Q",
    "name": "여명의 방패",
    "easy": "다음 평타로 기절시켜요",
    "detail": "레오나가 다음 기본 공격에서 방패를 사용하여 대상에게 추가 마법 피해를 입히고 기절시킵니다.",
    "sprite": "spell7.png",
    "x": 384,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_Q1.jpg",
    "cd": "5",
    "mana": "30/35/40/45/50"
   },
   {
    "key": "W",
    "name": "일식",
    "easy": "단단해졌다가 주변에 빛을 터뜨려요",
    "detail": "레오나가 방패를 들어 피해량 감소 효과를 얻고 방어력과 마법 저항력을 높입니다. 지속시간이 끝날 때 근처에 적이 있으면 마법 피해를 주며 스킬의 지속시간이 늘어납니다.",
    "sprite": "spell7.png",
    "x": 432,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_W1.jpg",
    "cd": "14/13/12/11/10",
    "mana": "60"
   },
   {
    "key": "E",
    "name": "천공의 검",
    "easy": "검에 맞은 마지막 챔피언에게 날아가 붙잡아요",
    "detail": "레오나가 검으로 태양의 형상을 쏘아 일직선에 있는 적에게 마법 피해를 줍니다. 이 형상이 사라지면 마지막으로 공격 당한 챔피언이 일시적으로 이동 불능 상태가 되며 레오나가 그쪽으로 돌격하게 됩니다.",
    "sprite": "spell8.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_E1.jpg",
    "cd": "12/10.5/9/7.5/6",
    "mana": "40/45/50/55/60"
   },
   {
    "key": "R",
    "name": "흑점 폭발",
    "easy": "빛을 떨어뜨려 중앙의 적을 기절시키고 바깥은 늦춰요",
    "detail": "레오나가 태양 에너지를 소환하여 일정 범위 내 적에게 피해를 줍니다. 이 범위 한가운데 있는 적은 기절하며 외곽에 있는 적은 이동 속도가 느려집니다.",
    "sprite": "spell8.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0089/ability_0089_R1.jpg",
    "cd": "90/75/60",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "W",
     "E",
     "Q",
     "평"
    ],
    "들어가기 전 방어를 켜고 마지막으로 찌른 챔피언을 기절시켜요.",
    "검이 닿는 거리에서 먼저 물 때"
   ],
   [
    [
     "R",
     "E",
     "평",
     "Q"
    ],
    "중앙을 맞혀 진입하고 기절이 끝날 때 Q를 이어서 써요.",
    "멀리 있는 적을 오래 묶어둘 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/leona/combos"
 },
 "skills/Lillia": {
  "slug": "lillia",
  "skills": [
   {
    "key": "P",
    "name": "꿈나무 지팡이",
    "easy": "스킬로 적을 맞히면 계속 피해를 주고 회복해요",
    "detail": "챔피언 또는 몬스터에게 스킬이 적중하면 지속시간 동안 최대 체력에 비례한 피해를 추가로 입힙니다.",
    "sprite": "passive2.png",
    "x": 96,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_P1.jpg"
   },
   {
    "key": "Q",
    "name": "뾰로롱 강타",
    "easy": "빙 돌며 바깥쪽으로 더 세게 때려요",
    "detail": "기본 지속 효과로 스킬이 적에게 적중하면 릴리아의 이동 속도가 중첩되어 증가합니다. 사용 시 근처 적에게 마법 피해를 입히고 가장자리에 있는 적에게 추가 고정 피해를 입힙니다.",
    "sprite": "spell8.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_Q1.jpg",
    "cd": "6/5.5/5/4.5/4",
    "mana": "65"
   },
   {
    "key": "W",
    "name": "이익! 쿵!",
    "easy": "앞으로 뛰어 가운데를 세게 내려쳐요",
    "detail": "릴리아가 근처 적에게 피해를 입힙니다. 중심에 있는 적에게는 더 큰 피해를 입힙니다.",
    "sprite": "spell8.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_W1.jpg",
    "cd": "14/13/12/11/10",
    "mana": "50"
   },
   {
    "key": "E",
    "name": "데굴데굴 씨앗",
    "easy": "멀리까지 굴러가는 씨앗으로 적을 느리게 해요",
    "detail": "릴리아가 씨앗을 던져 적중한 적에게 피해를 입히고 둔화시킵니다. 씨앗은 벽 또는 대상에 부딪힐 때까지 굴러갑니다.",
    "sprite": "spell8.png",
    "x": 192,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_E1.jpg",
    "cd": "12",
    "mana": "70"
   },
   {
    "key": "R",
    "name": "감미로운 자장가",
    "easy": "최근 스킬을 맞힌 적들을 잠재워요",
    "detail": "릴리아가 꿈가루가 묻은 적을 전부 졸음 상태에 빠뜨린 뒤 잠들게 합니다. 피해를 입어 깨어난 적은 추가 피해를 입습니다.",
    "sprite": "spell8.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0876/ability_0876_R1.jpg",
    "cd": "150/130/110",
    "mana": "50"
   }
  ],
  "combos": [
   [
    [
     "평",
     "Q",
     "이동"
    ],
    "달리며 원의 바깥쪽에 적이 걸리게 거리를 맞춰요.",
    "거리를 벌리며 앞줄을 때릴 때"
   ],
   [
    [
     "E",
     "R",
     "W"
    ],
    "공을 맞히고 잠이 든 뒤 W 중앙으로 깨워요.",
    "멀리서 재운 적을 마무리할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/lillia/combos"
 },
 "skills/Lissandra": {
  "slug": "lissandra",
  "skills": [
   {
    "key": "P",
    "name": "냉기의 지배",
    "easy": "근처에서 죽은 적이 얼음 인형이 되어 적을 쫓아가 터져요",
    "detail": "리산드라 주변의 적 챔피언이 쓰러지면 얼음 노예가 됩니다. 얼음 노예는 주변의 적을 모두 둔화시키고 잠시 후 극도로 차가운 냉기에 의해 폭발하며 마법 피해를 입힙니다.",
    "sprite": "passive2.png",
    "x": 144,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_P1.jpg"
   },
   {
    "key": "Q",
    "name": "얼음 파편",
    "easy": "얼음이 첫 적에게 맞으면 뒤로 퍼져요",
    "detail": "적을 맞히면 부서지는 얼음창을 던져 마법 피해를 입히고 이동 속도를 늦춥니다. 파편들이 대상을 꿰뚫고 나가, 여기에 맞는 다른 적들에게도 동일한 피해를 입힙니다.",
    "sprite": "spell8.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_Q1.jpg",
    "cd": "7/6/5/4/3",
    "mana": "55/60/65/70/75"
   },
   {
    "key": "W",
    "name": "서릿발",
    "easy": "내 주변 적의 발을 묶어요",
    "detail": "주변 적들을 꽁꽁 얼려 마법 피해를 입히면서 발을 묶습니다.",
    "sprite": "spell8.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_W1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "40"
   },
   {
    "key": "E",
    "name": "얼음갈퀴 길",
    "easy": "얼음 손을 날리고 다시 누르면 그곳으로 이동해요",
    "detail": "리산드라가 마법 피해를 주는 얼음갈퀴를 생성합니다. 이 스킬을 다시 시전하면 리산드라가 얼음갈퀴의 현재 위치로 순간이동합니다.",
    "sprite": "spell8.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_E1.jpg",
    "cd": "24/21/18/15/12",
    "mana": "80/85/90/95/100"
   },
   {
    "key": "R",
    "name": "얼음 무덤",
    "easy": "적을 얼리거나 나를 얼려 공격을 피하고 회복해요",
    "detail": "적 챔피언에게 시전하면 대상이 꽁꽁 얼면서 기절합니다. 리산드라에게 시전하면 몸을 어둠의 얼음으로 감싸, 공격할 수 없는 무적 상태가 된 채로 자신을 치유합니다. 그 다음 어둠의 얼음이 대상에게서 번져나가 적들에게 마법 피해를 주며 이동 속도를 늦춥니다.",
    "sprite": "spell8.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0127/ability_0127_R1.jpg",
    "cd": "120/100/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "E",
     "W",
     "Q"
    ],
    "발톱을 보낸 뒤 적 옆에 도착하면 이동해 묶고 얼음을 날려요.",
    "거리를 좁혀 여러 명을 묶을 때"
   ],
   [
    [
     "W",
     "Q",
     "자기R"
    ],
    "적 사이에서 먼저 묶고 집중 공격이 시작되면 자신에게 궁을 써요.",
    "적 한가운데서 집중 공격을 받을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/lissandra/combos"
 },
 "skills/Locke": {
  "slug": "locke",
  "skills": [
   {
    "key": "P",
    "name": "은빛 말뚝",
    "easy": "체력이 적은 적에게 평타가 더 강해요",
    "detail": "기본 공격 적중 시 추가 마법 피해를 입힙니다. 피해량은 적이 잃은 체력에 비례해 증가합니다.",
    "sprite": "passive2.png",
    "x": 192,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_P1.jpg"
   },
   {
    "key": "Q",
    "name": "의식용 대못",
    "easy": "대못으로 표시한 적을 평타로 때려 추가 피해를 줘요",
    "detail": "로크가 영혼의 대못을 여러 개 준비하고 던져 적중한 적에게 피해를 입히고 표식을 남깁니다. 로크는 기본 공격으로 표식을 소모하고 추가 피해를 입힐 수 있습니다.",
    "sprite": "spell8.png",
    "x": 0,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_Q1.jpg",
    "cd": "10/9/8/7/6",
    "mana": "70"
   },
   {
    "key": "W",
    "name": "영혼 점화",
    "easy": "체력을 쓰고 빨라졌다가 받은 피해 일부를 회복해요",
    "detail": "로크가 자신의 영혼을 불태워 공격 속도와 이동 속도를 얻고 자신에게 피해를 입힙니다. 지속시간이 끝나면 로크는 효과 지속시간 동안 받은 피해량의 일부를 회복합니다.",
    "sprite": "spell8.png",
    "x": 48,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_W1.jpg",
    "cd": "18/17/16/15/14",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "E",
    "name": "잿빛 추격",
    "easy": "순간이동 후 적에게 돌진하며 길 위의 적을 때려요",
    "detail": "로크가 지정한 위치로 순간이동한 후 다음 대상에게 돌진해 공격하며, 경로상의 적에게 피해를 입힙니다.",
    "sprite": "spell8.png",
    "x": 96,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_E1.jpg",
    "cd": "10",
    "mana": "30/40/50/60/70"
   },
   {
    "key": "R",
    "name": "연옥",
    "easy": "유물을 던져 적을 가두고 약해진 적을 처형해요",
    "detail": "로크가 적을 구속하는 유물을 던져 적중한 적에게 피해를 입히고 경우에 따라 처형합니다. 로크는 적 챔피언을 봉인해 추가 위력을 얻습니다.",
    "sprite": "spell8.png",
    "x": 144,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0805/ability_0805_R1.jpg",
    "cd": "120/100/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "평",
     "W",
     "평"
    ],
    "대못 표식을 평타로 터뜨리고 안전하게 때릴 수 있을 때만 W를 켜요.",
    "안전하게 평타를 이어갈 수 있을 때"
   ],
   [
    [
     "E",
     "Q",
     "평",
     "R"
    ],
    "접근한 뒤 표식 피해부터 넣고 체력이 적어진 적을 봉인해요.",
    "도망가기 전에 붙어서 봉인할 때"
   ]
  ]
 },
 "skills/Lucian": {
  "slug": "lucian",
  "skills": [
   {
    "key": "P",
    "name": "빛의 사수",
    "easy": "스킬을 쓰고 평타를 치면 두 발이 나가요",
    "detail": "루시안이 스킬을 사용할 때마다 다음 공격이 2연속으로 발사됩니다. 아군이 루시안에게 회복 또는 보호막 효과를 부여하거나, 근처 적 챔피언이 이동 불가 상태가 되면 루시안의 다음 기본 공격 2회가 추가 마법 피해를 입힙니다.",
    "sprite": "passive2.png",
    "x": 240,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_P1.jpg"
   },
   {
    "key": "Q",
    "name": "꿰뚫는 빛",
    "easy": "적 하나를 조준해 뒤쪽까지 관통해요",
    "detail": "루시안이 대상을 관통하는 빛 줄기를 발사합니다.",
    "sprite": "spell8.png",
    "x": 192,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_Q1.jpg",
    "cd": "9/8/7/6/5",
    "mana": "48/56/64/72/80"
   },
   {
    "key": "W",
    "name": "타는 불길",
    "easy": "빛을 묻힌 적을 때리면 빨라져요",
    "detail": "루시안이 별 모양으로 폭발하여 적에게 표식을 남기는 미사일을 발사합니다. 미사일에 맞은 적은 잠시 위치가 드러나며 표식이 남아 있는 적을 공격하면 루시안의 이동 속도가 상승합니다.",
    "sprite": "spell8.png",
    "x": 240,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_W1.jpg",
    "cd": "14/13/12/11/10",
    "mana": "60"
   },
   {
    "key": "E",
    "name": "끈질긴 추격",
    "easy": "짧게 돌진해요. 강화 평타를 맞히면 더 자주 써요",
    "detail": "루시안이 짧은 거리를 빠르게 돌진합니다. 빛의 사수 스킬로 공격하면 끈질긴 추격의 재사용 대기시간이 감소합니다.",
    "sprite": "spell8.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_E1.jpg",
    "cd": "16/15.5/15/14.5/14",
    "mana": "32/24/16/8/0"
   },
   {
    "key": "R",
    "name": "빛의 심판",
    "easy": "움직이면서 한 방향으로 계속 총을 쏴요",
    "detail": "루시안의 무기에서 총알이 난사됩니다.",
    "sprite": "spell8.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0236/ability_0236_R1.jpg",
    "cd": "110/100/90",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "평",
     "Q",
     "평",
     "E",
     "평"
    ],
    "스킬 뒤에는 두 발이 모두 나간 것을 보고 다음 스킬을 써요.",
    "평타 거리에서 연속으로 때릴 때"
   ],
   [
    [
     "W",
     "E",
     "평",
     "R"
    ],
    "표식을 맞히고 옆으로 움직인 뒤 도망가는 방향을 따라 궁을 쏴요.",
    "멀어지는 적을 쫓으며 쏠 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/lucian/combos"
 },
 "skills/Lulu": {
  "slug": "lulu",
  "skills": [
   {
    "key": "P",
    "name": "요정 친구 픽스",
    "easy": "요정이 평타를 따라 쏴요",
    "detail": "픽스는 현재 따라다니는 챔피언이 적 유닛을 공격할 때마다 함께 마법 광선을 발사합니다. 이 마법 광선은 목표를 추적하지만, 다른 유닛이 막아서 대신 맞을 수 있습니다.",
    "sprite": "passive2.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_P1.jpg"
   },
   {
    "key": "Q",
    "name": "반짝반짝 창",
    "easy": "나와 요정이 같이 창을 날려 적을 느리게 해요",
    "detail": "픽스와 룰루가 각각 마법 화살을 하나씩 발사하여 맞는 적에게 피해를 입히고 둔화시킵니다.",
    "sprite": "spell8.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_Q1.jpg",
    "cd": "7",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "W",
    "name": "변덕쟁이",
    "easy": "아군을 빠르게 하거나 적을 동물로 바꿔 공격을 막아요",
    "detail": "아군에게 사용하면 잠깐 동안 대상의 공격 속도와 이동 속도가 상승합니다. 적에게 시전하면 기본 공격이나 스킬 시전이 불가능한 귀여운 생물로 변합니다.",
    "sprite": "spell8.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_W1.jpg",
    "cd": "18",
    "mana": "65"
   },
   {
    "key": "E",
    "name": "도와줘, 픽스!",
    "easy": "요정을 아군에게 보내 보호하거나 적에게 붙여 공격해요",
    "detail": "아군에게 시전하면 픽스가 대상에게 점프하여 보호막을 씌워줍니다. 그 다음 대상을 따라다니며 공격을 돕습니다. 적에게 시전하면 픽스가 대상에게 점프하여 피해를 줍니다. 그 다음 대상을 따라다니며 위치를 확인할 수 있도록 해 줍니다.",
    "sprite": "spell8.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_E1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "R",
    "name": "급성장",
    "easy": "아군을 크게 키워 체력을 늘리고 주변 적을 띄워요",
    "detail": "룰루가 아군의 몸집을 키우며 근처의 적들을 공중으로 띄워올리고, 아군의 체력을 대폭 높여줍니다. 이후 몇 초 동안 해당 아군에게 오라가 생겨 근처의 적들은 속도가 느려집니다.",
    "sprite": "spell8.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0117/ability_0117_R1.jpg",
    "cd": "120/100/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q"
    ],
    "적이나 앞쪽 아군에게 픽스를 붙여 그 위치에서 창을 날려요.",
    "앞에 있는 대상 너머로 견제할 때"
   ],
   [
    [
     "W",
     "E",
     "R"
    ],
    "들어온 적을 변이시키고 아군을 보호해요. 적이 가까울 때 아군을 키워 띄워요.",
    "우리 딜러에게 암살자가 붙었을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/lulu/combos"
 },
 "skills/Lux": {
  "slug": "lux",
  "skills": [
   {
    "key": "P",
    "name": "광채",
    "easy": "스킬로 빛을 묻힌 적을 평타로 때리면 더 아파요",
    "detail": "럭스의 공격 스킬은 몇 초 동안 적을 빛의 에너지로 가득 채웁니다. 럭스의 기본 공격으로 이 에너지를 불태우면 적은 럭스의 레벨에 비례하는 추가 마법 피해를 받습니다.",
    "sprite": "passive2.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_P1.jpg",
    "tip": "표시를 터뜨리려다 맞을 거리라면 평타를 욕심내지 않아도 돼요."
   },
   {
    "key": "Q",
    "name": "빛의 속박",
    "easy": "일직선으로 최대 두 명을 묶어요",
    "detail": "럭스가 빛의 구를 발사하여 최대 2명의 적 유닛을 속박하며 피해를 입힙니다.",
    "sprite": "spell8.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_Q1.jpg",
    "cd": "10",
    "mana": "50",
    "tip": "최대 두 명을 묶어요. 적 앞에 미니언이 한 마리뿐이면 그대로 쏴도 돼요."
   },
   {
    "key": "W",
    "name": "프리즘 보호막",
    "easy": "돌아오는 지팡이가 지나간 아군에게 보호막을 줘요",
    "detail": "럭스가 마법봉을 던져 아군 주변의 빛을 구부리며 적의 공격으로부터 보호해줍니다.",
    "sprite": "spell8.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_W1.jpg",
    "cd": "12/11.5/11/10.5/10",
    "mana": "60/65/70/75/80",
    "tip": "아군이 모인 방향으로 던지고 돌아올 때 한 번 더 스치도록 위치를 잡아요."
   },
   {
    "key": "E",
    "name": "광휘의 특이점",
    "easy": "적을 느리게 만드는 구역을 깔고 다시 눌러 터뜨려요",
    "detail": "지정한 지역에 뒤틀린 빛의 구체를 띄워 주변 적의 속도를 늦춥니다. 럭스는 이 빛을 폭발시켜 피해를 입힐 수 있습니다.",
    "sprite": "spell8.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_E1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "70/80/90/100/110",
    "tip": "수풀 시야를 확인하거나 적의 퇴로를 늦추려면 바로 터뜨리지 말고 잠깐 두세요."
   },
   {
    "key": "R",
    "name": "최후의 섬광",
    "easy": "멀리까지 일직선으로 강한 빛을 쏴요",
    "detail": "럭스가 에너지를 모아 빛 기둥을 발사하며 목표 지역에 있는 모든 대상에게 피해를 입힙니다. 또한 이는 럭스의 기본 지속 효과 스킬을 발동시키고 광채 효과의 지속시간을 갱신합니다.",
    "sprite": "spell8.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0099/ability_0099_R1.jpg",
    "cd": "60/50/40",
    "mana": "100",
    "tip": "Q를 맞힌 직후 조준하면 표식을 터뜨리면서 다시 남길 수 있어요."
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "E"
    ],
    "먼저 장판으로 늦춰 속박을 맞히고 터뜨려요.",
    "움직이는 적을 느리게 만들어 묶을 때"
   ],
   [
    [
     "Q",
     "E",
     "R",
     "E"
    ],
    "속박 중 장판을 놓고 궁을 쏜 뒤 표식과 함께 장판을 터뜨려요.",
    "속박에 걸린 적을 한 번에 잡을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/lux/combos"
 },
 "skills/Malphite": {
  "slug": "malphite",
  "skills": [
   {
    "key": "P",
    "name": "화강암 방패",
    "easy": "한동안 맞지 않으면 보호막이 다시 생겨요",
    "detail": "말파이트는 여러 겹의 돌로 감싸여 있어 자신의 최대 체력 10%만큼의 피해를 흡수할 수 있습니다. 말파이트가 몇 초 동안 공격 받지 않으면 보호막이 재생성됩니다.",
    "sprite": "passive2.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_P1.jpg"
   },
   {
    "key": "Q",
    "name": "지진의 파편",
    "easy": "돌을 날려 적을 늦추고 나는 빨라져요",
    "detail": "말파이트가 땅을 통해 대지의 조각을 날려 피해를 입히며 3초 동안 이동 속도를 훔칩니다.",
    "sprite": "spell8.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_Q1.jpg",
    "cd": "8",
    "mana": "70/75/80/85/90"
   },
   {
    "key": "W",
    "name": "천둥소리",
    "easy": "더 단단해지고 평타로 주변까지 때려요",
    "detail": "말파이트가 굉음을 내며 공격합니다. 이후 수 초 동안 말파이트의 공격이 전방에 여진을 일으킵니다.",
    "sprite": "spell8.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_W1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "30/35/40/45/50"
   },
   {
    "key": "E",
    "name": "지면 강타",
    "easy": "땅을 찍어 주변 적이 평타를 느리게 치게 해요",
    "detail": "말파이트가 땅을 내리쳐 충격파를 만들어 냅니다. 충격파는 말파이트 방어력의 일부에 해당하는 마법 피해를 입히며, 이에 맞은 적은 잠시 동안 공격 속도가 감소합니다.",
    "sprite": "spell8.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_E1.jpg",
    "cd": "7",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "R",
    "name": "멈출 수 없는 힘",
    "easy": "거침없이 날아가 주변 적들을 띄워요",
    "detail": "말파이트가 목표 위치로 돌진하여 적에게 피해를 입히고 공중으로 띄워 올립니다.",
    "sprite": "spell8.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0054/ability_0054_R1.jpg",
    "cd": "130/115/100",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "평",
     "W",
     "평"
    ],
    "이동 속도를 뺏어 붙고 평타 직후 W로 한 번 더 때려요.",
    "이동 속도를 뺏어 짧게 싸울 때"
   ],
   [
    [
     "R",
     "E",
     "W",
     "평"
    ],
    "원딜을 띄우자마자 E로 공격 속도를 낮춰 반격을 줄여요.",
    "상대 원딜을 덮쳐 한타를 열 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/malphite/combos"
 },
 "skills/Malzahar": {
  "slug": "malzahar",
  "skills": [
   {
    "key": "P",
    "name": "공허 태세",
    "easy": "잠시 공격받지 않으면 다음 공격과 방해 효과를 막을 준비가 돼요",
    "detail": "일정 시간 동안 군중 제어기에 적중당하거나 피해를 입지 않으면 받는 피해량이 큰 폭으로 감소하고 군중 제어기에 면역이 됩니다. 이 효과는 피해를 입거나 군중 제어기에 적중당하면 잠시 후 사라집니다.",
    "sprite": "passive2.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_P1.jpg"
   },
   {
    "key": "Q",
    "name": "공허의 부름",
    "easy": "양쪽에서 빛이 나와 적이 잠시 스킬을 못 쓰게 해요",
    "detail": "말자하가 공허로 이어지는 두 개의 문을 엽니다. 얼마 뒤 문에서 투사체가 발사되어 적에게 마법 피해를 입히고 침묵 효과를 부여합니다.",
    "sprite": "spell8.png",
    "x": 0,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_Q1.jpg",
    "cd": "6",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "W",
    "name": "공허의 무리",
    "easy": "작은 벌레들을 불러 대신 때리게 해요",
    "detail": "말자하가 공허충을 소환해 주변 적을 공격하게 합니다.",
    "sprite": "spell8.png",
    "x": 48,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_W1.jpg",
    "cd": "8",
    "mana": "40/45/50/55/60"
   },
   {
    "key": "E",
    "name": "재앙의 환상",
    "easy": "계속 피해를 주고 적이 죽으면 옆으로 옮겨가요",
    "detail": "말자하가 대상의 머릿속에 최후의 광경을 보여주며 지속적으로 피해를 입힙니다. 말자하가 대상에게 다른 스킬을 사용하면 환상의 지속시간이 초기화됩니다. 이 동안 대상이 쓰러지면 환상은 주변 적에게 옮겨가고, 말자하는 마나를 획득합니다. 말자하의 공허충은 환상으로 오염된 대상에게 몰려갑니다.",
    "sprite": "spell8.png",
    "x": 96,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_E1.jpg",
    "cd": "11/10/9/8/7",
    "mana": "60/70/80/90/100"
   },
   {
    "key": "R",
    "name": "황천의 손아귀",
    "easy": "한 명을 제압해요. 누르고 있는 동안 나도 움직이면 안 돼요",
    "detail": "말자하가 공허의 정수를 쏟아부어 적 챔피언을 제압하고 지대를 생성해 내부의 적에게 피해를 입힙니다.",
    "sprite": "spell8.png",
    "x": 144,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0090/ability_0090_R1.jpg",
    "cd": "140/110/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "W",
     "Q"
    ],
    "전염을 붙이고 공허충을 부른 뒤 Q를 맞혀 전염을 연장해요.",
    "한 명에게 지속 피해를 오래 줄 때"
   ],
   [
    [
     "E",
     "W",
     "R"
    ],
    "아군이 때릴 사거리에 있을 때 제압하고 끝날 때까지 움직이지 않아요.",
    "아군 앞에서 위험한 적을 멈출 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/malzahar/combos"
 },
 "skills/Maokai": {
  "slug": "maokai",
  "skills": [
   {
    "key": "P",
    "name": "마법 흡수",
    "easy": "가끔 평타를 치면 체력이 차요",
    "detail": "마오카이는 기본 지속 효과로 기본 공격 시 체력을 회복하고 추가 피해를 입힙니다. 적 스킬에 맞거나 직접 스킬을 사용하면 기본 지속 효과의 재사용 대기시간이 감소합니다.",
    "sprite": "passive2.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_P1.jpg"
   },
   {
    "key": "Q",
    "name": "덤불 주먹",
    "easy": "가까운 적을 밀고 앞쪽 적을 느리게 해요",
    "detail": "마오카이가 충격파를 일으켜 근처의 적을 뒤로 날려버리고 마법 피해를 입히며 둔화시킵니다.",
    "sprite": "spell8.png",
    "x": 192,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_Q1.jpg",
    "cd": "7/6.5/6/5.5/5",
    "mana": "40"
   },
   {
    "key": "W",
    "name": "뒤틀린 전진",
    "easy": "뿌리로 변해 적에게 따라붙어 묶어요",
    "detail": "마오카이가 움직이는 뿌리 덩어리로 변신해 대상에게 도약해 속박합니다. 이때 마오카이는 대상으로 지정할 수 없습니다.",
    "sprite": "spell8.png",
    "x": 240,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_W1.jpg",
    "cd": "14/13/12/11/10",
    "mana": "60"
   },
   {
    "key": "E",
    "name": "묘목 던지기",
    "easy": "묘목을 던져 적을 쫓게 해요. 수풀에 던지면 더 강해요",
    "detail": "마오카이가 묘목을 던져 해당 지역을 감시하게 합니다. 수풀에서는 효과가 향상됩니다.",
    "sprite": "spell8.png",
    "x": 288,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_E1.jpg",
    "cd": "18/17/16/15/14",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "R",
    "name": "대자연의 마수",
    "easy": "넓게 뿌리를 보내 닿는 적들을 묶어요",
    "detail": "마오카이가 나뭇가지와 가시로 된 거대 벽을 소환합니다. 벽은 천천히 전진하며 벽에 닿은 적에게 피해를 입히고 속박합니다.",
    "sprite": "spell8.png",
    "x": 336,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0057/ability_0057_R1.jpg",
    "cd": "130/110/90",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "W",
     "이동",
     "Q"
    ],
    "묶은 적 뒤로 살짝 돌아 우리 팀 방향으로 밀어요.",
    "앞에 나온 적을 아군 쪽으로 밀 때"
   ],
   [
    [
     "R",
     "W",
     "Q"
    ],
    "뿌리를 피해 옆으로 도는 적에게 붙어 다시 뿌리 쪽으로 밀어요.",
    "궁을 옆으로 피하는 적을 잡을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/maokai/combos"
 },
 "skills/MasterYi": {
  "slug": "masteryi",
  "skills": [
   {
    "key": "P",
    "name": "2연속 공격",
    "easy": "몇 번 때릴 때마다 두 번씩 베어요",
    "detail": "마스터 이는 몇 차례 연속으로 기본 공격을 한 이후에 2번 연속 공격합니다.",
    "sprite": "passive2.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_P1.jpg"
   },
   {
    "key": "Q",
    "name": "일격 필살",
    "easy": "사라지면서 적들을 빠르게 베고 다시 나타나요",
    "detail": "마스터 이가 전장을 순식간에 가로질러 여러 명의 적 유닛에게 물리 피해를 입히며, 그동안 대상으로 지정할 수 없는 상태가 됩니다. 일격 필살은 치명타가 발동하며 몬스터에게 추가 물리 피해를 입힐 수 있습니다. 기본 공격을 하면 일격 필살의 재사용 대기시간이 감소합니다.",
    "sprite": "spell8.png",
    "x": 384,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_Q1.jpg",
    "cd": "20/19.5/19/18.5/18",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "W",
    "name": "명상",
    "easy": "가만히 정신을 집중해 피해를 줄이고 회복해요",
    "detail": "마스터 이가 정신을 집중하며 체력을 회복해, 짧은 시간 동안 받는 피해량이 감소합니다. 정신을 집중하는 동안 매초 2연속 공격 중첩을 얻고 최후의 전사와 우주류 검술의 남은 지속시간이 일시 정지됩니다.",
    "sprite": "spell8.png",
    "x": 432,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_W1.jpg",
    "cd": "10",
    "mana": "40"
   },
   {
    "key": "E",
    "name": "우주류 검술",
    "easy": "평타에 방어력을 무시하는 피해를 더해요",
    "detail": "기본 공격에 추가 고정 피해가 적용됩니다.",
    "sprite": "spell9.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_E1.jpg",
    "cd": "14"
   },
   {
    "key": "R",
    "name": "최후의 전사",
    "easy": "빠르게 달리고 때리며 둔화를 무시해요",
    "detail": "마스터 이가 엄청난 속도로 이동하며 순간적으로 자신의 이동 속도와 공격 속도를 높이고 모든 둔화 효과에 대해 면역이 됩니다. 스킬이 활성화된 동안 적 챔피언을 처치하거나 어시스트를 올리면 최후의 전사 지속시간이 늘어납니다. 적 챔피언을 처치하거나 어시스트를 올리면 기본 지속 효과로 다른 스킬들의 재사용 대기시간이 감소합니다.",
    "sprite": "spell9.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0011/ability_0011_R1.jpg",
    "cd": "85",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "R",
     "E",
     "평",
     "Q"
    ],
    "걸어서 때릴 수 있다면 먼저 평타를 쓰고 적이 반격할 때 Q로 피해요.",
    "걸어서 닿는 적을 끝까지 추격할 때"
   ],
   [
    [
     "평",
     "W",
     "평"
    ],
    "평타 뒤 명상으로 큰 피해 한 번을 줄이고 다시 공격해요.",
    "맞붙은 적의 강한 한 방을 버틸 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/masteryi/combos"
 },
 "skills/Mel": {
  "slug": "mel",
  "skills": [
   {
    "key": "P",
    "name": "이글거리는 광휘",
    "easy": "스킬 뒤 평타가 강해지고 표식이 쌓인 적을 마무리해요",
    "detail": "멜이 스킬을 사용할 때마다 다음 기본 공격 시 투사체가 3개 (최대 9개) 추가됩니다. 멜이 스킬 또는 기본 공격으로 피해를 입히면 무한히 중첩할 수 있는 압도를 적용합니다. 압도 피해가 충분한 상태에서 멜의 공격이 적에게 적중하면 중첩을 소모하여 대상을 처형합니다.",
    "sprite": "passive2.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_P1.jpg"
   },
   {
    "key": "Q",
    "name": "빛의 폭격",
    "easy": "작은 빛 여러 발을 한곳에 쏟아요",
    "detail": "멜이 투사체를 퍼부어 마법 피해를 입힙니다. 적 챔피언을 맞히면 이 스킬의 재사용 대기시간이 감소합니다.",
    "sprite": "spell9.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_Q1.jpg",
    "cd": "10/9/8/7/6",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "W",
    "name": "반박",
    "easy": "날아오는 적의 공격을 되돌려요",
    "detail": "멜이 굴절 파장을 방출해 충돌하는 적의 투사체를 파괴하고 마법 미사일로 반격합니다. 또한 파장은 멜과 아군에게 보호막을 씌우고 이동 속도를 부여합니다.",
    "sprite": "spell9.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_W1.jpg",
    "cd": "30/28.5/27/25.5/24",
    "mana": "100/75/50/25/0"
   },
   {
    "key": "E",
    "name": "태양 올가미",
    "easy": "구슬 중앙에 맞은 적은 묶이고 주변은 느려져요",
    "detail": "멜이 전방으로 찬란한 구체를 발사하여 중심에 있는 적을 속박하는 한편 그 주변에 있는 적을 둔화시키며 지속 피해를 입힙니다.",
    "sprite": "spell9.png",
    "x": 192,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_E1.jpg",
    "cd": "11/10.5/10/9.5/9",
    "mana": "40/50/60/70/80"
   },
   {
    "key": "R",
    "name": "황금 일식",
    "easy": "표식이 있는 모든 적 챔피언에게 피해를 줘요",
    "detail": "멜이 압도 중첩이 적용된 모든 적을 거리와 상관없이 공격하여 압도 중첩당 추가 피해를 입힙니다. 황금 일식의 레벨이 높을수록 압도의 피해가 커집니다.",
    "sprite": "spell9.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0800/ability_0800_R1.jpg",
    "cd": "120/90/60",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "평"
    ],
    "속박 중앙이 맞으면 움직이지 못하는 위치에 탄막을 모아요.",
    "정면에서 한 명의 발을 묶을 때"
   ],
   [
    [
     "Q",
     "평",
     "E",
     "R"
    ],
    "스킬 뒤 평타로 표식을 쌓고 처형 표시가 뜬 적을 마무리해요.",
    "표식이 쌓인 적을 마무리할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/mel/combos"
 },
 "skills/Milio": {
  "slug": "milio",
  "skills": [
   {
    "key": "P",
    "name": "타오르는 힘",
    "easy": "아군에게 스킬을 쓰면 그 아군의 다음 공격에 불이 붙어요",
    "detail": "밀리오의 스킬에 닿은 아군은 다음 공격으로 큰 추가 피해를 입히고 대상을 불태웁니다.",
    "sprite": "passive2.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_P1.jpg"
   },
   {
    "key": "Q",
    "name": "초특급 불꽃 킥",
    "easy": "불꽃 공으로 적을 밀고 뒤쪽까지 터뜨려요",
    "detail": "적을 밀쳐내는 공을 걷어찹니다. 적중한 공은 위로 날아가 적을 향해 떨어지며 충돌한 영역 주변에 있는 적들에게 피해를 입히고 둔화시킵니다.",
    "sprite": "spell9.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_Q1.jpg",
    "cd": "10",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "W",
    "name": "아늑한 모닥불",
    "easy": "모닥불 근처 아군을 회복시키고 사거리를 늘려요",
    "detail": "아군을 회복시키고 공격 사거리를 증가시키는 구역을 만듭니다. 이 구역은 스킬을 사용한 지점에서 가장 가까운 아군을 따라다닙니다.",
    "sprite": "spell9.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_W1.jpg",
    "cd": "29/27/25/23/21",
    "mana": "90/100/110/120/130"
   },
   {
    "key": "E",
    "name": "따스한 포옹",
    "easy": "아군에게 보호막을 주고 빠르게 해요",
    "detail": "아군 한 명에게 보호막을 부여해 잠시 동안 이동 속도를 높여줍니다. 이 스킬은 2회까지 충전됩니다.",
    "sprite": "spell9.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_E1.jpg",
    "mana": "50/60/70/80/90"
   },
   {
    "key": "R",
    "name": "생명의 온기",
    "easy": "근처 아군을 회복시키고 방해 효과를 풀어줘요",
    "detail": "치유의 불꽃을 보내 범위 내 아군의 체력을 회복시키고 군중 제어 효과를 제거합니다.",
    "sprite": "spell9.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0902/ability_0902_R1.jpg",
    "cd": "160/145/130",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "W",
     "E"
    ],
    "아군 원딜이 치기 시작할 때 사거리를 늘리고 두 번째 보호막은 나눠 줘요.",
    "아군 원딜이 자리를 잡고 쏠 때"
   ],
   [
    [
     "Q",
     "E"
    ],
    "달려온 적을 공으로 밀고 물린 아군에게 보호막과 속도를 줘요.",
    "아군에게 적이 돌진했을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/milio/combos"
 },
 "skills/MissFortune": {
  "slug": "missfortune",
  "skills": [
   {
    "key": "P",
    "name": "사랑의 한 방",
    "easy": "때리던 적을 바꿀 때마다 첫 평타가 더 아파요",
    "detail": "미스 포츈은 새로운 대상에게 기본 공격을 가할 때마다 추가 물리 피해를 입힙니다.",
    "sprite": "passive2.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_P1.jpg"
   },
   {
    "key": "Q",
    "name": "한 발에 두 놈",
    "easy": "총알이 튕겨 첫 대상 뒤의 적까지 맞아요",
    "detail": "미스 포츈이 하나의 대상에게 총알을 쏘아 대상과 대상 뒤에 있는 적에게 피해를 입힙니다. 두 번 모두에 사랑의 한 방이 적용될 수 있습니다.",
    "sprite": "spell9.png",
    "x": 0,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_Q1.jpg",
    "cd": "7/6/5/4/3",
    "mana": "40"
   },
   {
    "key": "W",
    "name": "활보",
    "easy": "빠르게 달리고 누르면 평타도 빨라져요",
    "detail": "미스 포츈은 얼마 동안 피해를 입지 않으면 이동 속도가 점점 올라갑니다. 이 스킬을 활성화하면 잠깐 동안 미스 포츈의 공격 속도가 높아집니다. 재사용 대기 중일 때는 사랑의 한 방을 활용해 활보의 재사용 대기시간을 줄일 수 있습니다.",
    "sprite": "spell9.png",
    "x": 48,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_W1.jpg",
    "cd": "12",
    "mana": "45"
   },
   {
    "key": "E",
    "name": "총알은 비를 타고",
    "easy": "총알 비를 내려 적을 느리게 해요",
    "detail": "미스 포츈이 총알을 퍼부어 지정 지역의 시야를 밝힙니다. 해당 위치에 있는 적은 여러 차례 피해를 입고 이동 속도가 느려집니다.",
    "sprite": "spell9.png",
    "x": 96,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_E1.jpg",
    "cd": "18/17/16/15/14",
    "mana": "80"
   },
   {
    "key": "R",
    "name": "쌍권총 난사",
    "easy": "제자리에서 부채꼴로 총알을 쏟아부어요",
    "detail": "미스 포츈이 정면에 원뿔 형태로 수백 발의 총알을 난사해 적에게 대량의 피해를 입힙니다. 쌍권총 난사는 매회 발사 시 각각 치명타가 적용될 수 있습니다.",
    "sprite": "spell9.png",
    "x": 144,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0021/ability_0021_R1.jpg",
    "cd": "120/110/100",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "평",
     "Q",
     "평"
    ],
    "첫 대상을 바꿔 가며 쏘고 미니언 뒤에 적이 있으면 튕기는 각을 노려요.",
    "미니언 뒤에 숨은 적을 견제할 때"
   ],
   [
    [
     "E",
     "R"
    ],
    "좁은 길을 늦춘 뒤 부채꼴로 덮어요. 궁이 끝날 때까지 이동하지 마세요.",
    "좁은 길에 적이 모여 있을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/missfortune/combos"
 },
 "skills/MonkeyKing": {
  "slug": "monkeyking",
  "skills": [
   {
    "key": "P",
    "name": "바위 피부",
    "easy": "싸울수록 방어력과 체력 회복이 좋아져요",
    "detail": "오공이 챔피언 및 몬스터와 싸우는 동안 방어력이 점점 높아지며 최대 체력 재생 효과를 얻습니다.",
    "sprite": "passive2.png",
    "x": 240,
    "y": 96,
    "sources": []
   },
   {
    "key": "Q",
    "name": "파쇄격",
    "easy": "다음 평타가 멀리 닿고 방어력을 깎아요",
    "detail": "오공의 다음 공격 사거리가 증가하고 추가 피해를 입히며 맞은 대상의 방어력이 몇 초 동안 낮아집니다.",
    "sprite": "spell9.png",
    "x": 192,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_Q1.jpg",
    "cd": "8/7.5/7/6.5/6",
    "mana": "20"
   },
   {
    "key": "W",
    "name": "분신 전사",
    "easy": "분신을 남기며 잠깐 숨어 이동해요",
    "detail": "오공이 잠깐 동안 투명 상태가 되고 지정한 방향으로 돌진하며 근처 적을 공격하는 분신을 남깁니다.",
    "sprite": "spell9.png",
    "x": 240,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_W1.jpg",
    "cd": "22/21/20/19/18",
    "mana": "60/55/50/45/40"
   },
   {
    "key": "E",
    "name": "근두운 급습",
    "easy": "여러 적에게 달려들고 평타가 빨라져요",
    "detail": "오공이 대상에게 돌격하는 동시에 자신의 분신을 만들어 대상 근처에 있는 적들에게 추가 공격을 하여 피해를 줍니다.",
    "sprite": "spell9.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_E1.jpg",
    "cd": "10/9.25/8.5/7.75/7",
    "mana": "30/35/40/45/50"
   },
   {
    "key": "R",
    "name": "회전격",
    "easy": "빙글빙글 돌며 띄워요. 한 번 더 쓸 수 있어요",
    "detail": "오공이 여의봉을 늘린 후 빙빙 휘두르며 이동 속도가 증가합니다. 적중당한 적은 피해를 입고 공중에 떠오릅니다.",
    "sprite": "spell9.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0062/ability_0062_R1.jpg",
    "cd": "130/120/110",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "평",
     "Q"
    ],
    "날아가서 한 대 치고 Q로 다음 공격을 바로 이어 가요.",
    "한 명에게 빠르게 거리를 좁힐 때"
   ],
   [
    [
     "E",
     "W",
     "R",
     "Q",
     "R"
    ],
    "분신도 적 옆에 남도록 짧게 이동해요. 두 번의 회전 사이에 Q를 써요.",
    "뭉친 적을 연달아 띄울 때"
   ]
  ]
 },
 "skills/Mordekaiser": {
  "slug": "mordekaiser",
  "skills": [
   {
    "key": "P",
    "name": "암흑 탄생",
    "easy": "적 챔피언을 세 번 맞히면 내 주변에 피해를 주는 바람이 생겨요",
    "detail": "모데카이저가 적 챔피언이나 몬스터에게 공격 또는 스킬을 3회 적중시키면 강력한 피해를 입히는 오라를 얻고 이동 속도가 증가합니다.",
    "sprite": "passive2.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_P1.jpg"
   },
   {
    "key": "Q",
    "name": "말살",
    "easy": "철퇴로 내려쳐요. 한 명만 맞히면 더 강해요",
    "detail": "모데카이저가 땅에 철퇴를 내리쳐 적중시킨 적에게 각각 피해를 입힙니다. 단일 대상에게 적중 시 피해량이 증가합니다.",
    "sprite": "spell9.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_Q1.jpg",
    "cd": "8/7/6/5/4"
   },
   {
    "key": "W",
    "name": "불멸",
    "easy": "싸우며 모은 힘으로 보호막을 만들고 남으면 회복해요",
    "detail": "모데카이저가 입히거나 받는 피해를 흡수하여 보호막을 충전합니다. 보호막을 소모하여 체력을 회복할 수 있습니다.",
    "sprite": "spell9.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_W1.jpg",
    "cd": "12/11/10/9/8"
   },
   {
    "key": "E",
    "name": "죽음의 손아귀",
    "easy": "거대한 손으로 적들을 당겨요",
    "detail": "모데카이저가 일정 지역에 있는 모든 적을 끌어당깁니다.",
    "sprite": "spell9.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_E1.jpg",
    "cd": "16/14/12/10/8"
   },
   {
    "key": "R",
    "name": "죽음의 세계",
    "easy": "한 명을 다른 세계로 데려가 둘이서만 싸워요",
    "detail": "모데카이저가 대상을 다른 차원으로 끌고 가 능력치의 일부를 훔칩니다. 처치 시 적이 부활할 때까지 훔친 능력치가 유지됩니다.",
    "sprite": "spell9.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0082/ability_0082_R1.jpg",
    "cd": "120/110/100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "평"
    ],
    "끌어오는 자리에 철퇴를 내려치고 평타로 주변 폭풍을 켜요.",
    "앞줄을 끌어와 길게 싸울 때"
   ],
   [
    [
     "E",
     "R",
     "Q"
    ],
    "위험한 적을 떼어내 다른 유닛 없이 혼자 있을 때 내려쳐요.",
    "한타에서 위험한 한 명을 빼낼 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/mordekaiser/combos"
 },
 "skills/Morgana": {
  "slug": "morgana",
  "skills": [
   {
    "key": "P",
    "name": "영혼 흡수",
    "easy": "적 챔피언에게 스킬 피해를 주면 체력이 차요",
    "detail": "모르가나가 적의 영혼을 흡수하여 챔피언, 대형 미니언, 중형 및 대형 정글 몬스터에게 피해를 입힐 때 체력을 회복합니다.",
    "sprite": "passive2.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_P1.jpg"
   },
   {
    "key": "Q",
    "name": "어둠의 속박",
    "easy": "검은 구체를 맞힌 적을 오랫동안 묶어요",
    "detail": "모르가나가 흑마법으로 적을 제자리에 속박하고 적이 유발한 고통을 스스로 느끼게 하여 마법 피해를 입힙니다.",
    "sprite": "spell9.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_Q1.jpg",
    "cd": "10",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "W",
    "name": "고통의 그림자",
    "easy": "바닥에 계속 피해를 주는 장판을 깔아요",
    "detail": "모르가나가 대상 지역에 저주받은 그림자를 펼쳐 검은 원 안에 서 있는 적에게 피해를 입힙니다. 대상은 자신이 잃은 체력에 비례하는 마법 피해를 지속적으로 입습니다.",
    "sprite": "spell9.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_W1.jpg",
    "cd": "12",
    "mana": "70/80/90/100/110"
   },
   {
    "key": "E",
    "name": "칠흑의 방패",
    "easy": "아군에게 마법 피해와 방해 효과를 막는 방패를 줘요",
    "detail": "모르가나가 아군에게 별의 화염이 깃든 보호막을 칩니다. 보호막은 깨질 때까지 마법 피해와 방해 효과를 흡수합니다.",
    "sprite": "spell9.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_E1.jpg",
    "cd": "26/23.5/21/18.5/16",
    "mana": "80"
   },
   {
    "key": "R",
    "name": "영혼의 족쇄",
    "easy": "주변 적과 줄을 연결하고 따라가면 기절시켜요",
    "detail": "모르가나가 날개를 펼치며 천상의 힘을 완전히 해방하여 땅 위로 날아오르고 주변 적 챔피언에게 검은 고통의 사슬을 날립니다. 모르가나의 이동 속도가 증가합니다. 사슬은 이동 속도를 늦추고 처음에 피해를 입히며 시간이 지난 후에도 사슬을 벗어나지 못하는 적을 기절시킵니다.",
    "sprite": "spell9.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0025/ability_0025_R1.jpg",
    "cd": "120/110/100",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "W"
    ],
    "속박이 맞은 발밑에 장판을 바로 깔아 오래 맞게 해요.",
    "멀리서 한 명을 오래 묶어둘 때"
   ],
   [
    [
     "E",
     "R",
     "Q"
    ],
    "자신에게 마법 보호막을 주고 줄이 끊어지기 전 멀어지는 적을 묶어요.",
    "적진에서 방해 스킬을 버티며 묶을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/morgana/combos"
 },
 "skills/Naafiri": {
  "slug": "naafiri",
  "skills": [
   {
    "key": "P",
    "name": "늘어나는 무리",
    "easy": "사냥개들이 내가 때리는 적을 함께 공격해요",
    "detail": "나피리가 자신이 공격하거나 스킬을 사용하는 대상을 함께 공격하는 무리를 소환합니다.",
    "sprite": "passive2.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_P1.jpg"
   },
   {
    "key": "Q",
    "name": "다르킨 단검",
    "easy": "단검을 두 번 던져 같은 적을 맞히면 더 아파요",
    "detail": "나피리가 최대 두 개의 단검을 던져 각 단검으로 출혈을 일으킵니다. 대상이 이미 출혈 상태라면 그 대신 추가 피해를 입힙니다. 무리가 이 스킬에 처음 적중당한 챔피언 또는 몬스터를 향해 도약해 공격합니다.",
    "sprite": "spell9.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_Q1.jpg",
    "cd": "9/8.5/8/7.5/7",
    "mana": "50/60/70/80/90"
   },
   {
    "key": "W",
    "name": "무리의 부름",
    "easy": "잠시 공격을 피하고 사냥개를 불러 강해져요",
    "detail": "나피리가 대상으로 지정할 수 없는 상태가 되고 무리를 강화하며 추가로 무리를 소환하고 이동 속도와 공격력이 증가합니다.",
    "sprite": "spell9.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_W1.jpg",
    "cd": "26/24/22/20/18",
    "mana": "60"
   },
   {
    "key": "E",
    "name": "적출",
    "easy": "짧게 돌진해 사냥개를 불러 모으고 회복시켜요",
    "detail": "나피리가 돌진해 주변 적에게 피해를 입히고 무리를 다시 불러 체력을 최대로 회복시킵니다.",
    "sprite": "spell9.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_E1.jpg",
    "cd": "11/10/9/8/7",
    "mana": "40"
   },
   {
    "key": "R",
    "name": "사냥개의 추적",
    "easy": "적에게 달려들고 처치에 참여하면 한 번 더 써요",
    "detail": "나피리와 무리가 챔피언에게 돌진해 피해를 입힙니다. 나피리가 처치 관여를 달성하면 주위 적들을 드러내고 이 스킬을 한 번 재사용할 수 있습니다. 두 번째 사용 시 보호막을 얻습니다.",
    "sprite": "spell9.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0950/ability_0950_R1.jpg",
    "cd": "110/95/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "E",
     "Q"
    ],
    "첫 단검 적중 뒤 옆으로 이동하고 같은 적에게 두 번째 단검을 맞혀요.",
    "첫 단검이 맞은 적을 더 압박할 때"
   ],
   [
    [
     "R",
     "Q",
     "W",
     "Q"
    ],
    "궁으로 붙은 뒤 W로 반격을 피하고 출혈이 끝나기 전 다시 맞혀요.",
    "딜러를 물고 반격을 흘릴 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/naafiri/combos"
 },
 "skills/Nami": {
  "slug": "nami",
  "skills": [
   {
    "key": "P",
    "name": "밀려오는 파도",
    "easy": "스킬이 닿은 아군이 빨라져요",
    "detail": "나미의 스킬에 맞은 아군 챔피언은 짧은 시간 동안 이동 속도가 상승합니다.",
    "sprite": "passive2.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_P1.jpg"
   },
   {
    "key": "Q",
    "name": "물의 감옥",
    "easy": "물방울로 적을 공중에 가둬요",
    "detail": "거대한 물방울을 지정한 위치로 발사해 물방울이 닿은 적에게 피해를 입히고 닿는 순간 기절시킵니다.",
    "sprite": "spell9.png",
    "x": 0,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_Q1.jpg",
    "cd": "12/11/10/9/8",
    "mana": "60"
   },
   {
    "key": "W",
    "name": "밀물 썰물",
    "easy": "아군과 적 사이를 튕기며 아군은 회복하고 적은 때려요",
    "detail": "밀려드는 파도를 보내 아군 및 적 챔피언을 번갈아 맞히면서, 아군은 치유하고 적에게는 피해를 입힙니다.",
    "sprite": "spell9.png",
    "x": 48,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_W1.jpg",
    "cd": "10",
    "mana": "70/75/80/85/90"
   },
   {
    "key": "E",
    "name": "파도 소환사의 축복",
    "easy": "아군의 공격이 더 아프고 적을 느리게 만들어요",
    "detail": "잠시 동안 아군 챔피언들을 강화해, 기본 공격과 스킬 사용 시 추가 마법 피해를 입히고 대상에게 둔화를 걸 수 있게 만듭니다.",
    "sprite": "spell9.png",
    "x": 96,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_E1.jpg",
    "cd": "11",
    "mana": "55/60/65/70/75"
   },
   {
    "key": "R",
    "name": "해일",
    "easy": "커다란 파도를 보내 적을 띄우고 느리게 해요",
    "detail": "적들을 공중으로 띄우고 둔화를 걸면서 피해를 입히는 거대한 해일을 소환합니다. 여기에 맞은 아군은 밀려오는 파도의 효과를 두 배로 받습니다.",
    "sprite": "spell9.png",
    "x": 144,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0267/ability_0267_R1.jpg",
    "cd": "120/110/100",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "평",
     "Q"
    ],
    "강화 평타 둔화를 걸고 이동할 곳에 물방울을 던져요.",
    "평타 거리에 혼자 나온 적을 잡을 때"
   ],
   [
    [
     "R",
     "Q",
     "W"
    ],
    "해일에 뜬 적이 내려올 자리에 물방울을 깔고 가까운 아군에게 W를 튕겨요.",
    "해일에 뜬 적을 더 오래 묶을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/nami/combos"
 },
 "skills/Nasus": {
  "slug": "nasus",
  "skills": [
   {
    "key": "P",
    "name": "영혼의 포식자",
    "easy": "평타로 때리면서 체력을 회복해요",
    "detail": "나서스는 적의 영혼을 흡수하여 추가 생명력 흡수 효과를 얻습니다.",
    "sprite": "passive3.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_P1.jpg"
   },
   {
    "key": "Q",
    "name": "흡수의 일격",
    "easy": "이걸로 막타를 칠 때마다 다음 공격이 영구히 세져요",
    "detail": "나서스가 적을 공격하여 피해를 입힙니다. 흡수의 일격으로 대상을 처치할 경우 흡수의 일격 스킬이 강화됩니다.",
    "sprite": "spell9.png",
    "x": 192,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_Q1.jpg",
    "cd": "7.5/6.5/5.5/4.5/3.5",
    "mana": "20"
   },
   {
    "key": "W",
    "name": "쇠약",
    "easy": "적 한 명의 이동과 평타를 느리게 해요",
    "detail": "나서스가 적 챔피언의 노화를 촉진시켜 이동 속도와 공격 속도를 점진적으로 늦춥니다.",
    "sprite": "spell9.png",
    "x": 240,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_W1.jpg",
    "cd": "15/14/13/12/11",
    "mana": "80"
   },
   {
    "key": "E",
    "name": "영혼의 불길",
    "easy": "바닥을 태워 그 위에 있는 적의 방어력을 깎아요",
    "detail": "나서스가 영혼의 불꽃을 일으켜 해당 지역에 서 있는 적에게 피해를 입히고 방어력을 낮춥니다.",
    "sprite": "spell9.png",
    "x": 288,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_E1.jpg",
    "cd": "12",
    "mana": "60/70/80/90/100"
   },
   {
    "key": "R",
    "name": "사막의 분노",
    "easy": "몸집이 커지고 단단해지며 Q를 더 자주 써요",
    "detail": "나서스가 강력한 모래 폭풍을 소환하여 주변의 적을 강타합니다. 나서스는 폭풍이 부는 동안 체력과 공격 범위가 증가하며, 주변의 적에게 피해를 입히고, 흡수의 일격 재사용 대기시간이 감소하며, 추가 방어력과 마법 저항력을 얻습니다.",
    "sprite": "spell9.png",
    "x": 336,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0075/ability_0075_R1.jpg",
    "cd": "120/100/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "W",
     "E",
     "Q"
    ],
    "도망갈 적을 늦추고 방어력이 깎이는 장판 위에서 내려쳐요.",
    "도망가는 한 명을 따라잡을 때"
   ],
   [
    [
     "R",
     "W",
     "Q",
     "E",
     "Q"
    ],
    "길게 싸울 때 궁을 먼저 켜고 상대 평타 딜러에게 쇠약을 걸어요.",
    "상대 원딜을 견제하며 길게 싸울 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/nasus/combos"
 },
 "skills/Nautilus": {
  "slug": "nautilus",
  "skills": [
   {
    "key": "P",
    "name": "강력한 일격",
    "easy": "적마다 첫 평타로 발을 잠시 묶어요",
    "detail": "노틸러스가 대상에 대한 첫 기본 공격 시 추가 물리 피해를 입히고 잠시 속박합니다.",
    "sprite": "passive3.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_P1.jpg"
   },
   {
    "key": "Q",
    "name": "닻줄 견인",
    "easy": "닻으로 적과 가까워지거나 벽을 잡고 이동해요",
    "detail": "노틸러스가 전방으로 닻을 던집니다. 닻이 적을 맞히면 노틸러스와 대상이 가까이 당겨지며 대상에게 마법 피해를 입힙니다. 닻이 지형을 맞히면 노틸러스가 지형 쪽으로 끌려갑니다.",
    "sprite": "spell9.png",
    "x": 384,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_Q1.jpg",
    "cd": "14/13/12/11/10",
    "mana": "60"
   },
   {
    "key": "W",
    "name": "타이탄의 분노",
    "easy": "보호막이 남아 있을 때 평타가 주변까지 아파요",
    "detail": "노틸러스가 잠시 보호막을 얻습니다. 보호막이 지속되는 동안 노틸러스의 기본 공격은 대상과 대상 주위의 적에게 지속 피해를 입힙니다.",
    "sprite": "spell9.png",
    "x": 432,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_W1.jpg",
    "cd": "12",
    "mana": "60"
   },
   {
    "key": "E",
    "name": "역조",
    "easy": "주변으로 물결을 퍼뜨려 적을 느리게 해요",
    "detail": "노틸러스가 주위에 세 번의 폭발을 일으킵니다. 폭발할 때마다 적에게 피해를 입히고 둔화시킵니다.",
    "sprite": "spell10.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_E1.jpg",
    "cd": "7/6.5/6/5.5/5",
    "mana": "50/60/70/80/90"
   },
   {
    "key": "R",
    "name": "폭뢰",
    "easy": "목표를 쫓아가는 폭발로 길 위의 적까지 띄워요",
    "detail": "지면에 충격파를 발사하면 상대방을 추적해 갑니다. 충격파는 위의 지면을 찢으며 적들을 공중으로 띄웁니다. 충격파가 상대방에게 닿으면 폭발하여 대상을 공중으로 띄우고 기절시킵니다.",
    "sprite": "spell10.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0111/ability_0111_R1.jpg",
    "cd": "120/100/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "평",
     "W",
     "E"
    ],
    "갈고리로 닿은 뒤 평타로 묶고 보호막을 켜며 늦춰요.",
    "앞에 나온 한 명을 묶어둘 때"
   ],
   [
    [
     "R",
     "Q",
     "평"
    ],
    "뒷줄을 궁 대상으로 정해 앞줄도 띄우고 착지 지점에 닻을 던져요.",
    "앞줄과 뒷줄을 함께 띄울 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/nautilus/combos"
 },
 "skills/Neeko": {
  "slug": "neeko",
  "skills": [
   {
    "key": "P",
    "name": "태고의 마력",
    "easy": "아군 챔피언이나 미니언 등으로 변장할 수 있어요",
    "detail": "니코가 아군 챔피언 또는 맵에 있는 다른 유닛 중 하나로 변신합니다. 이동 불가 군중 제어기에 당하거나 피해를 입히는 스킬을 사용하거나 챔피언이 아닌 상태에서 적 포탑에 피해를 입히거나 변장한 유닛의 체력만큼 피해를 입으면 변신이 풀립니다.",
    "sprite": "passive3.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_P1.jpg"
   },
   {
    "key": "Q",
    "name": "꽃망울 폭발",
    "easy": "적 챔피언을 맞히거나 막타를 치면 한곳에서 다시 터져요",
    "detail": "니코가 씨앗을 던져 마법 피해를 입힙니다. 씨앗이 적 챔피언에게 피해를 입히거나 유닛을 처치하면 한 번 더 폭발합니다.",
    "sprite": "spell10.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_Q1.jpg",
    "cd": "9/8.5/8/7.5/7",
    "mana": "50/60/70/80/90"
   },
   {
    "key": "W",
    "name": "형상 분리",
    "easy": "가짜를 앞으로 보내고 나는 잠깐 숨어요",
    "detail": "니코가 기본 지속 효과로 세 번째 기본 공격마다 추가 마법 피해를 입히고 잠시 이동 속도가 증가합니다. 사용 시에는 자신을 복제한 형상을 지정한 방향으로 보낼 수 있으며, 재사용 시 방향을 변경할 수 있습니다.",
    "sprite": "spell10.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_W1.jpg",
    "cd": "16/15/14/13/12"
   },
   {
    "key": "E",
    "name": "칭칭올가미",
    "easy": "여럿을 관통해 뒤쪽 적을 더 길게 묶어요",
    "detail": "니코가 올가미를 던져 적중한 모든 적에게 피해를 입히고 속박합니다. 올가미로 적을 맞히면 올가미가 더 커지고, 더 빠르게 날아가며 속박 지속시간도 길어집니다.",
    "sprite": "spell10.png",
    "x": 192,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_E1.jpg",
    "cd": "12/11.5/11/10.5/10",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "R",
    "name": "만개",
    "easy": "잠시 준비한 뒤 주변 적을 띄우고 기절시켜요",
    "detail": "니코가 잠시 준비한 후 공중으로 도약하며 주변 모든 적을 공중에 띄웁니다. 땅에 착지하면 주변 적이 피해를 입고 기절합니다. 변신 상태에서는 준비하는 모습이 적에게 보이지 않습니다.",
    "sprite": "spell10.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0518/ability_0518_R1.jpg",
    "cd": "120/105/90",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q"
    ],
    "미니언을 관통해 속박을 강화하고 묶인 자리에서 꽃을 터뜨려요.",
    "미니언 뒤에 있는 적을 묶을 때"
   ],
   [
    [
     "W",
     "R",
     "E",
     "Q"
    ],
    "분신과 함께 접근해 궁으로 띄운 뒤 속박과 꽃을 이어 가요.",
    "분신으로 속여 적 한가운데 들어갈 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/neeko/combos"
 },
 "skills/Nidalee": {
  "slug": "nidalee",
  "skills": [
   {
    "key": "P",
    "name": "수풀 배회",
    "easy": "수풀에서 빨라지고 표식이 있는 적을 더 잘 쫓아요",
    "detail": "수풀을 통과하면 니달리의 이동 속도가 2초간 10% 상승하며, 1400 범위 안의 눈에 보이는 적 챔피언 쪽으로 갈 때는 30%까지 올라갑니다. 챔피언이나 몬스터에게 창 투척 또는 매복 덫을 맞히면 사냥이 발동되어 4초간 대상에 대한 절대 시야를 얻습니다. 이 동안 니달리는 이동 속도가 10% 상승하고 (사냥 당하는 대상을 향해 갈 때 30% 상승) 이들을 사냥할 때 숨통 끊기와 급습이 강화됩니다.",
    "sprite": "passive3.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_P1.jpg"
   },
   {
    "key": "Q",
    "name": "창 투척 / 숨통 끊기",
    "easy": "사람은 멀리서 창을 던지고 쿠거는 약한 적을 물어요",
    "detail": "인간 모습일 때 - 니달리가 가시 달린 창을 대상에게 던집니다. 창이 날아가는 동안 피해가 더욱 커집니다. 쿠거 모습일 때 - 다음 공격 시 적에게 치명적인 공격을 가합니다. 대상의 체력이 낮을수록 더 큰 피해를 입힙니다.",
    "sprite": "spell10.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_Q1.jpg"
   },
   {
    "key": "W",
    "name": "매복 덫 / 급습",
    "easy": "사람은 덫을 깔고 쿠거는 뛰어들어요",
    "detail": "인간 모습일 때 - 니달리가 적이 밟으면 피해를 입히며 모습을 드러내는 함정을 깝니다. 쿠거 모습일 때 - 앞으로 살짝 뛰어오르며 착지 시 주위에 피해를 입힙니다.",
    "sprite": "spell10.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_W1.jpg"
   },
   {
    "key": "E",
    "name": "태고의 생명력 / 할퀴기",
    "easy": "사람은 회복과 공격 속도를 주고 쿠거는 앞을 긁어요",
    "detail": "인간 모습일 때 - 니달리가 쿠거의 영혼과 교신하여 아군을 치료하고 짧은 시간 아군의 공격 속도를 높입니다. 쿠거 모습일 때 - 니달리가 한쪽 방향을 발톱으로 공격하여, 앞에 있는 적들에게 피해를 입힙니다.",
    "sprite": "spell10.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_E1.jpg"
   },
   {
    "key": "R",
    "name": "쿠거의 상",
    "easy": "사람과 쿠거를 오가면서 스킬을 바꿔요",
    "detail": "니달리가 쿠거로 변신하여 새로운 스킬을 사용할 수 있게 됩니다.",
    "sprite": "spell10.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0076/ability_0076_R1.jpg"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "R",
     "W",
     "E",
     "Q"
    ],
    "사람 창으로 표식을 붙여 쿠거로 뛰고 마지막에 물어요.",
    "먼 거리에서 창을 맞혔을 때"
   ],
   [
    [
     "W",
     "Q",
     "R",
     "W"
    ],
    "덫을 밟은 적의 이동 방향으로 창을 던지고 안전할 때만 변신해 뛰어요.",
    "적이 덫을 밟고 달아날 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/nidalee/combos"
 }
});
