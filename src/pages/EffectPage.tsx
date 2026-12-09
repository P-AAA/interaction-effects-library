import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getEffectById } from '../data/effects';
import { useEffects } from '../lib/useEffects';
import { getAllStats } from '../lib/stats';
import type { EffectStats } from '../lib/stats';
import { loadEffectWithDetails } from '../lib/effectDetails';
import type { Effect } from '../types';
import { sortEffects } from '../lib/sort';
import EffectDetail from '../components/EffectDetail';

/** 效果详情页 /effect/:id（静态效果与用户投稿都从 useEffects 里找）。
 * 上一个 / 下一个：只在当前效果的同个一级分类里，按热度顺序（与分类页默认排序一致）走；
 * 统计没读到之前不算邻居，避免先按错误顺序跳。 */
export default function EffectPage() {
  const { id } = useParams();
  const { effects, loading } = useEffects();
  const effect = id
    ? effects.find((e) => e.id === id) ?? getEffectById(id)
    : undefined;

  const [stats, setStats] = useState<Map<string, EffectStats> | null>(null);
  useEffect(() => {
    let cancelled = false;
    getAllStats().then(({ stats: s }) => {
      if (!cancelled) setStats(s);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const { prev, next } = useMemo(() => {
    if (!effect || !stats) return { prev: undefined, next: undefined };
    const siblings = sortEffects(
      effects.filter((e) => e.componentCategory === effect.componentCategory),
      'hot',
      stats,
    );
    const i = siblings.findIndex((e) => e.id === effect.id);
    return {
      prev: i > 0 ? siblings[i - 1] : undefined,
      next: i >= 0 && i < siblings.length - 1 ? siblings[i + 1] : undefined,
    };
  }, [effect, effects, stats]);

  // 详情数据按需加载：轻量条目里的描述 / 提示词 / 代码是空的，
  // 从对应分类的详情模块里补齐后再渲染详情页。
  const [detailed, setDetailed] = useState<Effect | null>(null);
  useEffect(() => {
    if (!effect) {
      setDetailed(null);
      return;
    }
    let cancelled = false;
    void loadEffectWithDetails(effect).then((e) => {
      if (!cancelled) setDetailed(e);
    });
    return () => {
      cancelled = true;
    };
  }, [effect]);

  if (!effect && loading) {
    return (
      <div className="rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
        <p className="text-sm text-neutral-500">正在加载…</p>
      </div>
    );
  }

  if (!effect) {
    return (
      <div className="rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
        <p className="text-sm text-neutral-500">找不到这个效果。</p>
        <Link to="/" className="mt-3 inline-block text-sm text-sky-600 hover:underline">
          回首页
        </Link>
      </div>
    );
  }

  if (!detailed || detailed.id !== effect.id) {
    return (
      <div className="rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
        <p className="text-sm text-neutral-500">正在加载…</p>
      </div>
    );
  }
  return <EffectDetail effect={detailed} prev={prev} next={next} />;
}
