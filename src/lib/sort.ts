/** 排序键：热度 / 收藏最多 / 浏览最多 / 点击最多 / 最新 */
export type SortKey = 'hot' | 'favorites' | 'views' | 'clicks' | 'newest';

/** 与 stats.ts 的 EffectStats 同形；stats 里没有某条效果时按 0 处理 */
export interface EffectStatEntry {
  views: number;
  clicks: number;
  favorites: number;
}

function num(value: unknown): number {
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : 0;
}

/** 热度 = 收藏×5 + 点击×2 + 浏览×1 */
function hotScore(s: EffectStatEntry): number {
  return num(s.favorites) * 5 + num(s.clicks) * 2 + num(s.views) * 1;
}

function timeOf(addedAt: string): number {
  const t = Date.parse(addedAt);
  return Number.isFinite(t) ? t : 0;
}

/**
 * 按指定键排序效果列表。不修改原数组；stats 里缺失的效果按 0 处理，
 * 绝不出现 NaN；并列时保持原顺序（Array.prototype.sort 是稳定的）。
 */
export function sortEffects<T extends { id: string; addedAt: string }>(
  effects: T[],
  key: SortKey,
  stats: Map<string, EffectStatEntry>,
): T[] {
  const fallback: EffectStatEntry = { views: 0, clicks: 0, favorites: 0 };
  const get = (id: string): EffectStatEntry => stats.get(id) ?? fallback;
  return [...effects].sort((a, b) => {
    switch (key) {
      case 'favorites':
        return num(get(b.id).favorites) - num(get(a.id).favorites);
      case 'views':
        return num(get(b.id).views) - num(get(a.id).views);
      case 'clicks':
        return num(get(b.id).clicks) - num(get(a.id).clicks);
      case 'newest':
        return timeOf(b.addedAt) - timeOf(a.addedAt);
      case 'hot':
      default:
        return hotScore(get(b.id)) - hotScore(get(a.id));
    }
  });
}
