import { useEffect, useMemo, useState } from 'react';
import { COMPONENT_CATEGORIES, INTERACTION_TYPES } from '../data/effects';
import { useEffects } from '../lib/useEffects';
import { getStats } from '../lib/stats';
import type { EffectStats } from '../lib/stats';
import { sortEffects } from '../lib/sort';
import type { SortKey } from '../lib/sort';
import EffectCard from '../components/EffectCard';
import SortControl from '../components/SortControl';
import DiscoverySection from '../components/DiscoverySection';

/** 首页：平铺全部效果 + 一级分类标签 + 二级类型多选 chips + 排序 + 响应式网格 */
export default function HomePage() {
  const { effects } = useEffects();
  const [category, setCategory] = useState('全部');
  const [types, setTypes] = useState<Set<string>>(new Set());
  const [sortKey, setSortKey] = useState<SortKey>('hot');
  const [stats, setStats] = useState<Map<string, EffectStats>>(new Map());

  const filtered = useMemo(
    () =>
      effects.filter(
        (e) =>
          (category === '全部' || e.componentCategory === category) &&
          (types.size === 0 || types.has(e.interactionType)),
      ),
    [effects, category, types],
  );

  useEffect(() => {
    let cancelled = false;
    getStats(filtered.map((e) => e.id)).then((m) => {
      if (!cancelled) setStats(m);
    });
    return () => {
      cancelled = true;
    };
  }, [filtered]);

  const sorted = useMemo(() => sortEffects(filtered, sortKey, stats), [filtered, sortKey, stats]);

  const toggleType = (t: string) => {
    setTypes((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });
  };

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-bold">交互设计案例库</h1>
        <p className="mt-1 text-sm text-neutral-500">
          每个效果都能直接上手玩：点击、悬停、拖拽都有真实反馈。点卡片标题看提示词和可复制代码。
        </p>
      </div>

      <DiscoverySection />

      <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1">
        {['全部', ...COMPONENT_CATEGORIES.map((c) => c.value)].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition ${
              category === c
                ? 'bg-neutral-900 text-white'
                : 'bg-white text-neutral-600 ring-1 ring-neutral-200 hover:ring-neutral-300'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap gap-1.5">
        {INTERACTION_TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => toggleType(t)}
            className={`rounded-full px-3 py-1 text-xs transition ${
              types.has(t)
                ? 'bg-sky-600 text-white'
                : 'bg-white text-neutral-600 ring-1 ring-neutral-200 hover:ring-neutral-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mb-3">
        <SortControl value={sortKey} onChange={setSortKey} />
      </div>

      <p className="mb-3 text-xs text-neutral-400">共 {sorted.length} 个效果</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((e) => (
          <EffectCard key={e.id} effect={e} />
        ))}
      </div>
      {sorted.length === 0 && (
        <p className="mt-6 rounded-xl bg-white p-6 text-center text-sm text-neutral-500 ring-1 ring-neutral-200">
          没有匹配的效果，试试调整筛选条件。
        </p>
      )}
    </div>
  );
}
