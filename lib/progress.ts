// XP comes exclusively from the post-rework training log. The existing mission
// history and achievements remain visible, without retroactive XP.
export const thresholds = [0, 80, 180, 280, 400, 540, 680, 830, 990, 1170];
export const gates = [1, 3, 6, 10];
export const looks = ['새싹 멍코치', '열혈 멍코치', '한타 선생님', '왕관 멍코치'];
export const titles = ['새싹 훈련생', '한타 길잡이', '설원의 지휘관', '아수라장 챔피언'];
export const stage = (level: number) => gates.filter(n => n <= level).length - 1;
export type Log = Record<string, {
  task: number;
  record: boolean;
}>;
export function growth(log: Log) {
  const list = Object.values(log),
    days = list.length;
  const records = list.filter(d => d.record).length;
  const xp = days * 10 + Math.floor(days / 7) * 20 + records * 5;
  const level = thresholds.filter(n => n <= xp).length;
  const base = thresholds[level - 1],
    end = thresholds[level];
  const target = thresholds[gates[stage(level) + 1] - 1];
  let left = 0;
  while (target && xp + left * 10 + 20 * (Math.floor((days + left) / 7) - Math.floor(days / 7)) < target) left++;
  return {
    xp,
    level,
    days,
    records,
    base,
    end,
    target,
    left
  };
}
