import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { COMPONENT_CATEGORIES } from '../data/effects';
import { getAllStats } from '../lib/stats';
import type { EffectStats } from '../lib/stats';
import { isSupabaseConfigured } from '../lib/supabase';
import { useEffects } from '../lib/useEffects';

/**
 * 数据分析页 /analytics：
 * - 后端只有 effect_stats 的累计数（无时间序列），所以只做累计分析。
 * - 总览数字 + 浏览 Top 10 横向条形图 + 收藏 Top 10 横向条形图 +
 *   按一级分类汇总的浏览/收藏条形图；纯 CSS/div 条形，不引图表库。
 * - 数据直接查 effect_stats 全表；未配 Supabase 时用本地计数；
 *   后端读取失败时显示提示、不崩溃。
 */

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-white p-4 ring-1 ring-neutral-200">
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-neutral-900">{value}</p>
    </div>
  );
}

function BarRow({
  label,
  value,
  max,
  barClass,
  to,
}: {
  label: string;
  value: number;
  max: number;
  barClass: string;
  to?: string;
}) {
  const pct = max > 0 ? Math.max(value > 0 ? 2 : 0, Math.round((value / max) * 100)) : 0;
  const labelNode = to ? (
    <Link to={to} className="truncate hover:text-sky-700 hover:underline">
      {label}
    </Link>
  ) : (
    <span className="truncate">{label}</span>
  );
  return (
    <div className="flex items-center gap-2">
      <span className="w-32 shrink-0 truncate text-xs text-neutral-700">{labelNode}</span>
      <div className="h-4 min-w-0 flex-1 overflow-hidden rounded bg-neutral-100">
        <div className={`h-full rounded ${barClass}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="w-10 shrink-0 text-right text-xs font-medium text-neutral-800">
        {value}
      </span>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl bg-white p-4 ring-1 ring-neutral-200">
      <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
      <div className="mt-3 space-y-2">{children}</div>
    </section>
  );
}

export default function AnalyticsPage() {
  const { effects } = useEffects();
  const [stats, setStats] = useState<Map<string, EffectStats> | null>(null);
  const [fromBackend, setFromBackend] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    getAllStats()
      .then((result) => {
        if (cancelled) return;
        setStats(result.stats);
        setFromBackend(result.fromBackend);
      })
      .catch(() => {
        if (cancelled) return;
        setStats(new Map());
        setFromBackend(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // 只统计当前效果列表里的行（丢弃测试残留等孤行），保证总数与榜单一致
  const rows = useMemo(() => {
    if (!stats) return [];
    return effects.map((effect) => ({
      effect,
      stats: stats.get(effect.id) ?? { views: 0, clicks: 0, favorites: 0 },
    }));
  }, [effects, stats]);

  const totals = useMemo(() => {
    let views = 0;
    let clicks = 0;
    let favorites = 0;
    for (const row of rows) {
      views += row.stats.views;
      clicks += row.stats.clicks;
      favorites += row.stats.favorites;
    }
    return { views, clicks, favorites, count: rows.length };
  }, [rows]);

  const topViews = useMemo(
    () =>
      [...rows]
        .filter((r) => r.stats.views > 0)
        .sort((a, b) => b.stats.views - a.stats.views)
        .slice(0, 10),
    [rows],
  );
  const topFavorites = useMemo(
    () =>
      [...rows]
        .filter((r) => r.stats.favorites > 0)
        .sort((a, b) => b.stats.favorites - a.stats.favorites)
        .slice(0, 10),
    [rows],
  );
  const maxViews = topViews.length > 0 ? topViews[0].stats.views : 0;
  const maxFavorites = topFavorites.length > 0 ? topFavorites[0].stats.favorites : 0;

  const byCategory = useMemo(
    () =>
      COMPONENT_CATEGORIES.map((c) => {
        let views = 0;
        let favorites = 0;
        for (const row of rows) {
          if (row.effect.componentCategory === c.value) {
            views += row.stats.views;
            favorites += row.stats.favorites;
          }
        }
        return { category: c.value, views, favorites };
      }),
    [rows],
  );
  const maxCatViews = Math.max(0, ...byCategory.map((c) => c.views));
  const maxCatFavorites = Math.max(0, ...byCategory.map((c) => c.favorites));

  if (stats === null) {
    return (
      <div className="rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
        <p className="text-sm text-neutral-500">正在加载…</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-bold">数据分析</h1>
        <p className="mt-1 text-sm text-neutral-500">
          浏览、点击、收藏的累计统计。{isSupabaseConfigured ? '数据来自全站共享计数。' : '未配置 Supabase，显示本浏览器本地计数。'}
        </p>
      </div>

      {!fromBackend && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-700 ring-1 ring-amber-200">
          <span>后端数据读取失败，当前显示本浏览器本地计数。</span>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-medium ring-1 ring-amber-300 hover:bg-amber-100"
          >
            重试
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="总浏览" value={totals.views} />
        <StatCard label="总收藏" value={totals.favorites} />
        <StatCard label="总点击" value={totals.clicks} />
        <StatCard label="效果总数" value={totals.count} />
      </div>

      <div className="mt-4 space-y-4">
        <Section title="浏览 Top 10">
          {topViews.length === 0 ? (
            <p className="text-sm text-neutral-500">暂无浏览数据。</p>
          ) : (
            topViews.map((row) => (
              <BarRow
                key={row.effect.id}
                label={row.effect.titleZh}
                value={row.stats.views}
                max={maxViews}
                barClass="bg-sky-500"
                to={`/effect/${row.effect.id}`}
              />
            ))
          )}
        </Section>

        <Section title="收藏 Top 10">
          {topFavorites.length === 0 ? (
            <p className="text-sm text-neutral-500">暂无收藏数据。</p>
          ) : (
            topFavorites.map((row) => (
              <BarRow
                key={row.effect.id}
                label={row.effect.titleZh}
                value={row.stats.favorites}
                max={maxFavorites}
                barClass="bg-amber-400"
                to={`/effect/${row.effect.id}`}
              />
            ))
          )}
        </Section>

        <Section title="按一级分类汇总">
          {byCategory.map((c) => (
            <div key={c.category} className="space-y-1.5 border-b border-neutral-100 pb-2 last:border-0 last:pb-0">
              <p className="text-xs font-medium text-neutral-800">{c.category}</p>
              <BarRow label="浏览" value={c.views} max={maxCatViews} barClass="bg-sky-500" />
              <BarRow label="收藏" value={c.favorites} max={maxCatFavorites} barClass="bg-amber-400" />
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}
