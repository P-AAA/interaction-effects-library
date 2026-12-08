import { useEffect, useRef, useState } from 'react';
import { getStats, isFavorited, reportSubmission, toggleFavorite } from '../lib/stats';

/**
 * 统计展示组件（C 组）。
 * 所有数据都走 B 组 src/lib/stats.ts 的接口，本文件不直接读写 localStorage，
 * 也不直接调 Supabase；没拿到数据时显示本地值或“—”，绝不显示 NaN / undefined。
 */

/** 数字格式化：非有限数字一律显示“—”。 */
function formatCount(value: number | null | undefined): string {
  return typeof value === 'number' && Number.isFinite(value) ? String(value) : '—';
}

interface StatsValue {
  views: number;
  clicks: number;
  favorites: number;
}

/** 星星收藏按钮：点按切换收藏，显示当前状态与收藏数。 */
export function FavoriteButton({ effectId }: { effectId: string }) {
  const [favorited, setFavorited] = useState(() => isFavorited(effectId));
  const [count, setCount] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setFavorited(isFavorited(effectId));
    setCount(null);
    getStats([effectId])
      .then((stats) => {
        if (cancelled) {
          return;
        }
        const item = stats.get(effectId);
        if (item) {
          setCount(item.favorites);
        }
      })
      .catch(() => {
        // 统计接口不可用时不报错、不阻塞收藏操作，只显示“—”。
      });
    return () => {
      cancelled = true;
    };
  }, [effectId]);

  const onToggle = async () => {
    if (busy) {
      return;
    }
    setBusy(true);
    try {
      const result = await toggleFavorite(effectId);
      setFavorited(result.favorited);
      setCount(result.count);
    } catch {
      // 切换失败时保持原状态，不显示错误数字。
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={busy}
      aria-pressed={favorited}
      aria-label={favorited ? '取消收藏' : '收藏'}
      title={favorited ? '取消收藏' : '收藏'}
      className={
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] ring-1 transition ' +
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ' +
        (favorited
          ? 'bg-amber-50 text-amber-600 ring-amber-200 hover:bg-amber-100'
          : 'bg-neutral-100 text-neutral-600 ring-neutral-200 hover:bg-neutral-200')
      }
    >
      <span aria-hidden="true">{favorited ? '★' : '☆'}</span>
      <span>{formatCount(count)}</span>
    </button>
  );
}

/**
 * 统计行：浏览数、点击数、收藏数；没数据时显示“—”。
 * refreshKey 变化时重拉一次（详情页浏览递增完成后用）；extraViews 是乐观加的
 * 浏览数（重拉回数前先显示 +1），重拉完成后通过 onRefreshed 通知调用方清掉，
 * 避免重复加。
 */
export function EffectStats({
  effectId,
  refreshKey = 0,
  extraViews = 0,
  onRefreshed,
}: {
  effectId: string;
  refreshKey?: number;
  extraViews?: number;
  onRefreshed?: () => void;
}) {
  const [stats, setStats] = useState<StatsValue | null>(null);
  const onRefreshedRef = useRef(onRefreshed);
  onRefreshedRef.current = onRefreshed;

  // 换效果时先清空，避免闪出旧效果的数字
  useEffect(() => {
    setStats(null);
  }, [effectId]);

  useEffect(() => {
    let cancelled = false;
    getStats([effectId])
      .then((result) => {
        if (cancelled) {
          return;
        }
        const item = result.get(effectId);
        if (item) {
          setStats({ views: item.views, clicks: item.clicks, favorites: item.favorites });
        }
        // 重拉完成：通知调用方清掉乐观加数，之后只显示后台数
        if (refreshKey > 0) {
          onRefreshedRef.current?.();
        }
      })
      .catch(() => {
        // 统计接口不可用时只显示“—”，不报错。
      });
    return () => {
      cancelled = true;
    };
  }, [effectId, refreshKey]);

  return (
    <p className="text-[11px] text-neutral-400" aria-label="效果统计">
      <span>
        浏览 {formatCount(stats ? stats.views + extraViews : null)}
      </span>
      <span className="mx-1.5 text-neutral-300">·</span>
      <span>
        点击 {formatCount(stats ? stats.clicks : null)}
      </span>
      <span className="mx-1.5 text-neutral-300">·</span>
      <span>
        收藏 {formatCount(stats ? stats.favorites : null)}
      </span>
    </p>
  );
}

/**
 * 举报按钮：只用于用户投稿的效果。
 * 点击调 reportSubmission(effectId)，成功后显示“已举报，待处理”并禁用；
 * 失败时显示“举报失败，请重试”，仍可再次点击。
 */
export function ReportButton({ effectId }: { effectId: string }) {
  const [state, setState] = useState<'idle' | 'reported' | 'failed' | 'busy'>('idle');

  const onReport = async () => {
    if (state === 'busy' || state === 'reported') {
      return;
    }
    setState('busy');
    try {
      const ok = await reportSubmission(effectId);
      setState(ok ? 'reported' : 'failed');
    } catch {
      setState('failed');
    }
  };

  if (state === 'reported') {
    return (
      <span className="inline-flex items-center rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] text-neutral-500 ring-1 ring-neutral-200">
        已举报，待处理
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onReport}
      disabled={state === 'busy'}
      className="inline-flex items-center rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] text-neutral-500 ring-1 ring-neutral-200 transition hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
    >
      {state === 'failed' ? '举报失败，请重试' : '举报'}
    </button>
  );
}
