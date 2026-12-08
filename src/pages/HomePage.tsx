import { useEffect, useMemo, useState } from 'react';
import { useEffects } from '../lib/useEffects';
import { getStats } from '../lib/stats';
import type { EffectStats } from '../lib/stats';
import { sortEffects } from '../lib/sort';
import type { SortKey } from '../lib/sort';
import EffectCard from '../components/EffectCard';
import SortControl from '../components/SortControl';
import DiscoverySection from '../components/DiscoverySection';

/** 首页：平铺全部效果 + 排序 + 响应式网格；分类筛选改走左侧边栏 */
export default function HomePage() {
  const { effects } = useEffects();
  const [sortKey, setSortKey] = useState<SortKey>('hot');
  const [stats, setStats] = useState<Map<string, EffectStats>>(new Map());

  useEffect(() => {
    let cancelled = false;
    getStats(effects.map((e) => e.id)).then((m) => {
      if (!cancelled) setStats(m);
    });
    return () => {
      cancelled = true;
    };
  }, [effects]);

  const sorted = useMemo(() => sortEffects(effects, sortKey, stats), [effects, sortKey, stats]);

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-bold">交互设计案例库</h1>
        <p className="mt-1 text-sm text-neutral-500">
          每个效果都能直接上手玩：点击、悬停、拖拽都有真实反馈。点卡片标题看提示词和可复制代码。
        </p>
      </div>

      <DiscoverySection />

      <div className="mb-3">
        <SortControl value={sortKey} onChange={setSortKey} />
      </div>

      <p className="mb-3 text-xs text-neutral-400">共 {sorted.length} 个效果</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sorted.map((e) => (
          <EffectCard key={e.id} effect={e} />
        ))}
      </div>
      {sorted.length === 0 && (
        <p className="mt-6 rounded-xl bg-white p-6 text-center text-sm text-neutral-500 ring-1 ring-neutral-200">
          暂无效果。
        </p>
      )}
    </div>
  );
}
