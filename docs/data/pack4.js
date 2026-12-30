Object.assign(window.COACH_DATA ||= {}, {
 "skills/Twitch": {
  "slug": "twitch",
  "skills": [
   {
    "key": "P",
    "name": "맹독",
    "easy": "독이 묻은 적은 잠시 계속 피해를 받아요",
    "detail": "트위치의 기본 공격 %i:OnHit% 적중 시 대상을 중독시켜 초당 고정 피해를 입힙니다.",
    "sprite": "passive4.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_P1.jpg"
   },
   {
    "key": "Q",
    "name": "매복",
    "easy": "몰래 다가갔다가 나타나며 빠르게 쏴요",
    "detail": "트위치의 이동 속도가 빨라지고 짧은 시간 동안 위장 상태가 됩니다. 위장 효과가 끝나면 잠시 공격 속도가 증가합니다. 맹독에 걸린 적 챔피언이 죽으면 매복의 재사용 대기시간이 초기화됩니다.",
    "sprite": "spell15.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_Q1.jpg",
    "cd": "16",
    "mana": "40"
   },
   {
    "key": "W",
    "name": "독약 병",
    "easy": "독이 쌓이고 발이 느려지는 구역을 만들어요",
    "detail": "트위치가 명중하면 폭발하는 독약 병을 던져, 범위 내 대상들에게 둔화 효과를 부여하고 맹독을 적용합니다.",
    "sprite": "spell15.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_W1.jpg",
    "cd": "13/12/11/10/9",
    "mana": "70"
   },
   {
    "key": "E",
    "name": "오염",
    "easy": "독이 많이 묻은 적일수록 더 큰 피해를 줘요",
    "detail": "트위치가 역병을 퍼뜨려 중독된 적들에게 더 큰 피해를 줍니다.",
    "sprite": "spell15.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_E1.jpg",
    "cd": "12/11/10/9/8",
    "mana": "50/60/70/80/90"
   },
   {
    "key": "R",
    "name": "무차별 난사",
    "easy": "멀리까지 적을 관통하는 평타를 쏴요",
    "detail": "트위치가 석궁의 위력을 최대한으로 끌어올려 멀리로 관통 화살들을 발사하며, 경로상의 모든 적을 꿰뚫습니다.",
    "sprite": "spell15.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0029/ability_0029_R1.jpg",
    "cd": "90",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "W",
     "평",
     "평",
     "E"
    ],
    "독이 쌓일 시간을 두고 적이 범위 밖으로 나가기 직전에 터뜨려요.",
    "앞줄에 독을 쌓으며 견제할 때"
   ],
   [
    [
     "Q",
     "R",
     "평",
     "E"
    ],
    "옆으로 숨어 이동해 여러 적이 일렬일 때 궁으로 쏘고 독을 터뜨려요.",
    "은신 중에 적이 일렬로 보일 때"
   ]
  ]
 },
 "skills/Udyr": {
  "slug": "udyr",
  "skills": [
   {
    "key": "P",
    "name": "가교",
    "easy": "태세를 바꾸면 다음 두 평타가 빨라지고 같은 태세를 다시 누르면 강화돼요",
    "detail": "네 가지 기본 스킬로 여러 태세를 오갈 수 있습니다. 재사용 대기 중인 스킬을 재사용하면 재사용 대기 시간을 초기화하고 궁극의 효과를 부여합니다. 또한, 스킬 사용 후 다음 기본 공격 2회의 공격 속도가 증가합니다.",
    "sprite": "passive4.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_P1.jpg"
   },
   {
    "key": "Q",
    "name": "야생 발톱",
    "easy": "발톱으로 빠르게 할퀴고 강화하면 번개가 튀어요",
    "detail": "공격 속도가 증가하고 다음 두 차례 기본 공격으로 추가 물리 피해를 입힙니다. 재사용 시: 공격 속도가 더 많이 증가하고 다음 두 차례 기본 공격으로 번개를 일으켜 대상을 타격합니다.",
    "sprite": "spell15.png",
    "x": 0,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_Q1.jpg"
   },
   {
    "key": "W",
    "name": "강철 갑옷",
    "easy": "보호막을 두르고 평타로 회복해요",
    "detail": "보호막을 얻고 다음 두 차례의 기본 공격을 통해 체력을 회복합니다. 재사용 시: 강화된 보호막을 얻은 후 몇 초에 걸쳐 최대 체력에 비례해 체력을 회복합니다.",
    "sprite": "spell15.png",
    "x": 48,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_W1.jpg"
   },
   {
    "key": "E",
    "name": "불길 쇄도",
    "easy": "달려가 평타로 기절시키고 강화하면 방해를 뚫고 달려요",
    "detail": "이동 속도가 증가합니다. 이 태세를 취한 후 적에게 처음 기본 공격을 가할 때마다 대상을 기절시킵니다. 재사용 시: 몇 초간 이동 속도가 더 많이 증가하고 이동 불가 효과에 면역이 됩니다.",
    "sprite": "spell15.png",
    "x": 96,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_E1.jpg"
   },
   {
    "key": "R",
    "name": "날개 돋친 폭풍",
    "easy": "주변에 눈보라를 만들고 강화하면 적을 따라가요",
    "detail": "얼음 폭풍으로 자신을 감싸 주변 적들에게 피해를 입히고 둔화시킵니다. 재사용 시: 적을 쫓아가며 추가 피해를 입히는 폭풍을 풀어놓습니다.",
    "sprite": "spell15.png",
    "x": 144,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0077/ability_0077_R1.jpg"
   }
  ],
  "combos": [
   [
    [
     "E",
     "평",
     "R",
     "평",
     "평"
    ],
    "달려가서 먼저 기절시키고 눈보라로 도망갈 길을 늦춰요.",
    "한 명을 따라잡아 발을 묶을 때"
   ],
   [
    [
     "W",
     "평",
     "평",
     "W"
    ],
    "각성이 준비됐다면 방패로 버티며 두 대 친 뒤 같은 태세를 강화해요.",
    "집중 공격을 받으며 버틸 때"
   ]
  ]
 },
 "skills/Urgot": {
  "slug": "urgot",
  "skills": [
   {
    "key": "P",
    "name": "화염의 메아리",
    "easy": "다리마다 따로 산탄을 쏘니 적 주위를 돌며 때려요",
    "detail": "우르곳은 기본 공격과 심판의 원으로 다리에서 불꽃을 발사해 물리 피해를 입힙니다.",
    "sprite": "passive4.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_P1.jpg"
   },
   {
    "key": "Q",
    "name": "부식성 폭약",
    "easy": "폭탄을 던져 적을 느리게 해요",
    "detail": "부식성 폭약을 지정한 위치에 발사하여 물리 피해를 입히고 적중당한 적을 둔화시킵니다.",
    "sprite": "spell15.png",
    "x": 192,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_Q1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "70"
   },
   {
    "key": "W",
    "name": "심판의 원",
    "easy": "걸으면서 가까운 적이나 스킬로 맞힌 적에게 연사해요",
    "detail": "우르곳이 둔화된 상태로 주변 적을 사격합니다. 우르곳은 최근 다른 스킬을 적중시킨 적 챔피언을 우선 공격하며, 화염의 메아리를 발동시킬 수 있습니다.",
    "sprite": "spell15.png",
    "x": 240,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_W1.jpg",
    "cd": "12/9/6/3/0",
    "mana": "40/30/20/10/0"
   },
   {
    "key": "E",
    "name": "경멸",
    "easy": "보호막을 두르고 돌진해 적을 뒤로 넘겨요",
    "detail": "우르곳이 한 방향으로 돌진하며 자신에게 보호막을 씌우고 챔피언이 아닌 대상을 밀어냅니다. 적 챔피언과 충돌하면 우르곳이 멈추고 적 챔피언을 자신의 뒤로 던집니다.",
    "sprite": "spell15.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_E1.jpg",
    "cd": "16/15.5/15/14.5/14",
    "mana": "60/70/80/90/100"
   },
   {
    "key": "R",
    "name": "불사의 공포",
    "easy": "작살을 맞힌 적의 체력이 충분히 낮아지면 끌어와 처형해요",
    "detail": "우르곳이 마공학 송곳 섬광탄을 발사하여 섬광탄이 처음 적중한 적 챔피언에게 꽂힙니다. 해당 챔피언의 체력이 일정 수준 이하로 떨어지면 우르곳이 그를 약자라고 판단하여 처형할 수 있습니다.",
    "sprite": "spell15.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0006/ability_0006_R1.jpg",
    "cd": "100/85/70",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "E",
     "W"
    ],
    "먼저 느리게 만들어 넘기고 옆으로 걸어 다리마다 산탄을 쏴요.",
    "다가오는 적을 뒤로 넘겨 싸울 때"
   ],
   [
    [
     "E",
     "R",
     "W",
     "R"
    ],
    "넘긴 직후 작살을 맞히고 처형 표시가 뜨면 다시 눌러 끌어와요.",
    "체력이 줄어든 적을 처형할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/urgot/combos"
 },
 "skills/Varus": {
  "slug": "varus",
  "skills": [
   {
    "key": "P",
    "name": "죽지 않는 복수심",
    "easy": "적을 처치하거나 도우면 잠시 공격력과 주문력이 올라요",
    "detail": "적을 처치하거나 어시스트를 올리면 잠시 바루스의 공격력과 주문력이 상승합니다. 대상이 챔피언인 경우 공격력과 주문력이 더 큰 폭으로 상승합니다.",
    "sprite": "passive4.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_P1.jpg"
   },
   {
    "key": "Q",
    "name": "꿰뚫는 화살",
    "easy": "오래 당길수록 멀리 날아가는 강한 화살을 쏴요",
    "detail": "바루스가 조준한 다음 강화된 화살을 발사하면, 조준한 시간에 비례하여 사거리와 피해량이 늘어납니다.",
    "sprite": "spell15.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_Q1.jpg",
    "cd": "16/15/14/13/12",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "W",
    "name": "역병 화살",
    "easy": "평타로 쌓은 표시를 다른 스킬로 터뜨려요. 직접 누르면 다음 Q가 강해져요",
    "detail": "기본 지속 효과: 바루스의 기본 공격이 추가 마법 피해를 입히고 역병을 붙입니다. 바루스가 이 대상을 다른 스킬로 공격하면 역병이 폭발하며 대상의 최대 체력에 비례한 마법 피해를 입힙니다. 사용 시: 다음번 꿰뚫는 화살이 강화됩니다.",
    "sprite": "spell15.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_W1.jpg",
    "cd": "40"
   },
   {
    "key": "E",
    "name": "퍼붓는 화살",
    "easy": "화살비를 내려 적을 느리게 하고 회복을 줄여요",
    "detail": "바루스가 화살을 비처럼 쏟아부어 물리 피해를 주고 지면을 오염시킵니다. 오염된 지면은 적의 이동 속도를 늦추며 자신에 대한 체력 회복 및 재생 효과를 감소시킵니다.",
    "sprite": "spell15.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_E1.jpg",
    "cd": "18/16/14/12/10",
    "mana": "90"
   },
   {
    "key": "R",
    "name": "부패의 사슬",
    "easy": "적을 묶고 근처 적에게도 사슬을 퍼뜨려요",
    "detail": "바루스가 부패의 촉수를 발사하여 처음 맞은 적 챔피언의 이동을 차단합니다. 촉수는 주변의 감염되지 않은 챔피언들에게 계속 뻗어 나가 닿은 적들을 모두 이동 불가 상태로 만듭니다.",
    "sprite": "spell15.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0110/ability_0110_R1.jpg",
    "cd": "100/80/60",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "평",
     "평",
     "평",
     "E"
    ],
    "역병을 세 번 쌓은 뒤 화살비로 터뜨리고 회복도 줄여요.",
    "회복하는 앞줄을 계속 때릴 때"
   ],
   [
    [
     "R",
     "W",
     "Q"
    ],
    "적을 묶고 W를 켜서 역병이 쌓이는 동안 조준한 뒤 쏴요.",
    "한 명을 묶고 강한 한 발을 노릴 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/varus/combos"
 },
 "skills/Vayne": {
  "slug": "vayne",
  "skills": [
   {
    "key": "P",
    "name": "어둠 사냥꾼",
    "easy": "적 챔피언을 쫓을 때 빨라져요",
    "detail": "베인이 악당을 무자비하게 사냥합니다. 근처 적 챔피언에게 접근할 때 이동 속도가 증가합니다.",
    "sprite": "passive4.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_P1.jpg"
   },
   {
    "key": "Q",
    "name": "구르기",
    "easy": "짧게 구르고 다음 평타를 더 세게 쏴요",
    "detail": "베인이 구르기를 하며 다음 공격 대상을 신중하게 선택합니다. 베인의 다음 공격은 추가 피해를 입힙니다.",
    "sprite": "spell15.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_Q1.jpg",
    "cd": "6/5/4/3/2",
    "mana": "30"
   },
   {
    "key": "W",
    "name": "은화살",
    "easy": "같은 적을 세 번 때리면 단단한 적에게도 큰 피해를 줘요",
    "detail": "베인이 사악한 존재에게만 피해를 주는 특수 금속이 달린 볼트를 사용합니다. 같은 대상에게 세 번째 공격 또는 스킬이 명중하면 대상 최대 체력에 비례한 고정 피해를 추가로 입힙니다.",
    "sprite": "spell15.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_W1.jpg"
   },
   {
    "key": "E",
    "name": "선고",
    "easy": "적을 밀어내고 벽에 부딪히면 기절시켜요",
    "detail": "베인이 등에서 커다란 석궁을 뽑아 거대한 볼트를 발사하여 대상을 뒤로 날려보내고 대상에게 피해를 줍니다. 지형과 부딪힌 대상은 지형에 꽂힌 채 추가 피해를 받고 기절합니다.",
    "sprite": "spell15.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_E1.jpg",
    "cd": "20/18/16/14/12",
    "mana": "90"
   },
   {
    "key": "R",
    "name": "결전의 시간",
    "easy": "공격력이 오르고 구를 때마다 잠깐 모습을 숨겨요",
    "detail": "격렬한 전투에 대비한 베인이 공격력을 높이고 구르기 시 투명 상태가 되며 구르기의 재사용 대기시간이 줄어듭니다. 어둠 사냥꾼의 이동 속도 증가량이 더 늘어납니다.",
    "sprite": "spell15.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0067/ability_0067_R1.jpg",
    "cd": "100/85/70",
    "mana": "80"
   }
  ],
  "combos": [
   [
    [
     "평",
     "Q",
     "평",
     "E"
    ],
    "구르며 평타를 한 번 더 넣고 벽이 뒤에 있으면 밀어 세 번째 타격을 터뜨려요.",
    "벽 근처에서 적을 기절시킬 때"
   ],
   [
    [
     "R",
     "Q",
     "평"
    ],
    "궁을 켜고 옆으로 굴러 잠깐 숨은 뒤 안전한 쪽에서 다시 쏴요.",
    "나를 노리는 적의 시야에서 벗어날 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/vayne/combos"
 },
 "skills/Veigar": {
  "slug": "veigar",
  "skills": [
   {
    "key": "P",
    "name": "극악무도",
    "easy": "스킬로 적 챔피언을 맞히거나 처치에 관여하면 주문력이 쌓여요",
    "detail": "룬테라에서 가장 강력한 악의 원천인 베이가는 점점 더 강해지고 있습니다. 적 챔피언에게 스킬을 적중시키거나 처치에 관여할 때마다 주문력이 영구적으로 증가합니다.",
    "sprite": "passive4.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_P1.jpg"
   },
   {
    "key": "Q",
    "name": "사악한 일격",
    "easy": "최대 둘을 맞히고 막타를 치면 주문력이 올라요",
    "detail": "베이가가 어둠의 에너지를 발사하여 처음 맞은 적 둘에게 마법 피해를 입힙니다. 이 스킬로 적 유닛을 처치하면 베이가의 주문력이 영구적으로 상승합니다.",
    "sprite": "spell15.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_Q1.jpg",
    "cd": "6/5.5/5/4.5/4",
    "mana": "30/35/40/45/50"
   },
   {
    "key": "W",
    "name": "암흑 물질",
    "easy": "잠시 뒤 떨어지는 마법으로 한곳을 때려요",
    "detail": "베이가가 하늘에서 거대한 암흑 물질을 떨어뜨려 마법 피해를 입힙니다. 극악 중첩이 쌓이면 암흑 물질의 재사용 대기시간이 감소합니다.",
    "sprite": "spell15.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_W1.jpg",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "E",
    "name": "사건의 지평선",
    "easy": "둥근 벽을 만들어 테두리에 닿은 적을 기절시켜요",
    "detail": "베이가가 공간의 가장자리를 왜곡해 지나가는 적을 기절시키는 감옥을 생성합니다.",
    "sprite": "spell15.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_E1.jpg",
    "cd": "20/18.5/17/15.5/14",
    "mana": "70/75/80/85/90"
   },
   {
    "key": "R",
    "name": "태초의 폭발",
    "easy": "체력이 많이 깎인 적 한 명에게 큰 피해를 줘요",
    "detail": "적 챔피언을 맞춰 매우 큰 마법 피해를 입힙니다. 피해량은 대상의 잃은 체력에 비례해 증가합니다.",
    "sprite": "spell15.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0045/ability_0045_R1.jpg",
    "cd": "120/90/60",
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
    "벽 테두리에 기절한 적에게 먼저 떨어질 마법을 깔고 Q를 맞혀요.",
    "내 감옥 벽에 적이 기절했을 때"
   ],
   [
    [
     "W",
     "Q",
     "R"
    ],
    "아군이 묶어 주면 W와 Q로 체력을 깎은 다음 궁을 써요.",
    "아군이 묶은 적을 한 번에 끝낼 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/veigar/combos"
 },
 "skills/Velkoz": {
  "slug": "velkoz",
  "skills": [
   {
    "key": "P",
    "name": "유기물 분해",
    "easy": "스킬을 세 번 맞히면 방어를 무시하는 추가 피해가 들어가요",
    "detail": "벨코즈가 스킬을 적중시키면 대상에게 유기물 분해 중첩이 쌓입니다. 3회 중첩 시 대상은 큰 고정 피해를 입습니다.",
    "sprite": "passive4.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_P1.jpg",
    "tip": "두 번 맞힌 적에게 마지막 스킬 하나를 더 맞힐 기회를 찾아요."
   },
   {
    "key": "Q",
    "name": "플라즈마 분열",
    "easy": "구체를 쏘고 다시 눌러 양옆으로 갈라 적을 느리게 해요",
    "detail": "벨코즈가 플라즈마 광선을 발사하고 나서 스킬을 재사용하거나 적에게 맞으면 광선이 둘로 갈라집니다. 이 광선은 적중 시 둔화를 적용하고 피해를 입힙니다.",
    "sprite": "spell15.png",
    "x": 0,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_Q1.jpg",
    "cd": "7",
    "mana": "40/45/50/55/60",
    "tip": "정면이 막혔다면 옆으로 쏘고 적과 나란해졌을 때 다시 눌러요."
   },
   {
    "key": "W",
    "name": "공허 균열",
    "easy": "일직선으로 땅을 갈라 두 번 공격해요",
    "detail": "벨코즈가 공허로 통하는 균열을 열어 최초 피해를 입힌 다음, 잠시 시간이 지난 후 두 번째 폭발로 피해를 가합니다.",
    "sprite": "spell15.png",
    "x": 48,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_W1.jpg",
    "mana": "50/55/60/65/70",
    "tip": "적이 이동할 방향으로 깔고 E로 띄우면 두 번째 폭발까지 맞히기 쉬워요."
   },
   {
    "key": "E",
    "name": "지각 붕괴",
    "easy": "지정한 곳에 있는 적을 띄워요",
    "detail": "벨코즈가 일정 범위를 폭발시켜 적을 띄우고, 가까이 있는 적들은 약간 멀리 밀어냅니다.",
    "sprite": "spell15.png",
    "x": 96,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_E1.jpg",
    "cd": "12/11.5/11/10.5/10",
    "mana": "50/55/60/65/70",
    "tip": "나를 덮치는 적이 있다면 발밑에 가까이 써서 거리를 벌려요."
   },
   {
    "key": "R",
    "name": "생물 분해 광선",
    "easy": "마우스로 방향을 바꿔 가며 긴 광선을 쏴요",
    "detail": "벨코즈가 정신을 집중하고 광선을 발사하면, 광선이 2.5초 동안 커서 위치를 따라가며 마법 피해를 입히고 적을 둔화시킵니다. 유기물 분해 연구가 완료된 적 챔피언은 마법 피해 대신 고정 피해를 입습니다.",
    "sprite": "spell15.png",
    "x": 144,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0161/ability_0161_R1.jpg",
    "cd": "100/90/80",
    "mana": "100",
    "tip": "한자리에 멈춰야 하니 적이 들어올 길을 아군이 막아줄 때 켜요."
   }
  ],
  "combos": [
   [
    [
     "Q",
     "Q",
     "W",
     "E"
    ],
    "미니언 옆으로 쏴서 갈라 맞히고 느려진 곳에 균열과 띄우기를 겹쳐요.",
    "미니언 뒤에 숨은 적을 노릴 때"
   ],
   [
    [
     "W",
     "E",
     "R"
    ],
    "균열 두 타격과 띄우기로 분해를 터뜨리고 안전한 자리에서 광선을 쏴요.",
    "안전한 자리에서 궁으로 몰아칠 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/velkoz/combos"
 },
 "skills/Vex": {
  "slug": "vex",
  "skills": [
   {
    "key": "P",
    "name": "파멸과 우울",
    "easy": "가끔 다음 스킬로 적을 겁주고 돌진한 적의 표시를 터뜨릴 수 있어요",
    "detail": "벡스가 주기적으로 강화 상태가 되어 다음 기본 스킬로 적 챔피언을 공포에 빠뜨리고 돌진을 방해합니다. 주변 적이 돌진할 때마다 벡스가 적에게 표식을 남깁니다. 표식을 소모해 추가 피해를 입힐 수 있으며 강화 상태의 재사용 대기시간이 감소합니다.",
    "sprite": "passive5.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_P1.jpg"
   },
   {
    "key": "Q",
    "name": "안개 화살",
    "easy": "처음엔 넓고 느리다가 좁고 빨라지는 화살을 쏴요",
    "detail": "피해를 입히는 화살을 발사합니다. 화살은 날아가는 동안 속도가 빨라집니다.",
    "sprite": "spell15.png",
    "x": 192,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_Q1.jpg",
    "cd": "8/7/6/5/4",
    "mana": "45/50/55/60/65"
   },
   {
    "key": "W",
    "name": "거리 두기",
    "easy": "나를 보호하며 주변 적을 때려요",
    "detail": "보호막을 얻고 주변 적에게 피해를 입힙니다.",
    "sprite": "spell15.png",
    "x": 240,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_W1.jpg",
    "cd": "16/15/14/13/12",
    "mana": "75"
   },
   {
    "key": "E",
    "name": "커지는 어둠",
    "easy": "적을 느리게 하고 다음 공격으로 터뜨릴 표시를 남겨요",
    "detail": "피해를 입히고 둔화시키는 영역을 소환하며 적에게 우울을 적용합니다.",
    "sprite": "spell15.png",
    "x": 288,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_E1.jpg",
    "cd": "12",
    "mana": "70/80/90/100/110"
   },
   {
    "key": "R",
    "name": "그림자 파동",
    "easy": "그림자를 맞히고 다시 누르면 그 적에게 날아가요",
    "detail": "적 챔피언에게 표식을 남기는 발사체를 날립니다. 재사용하면 벡스가 대상에게 돌진하여 피해를 입힙니다.",
    "sprite": "spell15.png",
    "x": 336,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0711/ability_0711_R1.jpg",
    "cd": "140/120/100",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q"
    ],
    "두려움이 준비되면 E로 움직임을 막고 표시를 Q로 터뜨려요.",
    "공포가 준비돼 멀리서 견제할 때"
   ],
   [
    [
     "R",
     "R",
     "W",
     "E",
     "Q"
    ],
    "궁을 다시 눌러 들어갈 때 공포를 W에 남겨 주변을 한꺼번에 멈춰요.",
    "뭉친 적에게 날아가 공포를 걸 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/vex/combos"
 },
 "skills/Vi": {
  "slug": "vi",
  "skills": [
   {
    "key": "P",
    "name": "폭발 보호막",
    "easy": "스킬을 맞히면 잠깐 보호막이 생겨요",
    "detail": "바이는 시간이 흐르면 보호막이 1회 충전됩니다. 이 보호막은 적을 스킬로 적중시키면 활성화됩니다.",
    "sprite": "passive5.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_P1.jpg"
   },
   {
    "key": "Q",
    "name": "금고 부수기",
    "easy": "주먹을 모았다가 앞으로 돌진해 적을 밀쳐요",
    "detail": "바이가 건틀릿을 충전하여, 두꺼운 금고도 뚫을 위력의 타격을 가하며 전방으로 돌진합니다. 부딪힌 적들은 뒤로 밀려나고, 찌그러뜨리기가 중첩됩니다.",
    "sprite": "spell15.png",
    "x": 384,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_Q1.jpg",
    "cd": "12/10.5/9/7.5/6",
    "mana": "50/60/70/80/90"
   },
   {
    "key": "W",
    "name": "찌그러뜨리기",
    "easy": "같은 적을 세 번 때리면 방어력을 깎고 더 빨리 때려요",
    "detail": "바이의 주먹이 적의 방어구를 찌그러뜨려 추가 피해를 가하며 공격 속도가 상승합니다.",
    "sprite": "spell15.png",
    "x": 432,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_W1.jpg"
   },
   {
    "key": "E",
    "name": "끈질긴 힘",
    "easy": "다음 평타로 대상 뒤쪽 적들까지 때려요",
    "detail": "바이의 다음 공격이 대상을 관통하여 뒤에 있는 적들에게 피해를 가합니다.",
    "sprite": "spell16.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_E1.jpg",
    "mana": "26/32/38/44/50"
   },
   {
    "key": "R",
    "name": "정지 명령",
    "easy": "적 하나를 따라가서 공중에 띄우고 내려찍어요",
    "detail": "바이가 적을 추격하며 중간에 걸리는 유닛들을 옆으로 밀어냅니다. 대상에 다다르면 공중으로 띄워올리고 뒤따라 점프하여, 바닥으로 쿵 찍어누릅니다.",
    "sprite": "spell16.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0254/ability_0254_R1.jpg",
    "cd": "140/115/90",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "평",
     "E"
    ],
    "주먹으로 붙어 평타 직후 E를 쓰면 같은 적에게 세 번 맞힐 수 있어요.",
    "주먹이 닿는 거리에서 빠르게 붙을 때"
   ],
   [
    [
     "R",
     "평",
     "E",
     "Q"
    ],
    "핵심 적을 먼저 띄우고 착지한 뒤 Q를 짧게 써서 도주를 끊어요.",
    "도주기가 있는 딜러를 확실히 묶을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/vi/combos"
 },
 "skills/Viego": {
  "slug": "viego",
  "skills": [
   {
    "key": "P",
    "name": "군주의 지배",
    "easy": "쓰러뜨린 적의 몸에 들어가 잠깐 그 챔피언의 기본 스킬을 써요",
    "detail": "비에고 앞에서 쓰러지는 적은 망령이 됩니다. 망령을 공격하면 비에고가 일시적으로 죽은 적의 몸을 지배하며 대상 최대 체력의 일부만큼 체력을 회복하고 대상의 기본 스킬과 아이템을 사용할 수 있습니다. 적의 궁극기는 제외되는 대신 자신의 궁극기를 비용 소모 없이 한 번 사용할 수 있습니다.",
    "sprite": "passive5.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_P1.jpg"
   },
   {
    "key": "Q",
    "name": "몰락한 왕의 검",
    "easy": "앞을 찌르고 스킬로 맞힌 적에게 평타를 치면 두 번 때려요",
    "detail": "비에고의 유령 칼날이 적중 시 현재 체력에 비례한 추가 피해를 입히고 최근 비에고의 스킬에 적중당한 적들을 두 번 공격하여 체력을 훔칩니다. 비에고는 이 스킬을 사용해 양손검을 찔러 전방의 적을 꿰뚫을 수 있습니다.",
    "sprite": "spell16.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_Q1.jpg",
    "cd": "5/4.5/4/3.5/3"
   },
   {
    "key": "W",
    "name": "망령의 나락",
    "easy": "힘을 모았다가 짧게 돌진하며 기절시키는 안개를 쏴요",
    "detail": "비에고가 충전한 다음 전방으로 돌진하여 응축된 검은 안개 구체를 발사하고 처음으로 적중한 적을 기절시킵니다.",
    "sprite": "spell16.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_W1.jpg",
    "cd": "8"
   },
   {
    "key": "E",
    "name": "안개의 길",
    "easy": "벽을 따라 안개를 깔고 안에서 숨어 빠르게 움직여요",
    "detail": "비에고가 명령을 내려 검은 안개가 지형을 맴돕니다. 비에고가 망령이 되어 안개 속에 숨고 위장 효과, 이동 속도, 공격 속도를 얻습니다.",
    "sprite": "spell16.png",
    "x": 192,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_E1.jpg",
    "cd": "14/12/10/8/6"
   },
   {
    "key": "R",
    "name": "심장 파괴자",
    "easy": "뛰어들어 체력 비율이 가장 낮은 적을 치고 나머지는 밀쳐요",
    "detail": "비에고가 근처로 순간이동하여 적 챔피언에게 다다르면 심장을 공격하고 파괴적인 충격파를 일으켜 대상 주변의 적을 밀어냅니다.",
    "sprite": "spell16.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0234/ability_0234_R1.jpg",
    "cd": "120/100/80"
   }
  ],
  "combos": [
   [
    [
     "W",
     "평",
     "Q",
     "평"
    ],
    "스킬을 맞힐 때마다 표식이 생기니 평타로 한 번씩 회수해요.",
    "한 명과 맞붙어 표식을 터뜨릴 때"
   ],
   [
    [
     "E",
     "W",
     "평",
     "R"
    ],
    "벽 안개에서 접근해 기절시키고 체력이 줄어든 적을 내려찍어요.",
    "안개에서 나와 약해진 적을 잡을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/viego/combos"
 },
 "skills/Viktor": {
  "slug": "viktor",
  "skills": [
   {
    "key": "P",
    "name": "영광스러운 진화",
    "easy": "미니언을 잡거나 적 챔피언 처치에 관여해 스킬을 업그레이드해요",
    "detail": "빅토르가 적을 처치할 때마다 마공학 파편을 얻습니다. 마공학 파편을 100개 획득할 때마다 빅토르의 사용 스킬이 영구적으로 증강됩니다. 기본 스킬을 모두 업그레이드한 후에는 마공학 파편을 100개 모아 궁극기를 증강할 수 있습니다.",
    "sprite": "passive5.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_P1.jpg"
   },
   {
    "key": "Q",
    "name": "힘의 흡수",
    "easy": "적을 맞혀 보호막을 얻고 다음 평타를 강화해요",
    "detail": "빅토르가 적 유닛에 폭발을 일으켜 마법 피해를 입히며 보호막을 얻고 다음번 기본 공격이 강화됩니다. 증강: 스킬 사용 시 빅토르의 이동 속도가 빨라지고 힘의 흡수 보호막 흡수량이 60% 증가합니다.",
    "sprite": "spell16.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_Q1.jpg",
    "cd": "9/8/7/6/5",
    "mana": "45/50/55/60/65"
   },
   {
    "key": "W",
    "name": "중력장",
    "easy": "적을 느리게 하고 오래 머물면 기절시키는 장판을 깔아요",
    "detail": "빅토르가 강력한 중력장을 생성해 해당 지역 안에 들어온 적들을 느리게 만듭니다. 중력장에 오래 머무르는 적은 기절합니다. 증강: 빅토르의 스킬이 적을 둔화시킵니다.",
    "sprite": "spell16.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_W1.jpg",
    "cd": "17/16/15/14/13",
    "mana": "65"
   },
   {
    "key": "E",
    "name": "마법공학 광선",
    "easy": "시작점에서 원하는 방향으로 선을 그어 레이저를 쏴요",
    "detail": "빅토르가 생체기계 팔을 사용해 땅을 일직선으로 가르는 마법공학 광선을 쏘아 경로상의 적 모두에게 피해를 입힙니다. 증강: 마법공학 광선 파동에 이어 폭발이 일어나 마법 피해를 입힙니다.",
    "sprite": "spell16.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_E1.jpg",
    "cd": "12/11/10/9/8",
    "mana": "60/70/80/90/100"
   },
   {
    "key": "R",
    "name": "아케인 폭풍",
    "easy": "폭풍을 소환하고 다시 눌러 적을 따라가게 해요",
    "detail": "빅토르가 목표 위치에 아케인 폭풍을 일으켜 대상 지역에 있는 적에게 마법 피해를 입히며 적의 정신 집중을 끊습니다. 폭풍은 주위 적에게 주기적으로 마법 피해를 주고 빅토르가 진행 방향을 바꿀 수 있습니다. 증강: 아케인 폭풍이 25% 빠르게 이동하고 챔피언이 폭풍으로부터 피해를 입은 후 죽을 때마다 폭풍의 크기가 커지고 지속시간이 증가합니다.",
    "sprite": "spell16.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0112/ability_0112_R1.jpg",
    "cd": "120/100/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "평",
     "E"
    ],
    "보호막이 있는 동안 강화 평타를 넣고 퇴로를 따라 광선을 그어요.",
    "보호막으로 버티며 짧게 견제할 때"
   ],
   [
    [
     "W",
     "R",
     "E"
    ],
    "좁은 길을 막고 폭풍을 올린 뒤 도망가는 적을 광선으로 따라가요.",
    "좁은 길에서 적을 몰아낼 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/viktor/combos"
 },
 "skills/Vladimir": {
  "slug": "vladimir",
  "skills": [
   {
    "key": "P",
    "name": "핏빛 계약",
    "easy": "체력을 올리면 주문력도 오르고 주문력을 올리면 체력도 늘어요",
    "detail": "블라디미르는 추가 체력 30당 1의 주문력을 얻으며, 주문력 1당 1.6의 체력을 얻습니다. (이 효과는 서로 중첩되지 않습니다.)",
    "sprite": "passive5.png",
    "x": 192,
    "y": 0,
    "sources": []
   },
   {
    "key": "Q",
    "name": "수혈",
    "easy": "적의 피를 뽑아 회복하고 빨간 게이지가 차면 더 강해져요",
    "detail": "블라디미르가 대상 적으로부터 체력을 흡수합니다. 수혈을 충분히 한 뒤에는 수혈의 피해량과 치유량이 잠깐 동안 크게 늘어납니다.",
    "sprite": "spell16.png",
    "x": 0,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_Q1.jpg",
    "cd": "9/7.9/6.8/5.7/4.6"
   },
   {
    "key": "W",
    "name": "피의 웅덩이",
    "easy": "피 웅덩이에 숨어 적 공격을 피해요",
    "detail": "블라디미르가 피의 웅덩이로 변해 2초 동안 공격 대상이 되지 않습니다. 또한 웅덩이 위에 서 있는 적의 속도가 느려지며 블라디미르가 이들의 체력을 흡수합니다.",
    "sprite": "spell16.png",
    "x": 48,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_W1.jpg",
    "cd": "28/25/22/19/16"
   },
   {
    "key": "E",
    "name": "선혈의 파도",
    "easy": "내 체력을 써서 힘을 모았다가 사방으로 피를 쏴요",
    "detail": "블라디미르가 자신의 체력을 희생해 피의 웅덩이를 채웁니다. 웅덩이가 파도를 방출하면 주변 지역에 피해를 입히지만 적 유닛이 파도를 가로막을 수 있습니다.",
    "sprite": "spell16.png",
    "x": 96,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_E1.jpg",
    "cd": "13/11/9/7/5"
   },
   {
    "key": "R",
    "name": "혈사병",
    "easy": "적들이 더 아프게 맞게 하고 잠시 뒤 폭발하며 회복해요",
    "detail": "블라디미르가 혈사병으로 목표 지역을 오염시킵니다. 질병에 감염된 적은 일정 시간 동안 더 큰 피해를 입습니다. 감염된 적은 몇 초 뒤 마법 피해를 입으며 피해를 입은 적 챔피언 수에 비례해 블라디미르의 체력이 회복됩니다.",
    "sprite": "spell16.png",
    "x": 144,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0008/ability_0008_R1.jpg",
    "cd": "120"
   }
  ],
  "combos": [
   [
    [
     "E",
     "W",
     "E"
    ],
    "먼저 E를 모으고 웅덩이로 반격을 피하면서 가까이서 터뜨려요.",
    "적의 반격을 피하며 공격할 때"
   ],
   [
    [
     "R",
     "E",
     "Q",
     "W"
    ],
    "궁으로 받는 피해를 키우고 강화 Q를 쓴 뒤 웅덩이로 버텨요.",
    "강화 수혈이 준비돼 한타에 들어갈 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/vladimir/combos"
 },
 "skills/Volibear": {
  "slug": "volibear",
  "skills": [
   {
    "key": "P",
    "name": "무자비한 폭풍",
    "easy": "계속 공격하면 빨라지고 평타에 번개가 튀어요",
    "detail": "볼리베어가 기본 공격을 하거나 스킬을 사용하면 공격 속도가 증가하며 최대 중첩 상태에서 공격 시 주변 적들에게 추가 마법 피해를 입힙니다.",
    "sprite": "passive5.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_P1.jpg"
   },
   {
    "key": "Q",
    "name": "번개 강타",
    "easy": "달려가 다음 평타로 적을 기절시켜요",
    "detail": "볼리베어가 적을 향해 이동할 때 이동 속도가 증가하며 처음으로 기본 공격하는 대상을 기절시키고 피해를 입힙니다.",
    "sprite": "spell16.png",
    "x": 192,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_Q1.jpg",
    "cd": "12/11.5/11/10.5/10",
    "mana": "50"
   },
   {
    "key": "W",
    "name": "광란의 상처",
    "easy": "적을 물고 표시가 남은 동안 다시 물면 회복해요",
    "detail": "볼리베어가 적에게 피해를 입혀 적중 시 효과를 적용하고 표식을 남깁니다. 표식을 남긴 대상에게 다시 이 스킬을 사용하면 추가 피해를 입히고 체력을 회복합니다.",
    "sprite": "spell16.png",
    "x": 240,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_W1.jpg",
    "cd": "5",
    "mana": "20/25/30/35/40"
   },
   {
    "key": "E",
    "name": "천공 분열",
    "easy": "번개를 불러 적을 느리게 하고 나도 안에 있으면 보호막을 얻어요",
    "detail": "볼리베어가 지정한 위치에 번개를 소환해 적에게 피해를 입히고 둔화시킵니다. 볼리베어가 폭발 반경 안에 있으면 보호막을 얻습니다.",
    "sprite": "spell16.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_E1.jpg",
    "cd": "16",
    "mana": "50"
   },
   {
    "key": "R",
    "name": "폭풍을 부르는 자",
    "easy": "뛰어내려 몸집을 키우고 근처 적 포탑을 잠시 멈춰요",
    "detail": "볼리베어가 지정한 위치로 도약하여 아래에 있는 적을 둔화시키고 피해를 입히며 추가 체력을 얻습니다. 볼리베어가 착지한 곳 근처에 있는 포탑은 일시적으로 비활성화됩니다.",
    "sprite": "spell16.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0106/ability_0106_R1.jpg",
    "cd": "160/135/110",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "평",
     "W"
    ],
    "번개가 떨어질 자리에 달려가서 기절시키고 나도 원에 들어가요.",
    "번개가 떨어질 자리에 적을 묶을 때"
   ],
   [
    [
     "W",
     "Q",
     "평",
     "W"
    ],
    "첫 상처를 남긴 적을 계속 쫓아 표시가 남아 있을 때 다시 물어요.",
    "상처를 낸 적과 길게 싸울 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/volibear/combos"
 },
 "skills/Warwick": {
  "slug": "warwick",
  "skills": [
   {
    "key": "P",
    "name": "끝없는 허기",
    "easy": "평타에 추가 피해가 붙고 체력이 낮으면 때리면서 회복해요",
    "detail": "워윅이 기본 공격 시 추가 마법 피해를 입힙니다. 워윅의 체력이 50% 아래로 내려가면 추가 피해량만큼 체력을 회복합니다. 체력이 25% 아래로 내려가면 체력 회복량이 세 배로 증가합니다.",
    "sprite": "passive5.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_P1.jpg"
   },
   {
    "key": "Q",
    "name": "야수의 송곳니",
    "easy": "물어서 회복하고 길게 누르면 적을 따라 반대편으로 넘어가요",
    "detail": "워윅이 앞으로 도약해 대상을 물고 대상 최대 체력에 비례한 피해를 입힙니다. 이때 워윅은 입힌 피해량만큼 체력을 회복합니다.",
    "sprite": "spell16.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_Q1.jpg",
    "cd": "8/7.5/7/6.5/6",
    "mana": "80/85/90/95/100"
   },
   {
    "key": "W",
    "name": "피의 사냥",
    "easy": "피가 적은 적을 향해 빨리 달려가 더 빠르게 때려요",
    "detail": "체력이 50% 미만인 적을 감지합니다. 이 대상에게 이동할 때는 워윅의 이동 속도가 증가하고 대상에 대한 공격 속도도 증가합니다. 적의 체력이 25% 아래로 내려가면 워윅이 광분하며 추가 효과가 세 배로 증가합니다.",
    "sprite": "spell16.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_W1.jpg",
    "mana": "55"
   },
   {
    "key": "E",
    "name": "원시의 포효",
    "easy": "받는 피해를 줄이고 다시 누르면 주변 적을 겁줘요",
    "detail": "2.5초 동안 워윅이 입는 피해가 감소합니다. 지속시간이 종료되거나 스킬을 재사용하면 워윅이 포효하며 근처의 모든 적을 1초 동안 도망치게 합니다.",
    "sprite": "spell16.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_E1.jpg",
    "cd": "15/14/13/12/11",
    "mana": "40"
   },
   {
    "key": "R",
    "name": "무한의 구속",
    "easy": "멀리 뛰어들어 처음 부딪힌 챔피언을 붙잡고 할퀴어요",
    "detail": "워윅이 지정한 방향으로 도약해 (도약 거리는 추가 이동 속도에 비례) 첫 번째로 부딪힌 챔피언을 1.5초 동안 제압합니다.",
    "sprite": "spell16.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0019/ability_0019_R1.jpg",
    "cd": "110/90/70",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "E"
    ],
    "피해 감소를 켜고 Q를 길게 눌러 넘어간 뒤 뒤에서 공포를 걸어요.",
    "적 뒤로 넘어가 아군 쪽으로 몰 때"
   ],
   [
    [
     "R",
     "평",
     "Q"
    ],
    "도망가는 적을 붙잡고 이동기를 쓸 때 Q를 길게 눌러 따라가요.",
    "멀리 도망가는 적을 따라잡을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/warwick/combos"
 },
 "skills/Xayah": {
  "slug": "xayah",
  "skills": [
   {
    "key": "P",
    "name": "관통상",
    "easy": "스킬을 쓰면 다음 평타들이 적을 뚫고 깃털을 남겨요",
    "detail": "스킬 사용 후 다음 기본 공격이 경로에 있는 적을 모두 관통하고 깃털을 남깁니다.",
    "sprite": "passive5.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_P1.jpg"
   },
   {
    "key": "Q",
    "name": "깃털 연타",
    "easy": "앞으로 깃털 두 개를 던져요",
    "detail": "자야가 일렬로 두 개의 깃털을 던집니다. 깃털은 마지막에 땅에 떨어지며 나중에 다시 불러들일 수 있습니다.",
    "sprite": "spell16.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_Q1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "35"
   },
   {
    "key": "W",
    "name": "죽음의 깃",
    "easy": "잠시 더 빠르고 세게 때려요",
    "detail": "자야가 깃털 칼날 폭풍을 일으켜 기본 공격의 피해량과 공격 속도가 상승합니다. 적 챔피언을 공격하면 이동 속도도 증가합니다.",
    "sprite": "spell16.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_W1.jpg",
    "cd": "18/17/16/15/14",
    "mana": "60/55/50/45/40"
   },
   {
    "key": "E",
    "name": "깃부르미",
    "easy": "깃털을 불러들여 세 개 이상 맞은 적을 묶어요",
    "detail": "모든 깃털을 자신에게로 불러들여 경로에 있는 적에게 피해를 입히고 속박시킵니다.",
    "sprite": "spell16.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_E1.jpg",
    "cd": "12/11/10/9/8",
    "mana": "20"
   },
   {
    "key": "R",
    "name": "저항의 비상",
    "easy": "공중으로 날아 공격을 피하며 앞에 깃털을 뿌려요",
    "detail": "자야가 공중으로 도약해 잠시 동안 대상으로 지정할 수 없게 되고, 잠시 후 원뿔 모양으로 깃털을 발사합니다. 깃털은 마지막에 땅에 떨어지며 나중에 다시 불러들일 수 있습니다.",
    "sprite": "spell16.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0498/ability_0498_R1.jpg",
    "cd": "140/120/100",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "평",
     "E"
    ],
    "두 깃털과 평타 깃털이 한 줄에 놓이면 바로 당겨 묶어요.",
    "정면으로 오는 적을 빠르게 묶을 때"
   ],
   [
    [
     "R",
     "이동",
     "E"
    ],
    "위험한 공격을 피하고 깃털 세 개 이상이 적을 지나도록 옆으로 걸어요.",
    "큰 기술을 피하고 역으로 묶을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/xayah/combos"
 },
 "skills/Xerath": {
  "slug": "xerath",
  "skills": [
   {
    "key": "P",
    "name": "마나 쇄도",
    "easy": "가끔 평타로 마나를 채워요",
    "detail": "제라스의 기본 공격이 주기적으로 마나를 회복해 줍니다. 제라스가 유닛을 처치하면 이 스킬의 재사용 대기시간이 감소합니다.",
    "sprite": "passive5.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_P1.jpg"
   },
   {
    "key": "Q",
    "name": "비전 파동",
    "easy": "길게 눌러 사거리를 늘린 뒤 일직선으로 쏴요",
    "detail": "긴 사거리를 지닌 에너지 포를 쏘아 적중한 모든 적에게 마법 피해를 줍니다.",
    "sprite": "spell16.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_Q1.jpg",
    "cd": "9/8/7/6/5",
    "mana": "80/90/100/110/120"
   },
   {
    "key": "W",
    "name": "파멸의 눈",
    "easy": "하늘에서 마법을 떨어뜨려 느리게 하고 가운데를 더 세게 때려요",
    "detail": "비전 에너지 폭격을 가하여 목표 지역에 있는 모든 적의 속도를 늦추고 마법 피해를 가합니다. 범위 중앙에 있는 대상은 추가 피해를 입고, 더 강한 둔화 효과를 적용받습니다.",
    "sprite": "spell16.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_W1.jpg",
    "cd": "14/13/12/11/10",
    "mana": "80/90/100/110/120"
   },
   {
    "key": "E",
    "name": "충격 구체",
    "easy": "전기 구체가 멀리 날아갈수록 적을 오래 기절시켜요",
    "detail": "적 한 명에게 마법 피해를 주며 기절시킵니다.",
    "sprite": "spell16.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_E1.jpg",
    "cd": "13/12.5/12/11.5/11",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "R",
    "name": "비전 의식",
    "easy": "제자리에 서서 먼 곳에 마법을 여러 번 떨어뜨려요",
    "detail": "제라스가 이동 불가 상태가 되며, 원거리 공격을 여러 발 발사할 수 있게 됩니다.",
    "sprite": "spell16.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0101/ability_0101_R1.jpg",
    "cd": "130/115/100",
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
    "기절을 맞히면 W 중앙부터 맞히고 Q를 상대 거리에 맞춰 쏴요.",
    "가까이 다가오는 적을 멈출 때"
   ],
   [
    [
     "W",
     "Q",
     "R"
    ],
    "둔화에 맞춰 광선을 쏘고 멀어진 적만 안전한 곳에서 포격해요.",
    "멀리 도망가는 적을 포격할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/xerath/combos"
 },
 "skills/XinZhao": {
  "slug": "xinzhao",
  "skills": [
   {
    "key": "P",
    "name": "결심",
    "easy": "세 번째 공격마다 더 세게 때리고 회복해요",
    "detail": "세 번째 기본 공격 시마다 추가 피해를 입히고 자신의 체력을 회복합니다.",
    "sprite": "passive5.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_P1.jpg"
   },
   {
    "key": "Q",
    "name": "삼조격",
    "easy": "다음 세 번의 평타를 강화하고 세 번째에 적을 띄워요",
    "detail": "신 짜오의 다음 세 번의 기본 공격이 더 큰 피해를 입히고, 세 번째 공격에서 상대를 공중으로 띄웁니다.",
    "sprite": "spell16.png",
    "x": 0,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_Q1.jpg",
    "cd": "7/6.5/6/5.5/5",
    "mana": "30"
   },
   {
    "key": "W",
    "name": "풍전참뢰",
    "easy": "앞을 베고 길게 찔러 맞힌 적에게 더 멀리 돌진할 수 있어요",
    "detail": "신 짜오가 창으로 앞을 가른 뒤 그대로 찌릅니다. 적중당한 적은 둔화되며 도전 받은 상태가 됩니다.",
    "sprite": "spell16.png",
    "x": 48,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_W1.jpg",
    "cd": "12/11/10/9/8",
    "mana": "60"
   },
   {
    "key": "E",
    "name": "무쌍돌격",
    "easy": "적에게 돌진해 주변을 느리게 하고 빠르게 때려요",
    "detail": "신 짜오가 적에게 돌격하여 공격 속도를 얻고 그 지점에 있던 모든 적에게 피해를 입히며 잠시 둔화시킵니다. 도전 받은 상태인 대상에게는 이 스킬의 사거리가 증가합니다.",
    "sprite": "spell16.png",
    "x": 96,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_E1.jpg",
    "cd": "11",
    "mana": "60"
   },
   {
    "key": "R",
    "name": "현월수호",
    "easy": "겨루던 적 외에는 밀어내고 원 밖에서 오는 피해를 막아요",
    "detail": "기본 지속 효과로 신 짜오가 자신이 최근에 피해를 입힌 적에게 도전합니다. 사용 시, 신 짜오가 주위 적들에게 각 유닛의 현재 체력에 비례한 피해를 입히고 도전 받지 않은 대상을 뒤로 밀어내며 일정 거리 밖에 있는 적 챔피언에게 피해를 받지 않는 상태가 됩니다.",
    "sprite": "spell16.png",
    "x": 144,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0005/ability_0005_R1.jpg",
    "cd": "120/110/100",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "평",
     "Q",
     "평"
    ],
    "첫 평타 뒤 Q를 켜고 세 번째 강화 평타까지 같은 적을 때려요.",
    "한 명에게 붙어 연속으로 때릴 때"
   ],
   [
    [
     "W",
     "E",
     "R"
    ],
    "멀리 찔러 돌진 거리를 늘리고 목표 외의 적을 밀어 둘러싸이지 않게 해요.",
    "여러 적 사이에서 한 명만 남길 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/xinzhao/combos"
 },
 "skills/Yasuo": {
  "slug": "yasuo",
  "skills": [
   {
    "key": "P",
    "name": "낭인의 길",
    "easy": "움직여 보호막을 준비하고 치명타 확률을 더 많이 얻어요",
    "detail": "야스오의 치명타 확률이 증가합니다. 또한, 야스오는 이동할 때마다 보호막이 충전되며, 챔피언이나 몬스터로부터 피해를 입으면 보호막이 발동됩니다.",
    "sprite": "passive5.png",
    "x": 0,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_P1.jpg"
   },
   {
    "key": "Q",
    "name": "강철 폭풍",
    "easy": "앞을 두 번 찔러 맞히면 다음엔 회오리를 날려 적을 띄워요",
    "detail": "전방으로 내질러 일직선 상의 모든 적에게 피해를 입힙니다. 적중 시, 몇 초간 폭풍 구름 효과가 1회 중첩됩니다. 2회 중첩되면 강철 폭풍 스킬이 회오리바람을 발사하여 공중으로 띄워올립니다. 강철 폭풍은 기본 공격으로 간주되어 같은 효과가 적용됩니다.",
    "sprite": "spell16.png",
    "x": 192,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_Q1.jpg",
    "cd": "4"
   },
   {
    "key": "W",
    "name": "바람 장막",
    "easy": "장막을 세워 날아오는 공격을 막아요",
    "detail": "4초간 모든 적의 투사체를 막아주는 움직이는 벽을 생성합니다.",
    "sprite": "spell16.png",
    "x": 240,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_W1.jpg",
    "cd": "25/23/21/19/17"
   },
   {
    "key": "E",
    "name": "질풍검",
    "easy": "적을 뚫고 이동하며 같은 적은 바로 다시 못 타요",
    "detail": "대상 적을 뚫고 돌진하여 마법 피해를 입힙니다. 이후 사용할 때마다 돌진의 피해량이 증가하며 최대치에 도달하면 더 이상 증가하지 않습니다. 몇 초 내에는 동일한 대상에게 재사용할 수 없습니다. 돌진 도중 사용할 경우, 강철 폭풍이 원형으로 타격합니다.",
    "sprite": "spell16.png",
    "x": 288,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_E1.jpg"
   },
   {
    "key": "R",
    "name": "최후의 숨결",
    "easy": "공중에 뜬 적에게 날아가 연달아 베어요",
    "detail": "공중에 뜬 적 챔피언에게 점멸하여 물리 피해를 입히고, 해당 지역에서 공중에 떠 있는 모든 적을 공중에 붙들어둡니다. 기류가 최대치로 차는 대신, 폭풍 구름의 중첩이 모두 초기화됩니다. 이후 몇 초 동안 야스오의 치명타에 높은 방어구 관통력이 추가로 적용됩니다.",
    "sprite": "spell16.png",
    "x": 336,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0157/ability_0157_R1.jpg",
    "cd": "70/50/30"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q"
    ],
    "미니언을 타는 중 Q를 쓰면 도착 지점 주변을 원형으로 베어요.",
    "미니언 곁에 적이 모여 있을 때"
   ],
   [
    [
     "Q",
     "R",
     "평"
    ],
    "세 번째 Q 회오리로 띄우고 포탑과 아군 위치를 본 뒤 궁으로 따라가요.",
    "회오리로 띄운 적을 따라갈 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/yasuo/combos"
 },
 "skills/Yone": {
  "slug": "yone",
  "skills": [
   {
    "key": "P",
    "name": "사냥꾼의 길",
    "easy": "두 검을 번갈아 쓰고 치명타 확률을 더 많이 얻어요",
    "detail": "요네가 두 번째 공격을 할 때마다 마법 피해를 입힙니다. 또한 요네의 치명타 확률이 증가합니다.",
    "sprite": "passive5.png",
    "x": 48,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_P1.jpg"
   },
   {
    "key": "Q",
    "name": "필멸의 검",
    "easy": "두 번 찔러 맞히면 다음엔 전진하며 적을 띄워요",
    "detail": "전방으로 검을 내질러 일직선상의 모든 적에게 피해를 입힙니다. 적중 시, 몇 초간 폭풍 구름 효과가 1회 중첩됩니다. 2회 중첩되면 전방으로 돌진하며 돌풍을 날려 적을 공중으로 띄워 올립니다.",
    "sprite": "spell16.png",
    "x": 384,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_Q1.jpg",
    "cd": "4"
   },
   {
    "key": "W",
    "name": "영혼 가르기",
    "easy": "앞을 넓게 베어 보호막을 얻어요",
    "detail": "전방 원뿔 범위 내 모든 적을 가르며 보호막을 획득합니다. 적중한 챔피언 수만큼 보호막 흡수량이 증가합니다. 영혼 가르기의 재사용 대기시간과 시전 시간은 공격 속도에 비례합니다.",
    "sprite": "spell16.png",
    "x": 432,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_W1.jpg",
    "cd": "14"
   },
   {
    "key": "E",
    "name": "영혼해방",
    "easy": "몸을 두고 싸우다가 돌아오며 때렸던 적에게 추가 피해를 줘요",
    "detail": "요네의 영혼이 육신을 떠나 이동 속도가 증가합니다. 지속시간이 끝나면 요네의 영혼은 다시 육신으로 돌아오며 영혼 상태에서 입힌 피해량의 일부를 다시 입힙니다.",
    "sprite": "spell17.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_E1.jpg",
    "cd": "22/19/16/13/10"
   },
   {
    "key": "R",
    "name": "운명봉인",
    "easy": "앞으로 길게 돌진해 적들을 모아 띄워요",
    "detail": "요네가 강력한 일격을 날리며 경로에 있는 마지막 챔피언 뒤로 순간적으로 이동하고 적중한 모든 적을 자신 쪽으로 끌어당깁니다.",
    "sprite": "spell17.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0777/ability_0777_R1.jpg",
    "cd": "120/100/80"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "W",
     "평",
     "E"
    ],
    "세 번째 Q를 준비해 들어가고 보호막이 사라지기 전에 몸으로 돌아와요.",
    "세 번째 찌르기로 치고 빠질 때"
   ],
   [
    [
     "E",
     "R",
     "Q",
     "W"
    ],
    "영혼으로 진입해 일렬로 모인 적을 끌어 모으고 앞을 넓게 베어요.",
    "일렬로 선 적에게 한타를 열 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/yone/combos"
 },
 "skills/Yorick": {
  "slug": "yorick",
  "skills": [
   {
    "key": "P",
    "name": "영혼의 길잡이",
    "easy": "근처에서 적이 죽으면 무덤이 생기고 무덤에서 안개 망령을 불러요",
    "detail": "저주받은 무리: 요릭이 안개 망령 무리를 소환해 주변 적을 공격합니다.",
    "sprite": "passive5.png",
    "x": 96,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_P1.jpg"
   },
   {
    "key": "Q",
    "name": "최후의 의식",
    "easy": "다음 평타로 회복하며 막타를 치면 무덤을 만들어요",
    "detail": "요릭이 다음번 기본 공격 시 추가 피해를 입히고 체력을 회복합니다. 대상이 챔피언이나 대형 몬스터인 경우 또는 대상을 처치하면 무덤이 생성됩니다.",
    "sprite": "spell17.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_Q1.jpg",
    "cd": "6/5.5/5/4.5/4",
    "mana": "20"
   },
   {
    "key": "W",
    "name": "망자의 진",
    "easy": "적을 가두는 둥근 벽을 세워요",
    "detail": "요릭이 대상 지점에 벽을 세워 적의 이동을 막습니다. 벽은 공격을 받으면 파괴됩니다.",
    "sprite": "spell17.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_W1.jpg",
    "cd": "20/18/16/14/12",
    "mana": "70"
   },
   {
    "key": "E",
    "name": "애도의 안개",
    "easy": "안개를 맞힌 적에게 망령들이 뛰어들어요",
    "detail": "요릭이 대상에게 방어력을 감소시키고, 피해를 입히고, 이동 속도를 늦추며 표식을 남기는 안개의 구를 던집니다. 소환한 유닛은 표식이 있는 대상 쪽으로 이동할 때 이동 속도가 증가합니다.",
    "sprite": "spell17.png",
    "x": 192,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_E1.jpg",
    "cd": "12/11/10/9/8",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "R",
    "name": "군도의 장송곡",
    "easy": "안개 마녀를 불러 함께 싸워요",
    "detail": "요릭이 안개 마녀를 소환합니다. 요릭이 안개 마녀의 표적을 공격하면 추가 피해를 입힙니다. 안개 마녀는 죽은 적을 안개 망령으로 다시 일으킵니다.",
    "sprite": "spell17.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0083/ability_0083_R1.jpg",
    "cd": "160/130/100",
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
    "첫 평타 뒤 Q로 한 번 더 치고 미니언을 처치해 무덤을 준비해요.",
    "미니언을 처치해 무덤을 만들 때"
   ],
   [
    [
     "E",
     "W",
     "Q"
    ],
    "망령이 있는 상태에서 안개를 맞히고 퇴로를 가둔 뒤 직접 내려쳐요.",
    "망령과 함께 한 명을 가둬 잡을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/yorick/combos"
 },
 "skills/Yunara": {
  "slug": "yunara",
  "skills": [
   {
    "key": "P",
    "name": "최초의 땅의 맹세",
    "easy": "치명타가 터지면 마법 피해도 들어가요",
    "detail": "유나라의 치명타가 추가 마법 피해를 입힙니다.",
    "sprite": "passive5.png",
    "x": 144,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_P1.jpg"
   },
   {
    "key": "Q",
    "name": "영혼 단련",
    "easy": "빠르게 때리며 주변 적에게 평타가 퍼져요",
    "detail": "유나라의 공격 속도가 증가하고 적중 시 추가 피해를 입히며 기본 공격이 주변 적에게 확산됩니다.",
    "sprite": "spell17.png",
    "x": 288,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_Q1.jpg"
   },
   {
    "key": "W",
    "name": "심판의 궤적 | 파멸의 궤적",
    "easy": "구슬을 던져 느리게 하고 궁극기 중에는 광선을 쏴요",
    "detail": "유나라가 회전하는 기도의 구슬을 날려 적에게 피해를 입히고 둔화시킵니다. 초월 상태에서는 유나라가 빛줄기를 발사해 적에게 피해를 입히고 둔화시킵니다.",
    "sprite": "spell17.png",
    "x": 336,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_W1.jpg"
   },
   {
    "key": "E",
    "name": "칸메이의 발자취 | 닿지 않는 그림자",
    "easy": "빠르게 달리고 궁극기 중에는 짧게 돌진해요",
    "detail": "유나라가 유체화 상태가 되고 이동 속도가 증가합니다. 초월 상태에서는 유나라가 한 방향으로 돌진합니다.",
    "sprite": "spell17.png",
    "x": 384,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_E1.jpg"
   },
   {
    "key": "R",
    "name": "자기 초월",
    "easy": "잠시 Q와 W, E가 모두 강해져요",
    "detail": "유나라가 초월 상태에 돌입해 기본 스킬을 강화합니다.",
    "sprite": "spell17.png",
    "x": 432,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0804/ability_0804_R1.jpg"
   }
  ],
  "combos": [
   [
    [
     "W",
     "E",
     "평",
     "Q"
    ],
    "구슬로 늦추고 사거리에 들어가 평타를 쏘며 Q가 준비되면 켜요.",
    "평타 밖의 적을 따라붙을 때"
   ],
   [
    [
     "R",
     "E",
     "W",
     "평"
    ],
    "초월 중에 옆으로 돌진해 광선 각도를 만들고 평타를 이어 가요.",
    "초월 상태에서 옆으로 파고들 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/yunara/combos"
 },
 "skills/Yuumi": {
  "slug": "yuumi",
  "skills": [
   {
    "key": "P",
    "name": "야옹이 친구",
    "easy": "적 챔피언을 맞히면 가끔 회복하고 가장 친한 아군에게 붙으면 더 강해져요",
    "detail": "기본 공격이나 스킬로 챔피언을 맞히면 주기적으로 유미가 체력을 회복하고 다음으로 밀착하는 아군의 체력을 회복시킵니다. 유미는 밀착한 아군과 특별한 유대를 형성합니다. 가장 유대가 긴밀한 아군에게 밀착한 동안 유미의 스킬이 강화됩니다.",
    "sprite": "passive5.png",
    "x": 192,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_P1.jpg"
   },
   {
    "key": "Q",
    "name": "사르르탄",
    "easy": "미사일을 쏘고 아군에게 붙어 있으면 방향을 조종해요",
    "detail": "유미가 미사일을 발사해 처음으로 맞힌 적에게 피해를 입히고 둔화시킵니다. 미사일이 1.35초 이상 날아가 적중할 경우 피해량이 추가되고 둔화 효과가 강화됩니다. 단짝에게 붙어있을 때는 둔화 효과가 항상 강화되며, 둔화 적용 시 단짝이 강화되어 적중 시 추가 피해를 입힙니다. 아군과 밀착한 상태일 때는 미사일의 궤도를 잠시 마우스로 조종할 수 있습니다.",
    "sprite": "spell17.png",
    "x": 0,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_Q1.jpg",
    "cd": "6.5",
    "mana": "50/55/60/65/70/75"
   },
   {
    "key": "W",
    "name": "너랑 유미랑!",
    "easy": "아군에게 붙어 함께 이동하고 공격을 피해요",
    "detail": "유미가 대상 아군에게 돌진하여 포탑을 제외한 유닛이 대상으로 지정할 수 없는 상태가 됩니다. 단짝에게 붙어있을 때 유미의 체력 회복 및 보호막 효과가 증폭되고 단짝은 적중 시 체력을 회복합니다.",
    "sprite": "spell17.png",
    "x": 48,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_W1.jpg"
   },
   {
    "key": "E",
    "name": "슈우우웅",
    "easy": "나 또는 붙어 있는 아군을 보호하고 빠르게 해요",
    "detail": "유미가 보호막을 얻고 이동 속도와 공격 속도가 증가합니다. 아군과 밀착된 상태인 경우 이 효과는 유미 대신 해당 아군에게 적용됩니다.",
    "sprite": "spell17.png",
    "x": 96,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_E1.jpg",
    "cd": "10",
    "mana": "80/90/100/110/120"
   },
   {
    "key": "R",
    "name": "대단원",
    "easy": "파도를 여러 번 보내 아군을 회복하고 적을 때려요",
    "detail": "유미가 정신을 집중해 파동을 다섯 번 발사합니다. 파동은 적에게 피해를 입히고 아군의 체력을 회복시킵니다. 정신을 집중하는 동안 이동하거나 밀착할 수 있으며, 슈우우웅! 스킬도 사용할 수 있습니다. 단짝에게 붙어있으면 마우스로 이 스킬을 조종할 수 있습니다.",
    "sprite": "spell17.png",
    "x": 144,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0350/ability_0350_R1.jpg",
    "cd": "120/110/100",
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
    "아군에게 붙고 맞기 전에 보호막을 써요. 미사일은 미니언 옆으로 휘어요.",
    "아군이 적과 견제를 주고받을 때"
   ],
   [
    [
     "W",
     "R",
     "E"
    ],
    "위험한 아군에게 옮겨 파도를 보내며 보호막도 함께 써요.",
    "다른 아군이 물려 급히 살려야 할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/yuumi/combos"
 },
 "skills/Zaahen": {
  "slug": "zaahen",
  "skills": [
   {
    "key": "P",
    "name": "전쟁 단련",
    "easy": "챔피언과 싸울수록 강해지고 표시가 가득 차면 부활할 수 있어요",
    "detail": "적 챔피언에게 기본 공격 및 스킬 적중 시 결심 중첩이 쌓이며, 자헨이 중첩당 추가 공격력을 얻습니다. 결심이 가득 차면 자헨이 얻는 추가 공격력이 증가하고 부활할 수 있습니다.",
    "sprite": "passive5.png",
    "x": 240,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_P1.jpg"
   },
   {
    "key": "Q",
    "name": "다르킨의 글레이브",
    "easy": "두 번 때려 회복하고 다시 누르면 다음 평타로 적을 띄워요",
    "detail": "자헨이 다음 기본 공격 시 두 번 공격하며 추가 피해를 입히고 체력을 회복합니다. 자헨은 이 스킬을 다시 사용해 다음 기본 공격 시 대상에게 추가 피해를 입히고 공중에 띄울 수 있습니다.",
    "sprite": "spell17.png",
    "x": 192,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_Q1.jpg",
    "cd": "8/7.5/7/6.5/6",
    "mana": "25"
   },
   {
    "key": "W",
    "name": "공포의 귀환",
    "easy": "앞을 찔러 맞은 적을 당겨요",
    "detail": "자헨이 지정한 방향으로 내질러 적중한 적에게 피해를 입히고 끌어당깁니다.",
    "sprite": "spell17.png",
    "x": 240,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_W1.jpg",
    "cd": "14/13.5/13/12.5/12",
    "mana": "50"
   },
   {
    "key": "E",
    "name": "찬란한 쇄도",
    "easy": "돌진해서 주변 적을 베어요",
    "detail": "자헨이 지정한 위치로 돌진하고 주변을 가릅니다.",
    "sprite": "spell17.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_E1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "40"
   },
   {
    "key": "R",
    "name": "단호한 판결",
    "easy": "날아올라 내려찍고 준 피해 일부만큼 회복해요",
    "detail": "자헨이 날아오른 후 아래로 내려찍으며 적에게 피해를 입히고 입힌 피해량의 일부만큼 체력을 회복합니다.",
    "sprite": "spell17.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0904/ability_0904_R1.jpg",
    "cd": "110/95/80",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "평",
     "Q",
     "평",
     "Q",
     "평"
    ],
    "두 번 베어 회복한 뒤 재사용으로 다음 평타에 적을 띄워요.",
    "근접전에서 회복하며 적을 띄울 때"
   ],
   [
    [
     "W",
     "E",
     "R"
    ],
    "끌어온 적의 이동 방향으로 짧게 돌진하고 여러 명 위에 내려찍어 회복해요.",
    "한타에서 여럿을 맞혀 회복할 때"
   ]
  ]
 },
 "skills/Zac": {
  "slug": "zac",
  "skills": [
   {
    "key": "P",
    "name": "세포 분열",
    "easy": "떨어진 조각을 주워 회복하고 죽어도 조각들이 합쳐지면 살아나요",
    "detail": "자크는 스킬로 적을 맞힐 때마다 몸에서 조각이 떨어져 나갑니다. 이 조각들을 다시 흡수하면 체력을 회복할 수 있습니다. 자크는 치명상을 입으면 4조각으로 갈라졌다가 다시 합쳐지려고 모입니다. 몸 조각 중 하나라도 생존할 경우, 살아남은 조각의 체력에 비례한 체력을 가지고 부활합니다. 각각의 조각은 자크의 최대 체력, 방어력과 마법 저항력의 일부를 보유합니다. 이 스킬의 재사용 대기시간은 5분입니다.",
    "sprite": "passive5.png",
    "x": 288,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_P1.jpg"
   },
   {
    "key": "Q",
    "name": "탄성 주먹",
    "easy": "한 적을 붙잡고 다른 적을 평타로 때리면 둘을 부딪치게 해요",
    "detail": "자크가 팔을 쭉 뻗어 적을 붙잡습니다. 다른 적을 공격하면 둘을 서로에게 던져 충돌하게 합니다.",
    "sprite": "spell17.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_Q1.jpg",
    "cd": "14/12.5/11/9.5/8"
   },
   {
    "key": "W",
    "name": "불안정 물질",
    "easy": "주변 적에게 피해를 주고 몸에서 조각을 떨어뜨려요",
    "detail": "자크의 몸이 폭발하며 주위 적들에게 대상 최대 체력의 일정 비율에 해당하는 마법 피해를 입힙니다.",
    "sprite": "spell17.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_W1.jpg",
    "cd": "5"
   },
   {
    "key": "E",
    "name": "새총 발사",
    "easy": "길게 눌러 멀리 점프하고 착지하며 적을 띄워요",
    "detail": "자크가 지면에 두 팔을 붙이고 뒤로 늘어난 다음, 전방으로 몸을 날립니다.",
    "sprite": "spell17.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_E1.jpg",
    "cd": "21/18/15/12/9"
   },
   {
    "key": "R",
    "name": "바운스!",
    "easy": "여러 번 튕기면서 적을 밀어내요",
    "detail": "자크가 4회 튀어 올라 적중당한 적을 공중에 띄우고 둔화시킵니다.",
    "sprite": "spell17.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0154/ability_0154_R1.jpg",
    "cd": "120/105/90"
   }
  ],
  "combos": [
   [
    [
     "E",
     "W",
     "Q",
     "평"
    ],
    "뛰어들어 띄운 뒤 한 적을 잡고 다른 적이나 미니언을 때려 부딪치게 해요.",
    "멀리서 뛰어들어 적을 묶을 때"
   ],
   [
    [
     "Q",
     "평",
     "R",
     "W"
    ],
    "서로 다른 적을 부딪치게 하고 튕기며 떨어진 조각을 주워요.",
    "적 여럿과 이미 뒤엉켜 있을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/zac/combos"
 },
 "skills/Zed": {
  "slug": "zed",
  "skills": [
   {
    "key": "P",
    "name": "약자 멸시",
    "easy": "피가 적은 적에게 평타로 추가 피해를 줘요",
    "detail": "제드가 체력이 낮은 적을 기본 공격하면 마법 피해를 추가로 입힙니다. 같은 적 챔피언에게는 몇 초가 지나야 이 효과가 다시 적용됩니다.",
    "sprite": "passive5.png",
    "x": 336,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_P1.jpg"
   },
   {
    "key": "Q",
    "name": "예리한 표창",
    "easy": "나와 그림자가 함께 표창을 던져요",
    "detail": "제드와 그림자가 표창을 던집니다. 각 표창은 적에게 명중하면 피해를 입힙니다.",
    "sprite": "spell17.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_Q1.jpg",
    "cd": "6"
   },
   {
    "key": "W",
    "name": "살아있는 그림자",
    "easy": "그림자를 보내고 다시 누르면 서로 자리를 바꿔요",
    "detail": "기본 지속 효과: 제드와 그림자가 같은 스킬로 동일한 대상을 공격하면 제드가 기력을 회복합니다. 기력 회복은 스킬 사용 시마다 한 번씩만 가능합니다. 사용 시: 제드의 그림자가 전방으로 질주하여, 몇 초간 그 자리에 유지됩니다. 이 스킬을 다시 사용하면 제드가 그림자와 위치를 바꿉니다.",
    "sprite": "spell17.png",
    "x": 144,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_W1.jpg",
    "cd": "20/19/18/17/16"
   },
   {
    "key": "E",
    "name": "그림자 베기",
    "easy": "주변을 베고 그림자에 베인 적을 느리게 해요",
    "detail": "제드와 그림자가 각각 주위 적을 베어 피해를 입힙니다. 그림자의 공격에 맞은 적은 둔화됩니다.",
    "sprite": "spell17.png",
    "x": 192,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_E1.jpg",
    "cd": "5/4.5/4/3.5/3"
   },
   {
    "key": "R",
    "name": "죽음의 표식",
    "easy": "적에게 뛰어든 뒤 때릴수록 잠시 후 표식이 세게 터져요",
    "detail": "제드가 잠시 대상으로 지정할 수 없는 상태가 되어 적 챔피언에게 돌진하며 표식을 남깁니다. 3초가 지나면 표식이 발동되며 표식이 적용된 동안 제드가 대상에게 가한 피해의 일부를 입힙니다.",
    "sprite": "spell17.png",
    "x": 240,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0238/ability_0238_R1.jpg",
    "cd": "120/110/100"
   }
  ],
  "combos": [
   [
    [
     "W",
     "E",
     "Q"
    ],
    "그림자를 옆에 놓고 E로 늦춘 뒤 본체와 그림자 표창을 겹쳐요.",
    "그림자를 앞세워 멀리서 견제할 때"
   ],
   [
    [
     "R",
     "E",
     "Q",
     "평",
     "R"
    ],
    "대상 뒤에 나타나면 공격을 몰아넣고 위험하면 궁 그림자로 돌아와요.",
    "딜러 한 명을 잡고 빠질 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/zed/combos"
 },
 "skills/Zeri": {
  "slug": "zeri",
  "skills": [
   {
    "key": "P",
    "name": "살아있는 배터리",
    "easy": "이동하거나 Q를 쏘면 충전되고 다 차면 다음 평타가 강해져요",
    "detail": "제리의 기본 공격은 마법 피해를 입히며 스킬로 간주됩니다. 이동하거나 집중 사격을 사용하면 제리의 스파크 팩에 에너지가 쌓입니다. 완전히 충전되면 제리의 다음 기본 공격이 추가 피해를 입힙니다.",
    "sprite": "passive5.png",
    "x": 384,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_P1.jpg"
   },
   {
    "key": "Q",
    "name": "집중 사격",
    "easy": "평타처럼 자주 누르며 앞에 있는 적에게 총알을 쏴요",
    "detail": "처음 적중한 적에게 물리 피해를 입히는 공격 7발을 발사합니다. 이 스킬은 기본 공격으로 간주됩니다.",
    "sprite": "spell17.png",
    "x": 288,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_Q1.jpg"
   },
   {
    "key": "W",
    "name": "초강력 레이저",
    "easy": "적을 느리게 하고 벽에 쏘면 긴 레이저가 나가요",
    "detail": "제리가 전기 파동을 발사해 처음 적중하는 적을 둔화시키고 피해를 입힙니다. 파동이 벽에 맞으면 장거리 레이저로 확산됩니다.",
    "sprite": "spell17.png",
    "x": 336,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_W1.jpg",
    "cd": "12/11/10/9/8",
    "mana": "50/60/70/80/90"
   },
   {
    "key": "E",
    "name": "스파크 돌진",
    "easy": "짧게 돌진하거나 벽을 넘고 다음 Q들이 적을 뚫어요",
    "detail": "제리가 짧은 거리를 돌진하며 집중 사격을 충전합니다. 충전된 집중 사격은 적을 꿰뚫습니다. 돌진 시 맞닥트리는 지형을 모두 뛰어넘습니다.",
    "sprite": "spell17.png",
    "x": 384,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_E1.jpg",
    "cd": "24/22.5/21/19.5/18",
    "mana": "90/85/80/75/70"
   },
   {
    "key": "R",
    "name": "번개 방출",
    "easy": "주변에 전기를 뿜고 챔피언을 계속 맞히면 더 빨라져요",
    "detail": "제리가 전류를 방출하고 자신을 과충전해, 피해량과 이동 속도가 증가합니다. 제리가 적 챔피언을 맞힐 때마다 이동 속도 증가 효과가 중첩되고 지속시간이 회복됩니다. 과충전된 동안 집중 사격이 더욱 빠른 3연발 사격으로 바뀌며, 대상 주변 적에게 번개가 연쇄적으로 튑니다.",
    "sprite": "spell17.png",
    "x": 432,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0221/ability_0221_R1.jpg",
    "cd": "80/75/70",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "평",
     "Q"
    ],
    "총알 사이에 완전히 충전된 평타를 섞고 다시 움직여 충전해요.",
    "평타 충전이 끝나 견제할 때"
   ],
   [
    [
     "W",
     "E",
     "Q",
     "R"
    ],
    "벽을 통해 레이저를 쏘고 옆으로 돌진해 관통탄을 쏴요. 궁은 적이 가까울 때 켜요.",
    "벽 옆에서 근접 한타에 합류할 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/zeri/combos"
 },
 "skills/Ziggs": {
  "slug": "ziggs",
  "skills": [
   {
    "key": "P",
    "name": "짧은 도화선",
    "easy": "가끔 평타가 강해지고 스킬을 쓰면 더 빨리 준비돼요",
    "detail": "주기적으로 직스의 다음 기본 공격이 추가 마법 피해를 입힙니다. 직스가 스킬을 사용할 때마다 재사용 대기시간이 감소합니다.",
    "sprite": "passive5.png",
    "x": 432,
    "y": 48,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_P1.jpg"
   },
   {
    "key": "Q",
    "name": "반동 폭탄",
    "easy": "바닥을 튕겨 가는 폭탄을 던져요",
    "detail": "직스가 반동 폭탄을 던져 마법 피해를 입힙니다.",
    "sprite": "spell17.png",
    "x": 0,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_Q1.jpg",
    "cd": "6/5.5/5/4.5/4",
    "mana": "50/55/60/65/70"
   },
   {
    "key": "W",
    "name": "휴대용 폭약",
    "easy": "폭약으로 나와 적을 밀쳐내거나 체력이 낮은 포탑을 부숴요",
    "detail": "직스가 폭약을 던지면 잠시 후, 혹은 스킬을 다시 사용할 때 폭발합니다. 폭발하면 적에게 마법 피해를 입히며 뒤로 밀어냅니다. 직스 역시 밀려나지만 피해는 입지 않습니다. 약해진 적 포탑에는 휴대용 폭약이 마법공학 폭발을 일으켜 피해를 입힐 수 있습니다.",
    "sprite": "spell17.png",
    "x": 48,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_W1.jpg",
    "cd": "20/18/16/14/12",
    "mana": "80"
   },
   {
    "key": "E",
    "name": "마법공학 지뢰밭",
    "easy": "지뢰를 깔아 밟은 적을 느리게 해요",
    "detail": "직스가 밟으면 폭발하는 지뢰를 뿌려, 지뢰에 닿은 적은 마법 피해를 입고 둔화됩니다. 같은 대상이 연속해서 지뢰를 밟으면 받는 피해량이 감소합니다.",
    "sprite": "spell17.png",
    "x": 96,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_E1.jpg",
    "cd": "16",
    "mana": "70/80/90/100/110"
   },
   {
    "key": "R",
    "name": "지옥 화염 폭탄",
    "easy": "먼 곳에 큰 폭탄을 던져 중앙에 더 큰 피해를 줘요",
    "detail": "직스가 궁극의 무기 지옥 화염 폭탄을 조립하여 아주 멀리 날립니다. 폭발의 중심부에 있는 적들은 외곽에 있는 적들보다 더 큰 피해를 입습니다.",
    "sprite": "spell17.png",
    "x": 144,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0115/ability_0115_R1.jpg",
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
    "지뢰로 길을 좁히고 상대가 피할 쪽으로 폭탄을 튕겨요.",
    "도망갈 길을 좁혀 견제할 때"
   ],
   [
    [
     "E",
     "W",
     "W"
    ],
    "지뢰를 깔고 반대쪽에 폭약을 던져 적을 지뢰밭으로 밀어요.",
    "적이 지뢰밭 옆에 서 있을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/ziggs/combos"
 },
 "skills/Zilean": {
  "slug": "zilean",
  "skills": [
   {
    "key": "P",
    "name": "시간의 유리병",
    "easy": "경험치를 모았다가 아군의 레벨을 올려 줘요",
    "detail": "질리언은 시간을 경험치의 형태로 보존하여 아군에게 줄 수 있습니다. 아군의 레벨을 올려줄 수 있을 만큼 경험치가 모이면 해당 아군을 우클릭하여 건네줄 수 있습니다. 질리언 역시 아군에게 준 만큼의 경험치를 얻습니다.",
    "sprite": "passive5.png",
    "x": 0,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_P1.jpg"
   },
   {
    "key": "Q",
    "name": "시한 폭탄",
    "easy": "시간차로 터지는 폭탄을 붙이고 같은 대상에 두 번 붙이면 기절시켜요",
    "detail": "대상 위치에 가까이 오는 유닛(챔피언 우선)에게 들러붙는 폭탄을 던집니다. 폭탄은 3초 뒤 폭발하여 적에게만 광역 피해를 입힙니다. 다른 시한 폭탄 때문에 시한 폭탄이 일찍 폭발하면 적을 기절시킵니다.",
    "sprite": "spell17.png",
    "x": 192,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_Q1.jpg",
    "cd": "10/9.5/9/8.5/8",
    "mana": "60/65/70/75/80"
   },
   {
    "key": "W",
    "name": "되감기",
    "easy": "Q와 E를 더 빨리 다시 쓸 수 있어요",
    "detail": "질리언이 기본 스킬 재사용 대기시간을 줄여 이후 시작될 전투를 준비할 수 있습니다.",
    "sprite": "spell17.png",
    "x": 240,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_W1.jpg",
    "cd": "14/12/10/8/6",
    "mana": "35"
   },
   {
    "key": "E",
    "name": "시간 왜곡",
    "easy": "아군에게 쓰면 빨라지고 적에게 쓰면 느려져요",
    "detail": "질리언이 유닛 주변의 시간을 왜곡시켜 짧은 시간 동안 적의 이동 속도를 줄이거나 아군의 이동 속도를 높입니다.",
    "sprite": "spell17.png",
    "x": 288,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_E1.jpg",
    "cd": "15",
    "mana": "50"
   },
   {
    "key": "R",
    "name": "시간 역행",
    "easy": "아군이나 나에게 걸어 두면 잠시 안에 죽을 때 부활해요",
    "detail": "질리언이 아군 챔피언에게 보호용 시간 룬을 주어 해당 챔피언이 치명적인 피해를 입으면 피해를 입기 전의 시간으로 되돌립니다.",
    "sprite": "spell17.png",
    "x": 336,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0026/ability_0026_R1.jpg",
    "cd": "120/90/60",
    "mana": "125/150/175"
   }
  ],
  "combos": [
   [
    [
     "Q",
     "W",
     "Q"
    ],
    "같은 적에게 두 번째 폭탄을 붙여 첫 폭탄을 즉시 터뜨리고 기절시켜요.",
    "움직임이 적은 상대를 바로 묶을 때"
   ],
   [
    [
     "E",
     "Q",
     "W",
     "Q"
    ],
    "적의 발을 먼저 늦추면 두 폭탄을 연달아 붙이기 쉬워요.",
    "빠르게 움직여 폭탄을 맞히기 힘들 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/zilean/combos"
 },
 "skills/Zoe": {
  "slug": "zoe",
  "skills": [
   {
    "key": "P",
    "name": "반짝반짝!",
    "easy": "스킬을 쓰고 평타를 치면 더 아파요",
    "detail": "스킬 사용 후 기본 공격 시 추가 마법 피해를 입힙니다.",
    "sprite": "passive5.png",
    "x": 48,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_P1.jpg"
   },
   {
    "key": "Q",
    "name": "통통별",
    "easy": "별을 던지고 다시 눌러 방향을 바꿔요. 멀리 날릴수록 강해져요",
    "detail": "조이가 별을 발사합니다. 별이 날아가는 도중에 방향을 바꿀 수 있으며, 별의 총 이동거리에 비례해 피해량이 증가합니다.",
    "sprite": "spell17.png",
    "x": 384,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_Q1.jpg",
    "cd": "8.5/8/7.5/7/6.5",
    "mana": "40/45/50/55/60"
   },
   {
    "key": "W",
    "name": "주문도둑",
    "easy": "바닥에 떨어진 주문을 주워 한 번 쓸 수 있어요",
    "detail": "적이 소환사 주문이나 사용 효과가 있는 아이템을 사용하면 주문 파편이 남고, 조이는 그 파편을 주워 해당 주문 및 효과를 사용할 수 있습니다. 또한 조이가 소환사 주문을 사용하면 미사일이 3개 생성되어 가장 가까운 적에게 날아갑니다.",
    "sprite": "spell17.png",
    "x": 432,
    "y": 144,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_W1.jpg"
   },
   {
    "key": "E",
    "name": "헤롱헤롱쿨쿨방울",
    "easy": "방울을 맞혀 적을 재운 뒤 강한 공격으로 깨워요",
    "detail": "대상을 졸음 상태에 빠지게 한 뒤 잠들게 합니다. 잠든 동안 대상의 마법 저항력이 감소됩니다. 잠든 뒤 처음으로 입는 피해는 두 배로 적용됩니다. (최대치 있음)",
    "sprite": "spell18.png",
    "x": 0,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_E1.jpg",
    "cd": "18/17/16/15/14",
    "mana": "80"
   },
   {
    "key": "R",
    "name": "차원 넘기",
    "easy": "잠깐 다른 곳으로 건너가 공격하고 원래 자리로 돌아와요",
    "detail": "1초 동안 근처 위치로 순간적으로 이동한 뒤 다시 되돌아옵니다.",
    "sprite": "spell18.png",
    "x": 48,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0142/ability_0142_R1.jpg",
    "cd": "11/8/5",
    "mana": "40"
   }
  ],
  "combos": [
   [
    [
     "E",
     "Q",
     "Q"
    ],
    "잠들기 전에 뒤로 별을 보내고 잠이 들 때 앞으로 꺾어 깨워요.",
    "수면 방울이 맞은 적을 노릴 때"
   ],
   [
    [
     "Q",
     "Q",
     "R"
    ],
    "멀리 별을 던졌다가 방향을 돌린 직후 앞으로 넘어가 사거리를 늘려요.",
    "평소 사거리보다 멀리 있는 적을 칠 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/zoe/combos"
 },
 "skills/Zyra": {
  "slug": "zyra",
  "skills": [
   {
    "key": "P",
    "name": "가시 정원",
    "easy": "주변에 씨앗이 생기고 Q나 E로 꽃을 피우면 적을 공격해요",
    "detail": "자이라 주변에 주기적으로 씨앗이 생성되며 생성 속도는 레벨에 따라 더 빨라집니다. 씨앗 근처에서 치명적인 가시나 휘감는 뿌리를 사용하면 식물이 자라나 자이라와 함께 싸웁니다.",
    "sprite": "passive5.png",
    "x": 96,
    "y": 96,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_P1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_P1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_P1.jpg"
   },
   {
    "key": "Q",
    "name": "치명적인 가시",
    "easy": "가시를 터뜨리고 근처 씨앗을 멀리 쏘는 꽃으로 키워요",
    "detail": "굵은 가시덤불이 지면을 뚫고 나와 폭발하며 해당 지역 안에 있는 적에게 마법 피해를 입힙니다. 씨앗 근처에서 치명적인 가시를 사용하면 가시 발사 꽃이 자라나 원거리에서 적을 공격합니다.",
    "sprite": "spell18.png",
    "x": 96,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_Q1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_Q1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_Q1.jpg",
    "cd": "7/6.5/6/5.5/5",
    "mana": "55"
   },
   {
    "key": "W",
    "name": "맹렬한 성장",
    "easy": "꽃을 피울 자리에 씨앗을 심어요",
    "detail": "자이라가 60초간 지속되는 씨앗을 심습니다. 씨앗 근처에서 치명적인 가시나 휘감는 뿌리를 사용하면 식물이 자라나 자이라와 함께 싸웁니다. 씨앗은 여러 개를 보관할 수 있으며 적을 처치할 때마다 맹렬한 성장의 재충전 시간이 줄어듭니다.",
    "sprite": "spell18.png",
    "x": 144,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_W1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_W1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_W1.jpg"
   },
   {
    "key": "E",
    "name": "휘감는 뿌리",
    "easy": "뿌리로 적을 묶고 근처 씨앗을 적을 느리게 하는 꽃으로 키워요",
    "detail": "자이라가 일직선상으로 지면을 뚫는 가시 덩굴을 발사하여, 덩굴이 마주치는 적에게 피해를 입히며 발을 묶습니다. 씨앗 근처에 휘감는 뿌리를 사용하면 덩굴 채찍손이 피어나, 근거리 공격을 펼치며 적의 이동 속도를 감소시킵니다.",
    "sprite": "spell18.png",
    "x": 192,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_E1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_E1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_E1.jpg",
    "cd": "11",
    "mana": "70/75/80/85/90"
   },
   {
    "key": "R",
    "name": "올가미 덩굴",
    "easy": "넓은 덩굴로 적을 띄우고 안에 있는 꽃을 강화해요",
    "detail": "자이라가 뒤틀린 덩굴손을 목표 위치에 소환합니다. 덩굴손은 뻗어 나가며 적들에게 피해를 입히고, 수축하면서 적들을 공중으로 띄웁니다. 덩굴손이 소환된 위치에 있는 식물들은 격분 상태가 됩니다.",
    "sprite": "spell18.png",
    "x": 240,
    "y": 0,
    "sources": [
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_R1.mp4",
     "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_R1.webm"
    ],
    "poster": "https://lol.dyn.riotcdn.net/x/videos/champion-abilities/0143/ability_0143_R1.jpg",
    "cd": "110/100/90",
    "mana": "100"
   }
  ],
  "combos": [
   [
    [
     "E",
     "W",
     "Q",
     "W"
    ],
    "뿌리와 가시가 닿기 전에 씨앗을 하나씩 심어 두 종류의 꽃을 피워요.",
    "다가오는 적을 식물로 막을 때"
   ],
   [
    [
     "E",
     "W",
     "R",
     "Q"
    ],
    "묶인 자리에 꽃을 피우고 궁으로 꽃을 강화해 도주로를 덮어요.",
    "좁은 길에 모인 적의 퇴로를 막을 때"
   ]
  ],
  "ref": "https://mobalytics.gg/lol/champions/zyra/combos"
 }
});
