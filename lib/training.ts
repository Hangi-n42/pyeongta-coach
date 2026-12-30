import lessons from './lessons.json';
import { C, groups } from './coach';
import { growth } from './progress';
export const drills = lessons as Record<string, string[]>;
export const ranks = ['입문', '새싹', '견습', '숙련', '전문가', '장인'];
export const steps = [0, 10, 32, 80, 170, 320];
export type Practice = Record<string, {
  days: number;
  last: string;
}>;
export function mastery(c: {
  g: number;
  w: number;
}, practice?: Practice[string], record = 0) {
  const sessions = practice?.days || 0;
  // Smoothing only affects the win bonus. A loss cannot reduce the total.
  const experience = c.g * 3,
    wins = Math.floor(c.w * 3 * c.g / (c.g + 10)),
    training = Math.min(60, sessions * 5);
  const high = record * 2;
  const score = experience + wins + training + high;
  const index = steps.filter(s => s <= score).length - 1;
  return {
    index,
    title: ranks[index],
    score,
    experience,
    wins,
    training,
    high,
    sessions,
    next: steps[index + 1]
  };
}
export const prizes = [['sprout', '초록 새싹', '챔피언 훈련 1회'], ['mustache', '든든한 콧수염', '브라움 5승'], ['claw', '삐걱 집게발', '블리츠크랭크 5승'], ['ears', '쫑긋 여우 귀', '아리 5승'], ['glasses', '멋쟁이 선글라스', '원딜 분류 30승'], ['scarf', '빨간 목도리', '일일 미션 7일'], ['hat', '구겨진 졸업모', '멍코치 레벨 6'], ['crown', '삐뚤어진 왕관', '멍코치 레벨 10']];
export function collection(rows: {
  streak: number;
  record: Record<string, number>;
  perfect: boolean;
}[], prefs: any) {
  const score = growth(prefs.coachLog || {}),
    stats = rows[0].record;
  const win = (n: string) => stats[n] || 0;
  const ranged = C.filter(c => groups[c.role] === '원딜').reduce((a, c) => a + win(c.n.replaceAll(' ', '')), 0);
  const unlocked = [Object.keys(prefs.practice || {}).length > 0, win('브라움') >= 5, win('블리츠크랭크') >= 5, win('아리') >= 5, ranged >= 30, score.days >= 7, score.level >= 6, score.level >= 10];
  const secrets: [string, string, boolean][] = [['연승의 미학', '기록 중 최장 5연승', rows[0].streak >= 5], ['평타가 나가유', '원딜 분류 50승', ranged >= 50], ['아리 장인', '아리 30승', win('아리') >= 30], ['사실 제가 본체입니다', '멍코치 최종 진화', score.level >= 10], ['죽지 않는 자', '데스 없이 승리', rows[0].perfect]];
  return {
    items: prizes.filter((_, i) => unlocked[i]).map(([id]) => id),
    secrets: secrets.map(([title, detail, ok]) => ({
      title,
      detail,
      ok
    }))
  };
}
