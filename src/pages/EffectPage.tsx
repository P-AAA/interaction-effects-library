import { Link, useParams } from 'react-router-dom';
import { getEffectById } from '../data/effects';
import { useEffects } from '../lib/useEffects';
import EffectDetail from '../components/EffectDetail';

/** 效果详情页 /effect/:id（静态效果与用户投稿都从 useEffects 里找） */
export default function EffectPage() {
  const { id } = useParams();
  const { effects, loading } = useEffects();
  const effect = id
    ? effects.find((e) => e.id === id) ?? getEffectById(id)
    : undefined;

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
  return <EffectDetail effect={effect} />;
}
