import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useEffects } from '../lib/useEffects';
import { getStats } from '../lib/stats';
import type { EffectStats } from '../lib/stats';
import { sortEffects } from '../lib/sort';
import type { SortKey } from '../lib/sort';
import EffectCard from '../components/EffectCard';
import SortControl from '../components/SortControl';

/**
 * 一级分类页 /category/:componentCategory
 * 二级分类页 /category/:componentCategory/:interactionType
 * 同一组件处理两条路由：有 interactionType 参数时再过滤一层
 */
export default function CategoryPage() {
  const { componentCategory, interactionType } = useParams();
  const { effects } = useEffects();
  const [sortKey, setSortKey] = useState<SortKey>('hot');
  const [stats, setStats] = useState<Map<string, EffectStats>>(new Map());

  const list = useMemo(
    () =>
      effects.filter(
        (e) =>
          e.componentCategory === componentCategory &&
          (!interactionType || e.interactionType === interactionType),
      ),
    [effects, componentCategory, interactionType],
  );

  useEffect(() => {
    let cancelled = false;
    getStats(list.map((e) => e.id)).then((m) => {
      if (!cancelled) setStats(m);
    });
    return () => {
      cancelled = true;
    };
  }, [list]);

  const sorted = useMemo(() => sortEffects(list, sortKey, stats), [list, sortKey, stats]);

  return (
    <div>
      <div className="mb-5">
        <Link to="/" className="text-xs text-sky-600 hover:underline">
          ← 全部效果
        </Link>
        <h1 className="mt-2 text-2xl font-bold">
          {componentCategory}
          {interactionType ? ` / ${interactionType}` : ''}
        </h1>
        <p className="mt-1 text-sm text-neutral-500">共 {sorted.length} 个效果</p>
      </div>
      <div className="mb-4">
        <SortControl value={sortKey} onChange={setSortKey} />
      </div>
      {sorted.length === 0 ? (
        <p className="rounded-xl bg-white p-6 text-sm text-neutral-500 ring-1 ring-neutral-200">
          这个分类下还没有效果，下一轮按相同模式补齐。
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((e) => (
            <EffectCard key={e.id} effect={e} />
          ))}
        </div>
      )}
    </div>
  );
}
