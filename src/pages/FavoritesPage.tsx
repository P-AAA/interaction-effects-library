import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import EffectCard from '../components/EffectCard';
import { useEffects } from '../lib/useEffects';
import { getFavoriteIds } from '../lib/stats';

/**
 * 我的收藏页 /favorites：用 useEffects() 拿全部效果，
 * 用 getFavoriteIds() 过滤出本浏览器已收藏的，用 EffectCard 展示。
 * 收藏只存在本地（ixlib-favorites），未登录 / 未配 Supabase 也能用。
 */
export default function FavoritesPage() {
  const { effects, loading } = useEffects();

  const favorites = useMemo(() => {
    const ids = new Set(getFavoriteIds());
    return effects.filter((e) => ids.has(e.id));
  }, [effects]);

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-bold">我的收藏</h1>
        <p className="mt-1 text-sm text-neutral-500">
          {loading ? '正在加载…' : `共 ${favorites.length} 个收藏`}
        </p>
      </div>

      {loading ? (
        <p className="rounded-xl bg-white p-6 text-center text-sm text-neutral-500 ring-1 ring-neutral-200">
          正在加载收藏…
        </p>
      ) : favorites.length === 0 ? (
        <div className="rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
          <p className="text-sm text-neutral-500">你还没有收藏任何效果，去首页逛逛吧</p>
          <Link to="/" className="mt-3 inline-block text-sm text-sky-600 hover:underline">
            去首页逛逛
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((e) => (
            <EffectCard key={e.id} effect={e} />
          ))}
        </div>
      )}
    </div>
  );
}
