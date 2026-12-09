import { Link } from 'react-router-dom';
import type { Effect } from '../types';
import { EffectStats, FavoriteButton, ReportButton } from './EffectStats';
import LazyDemo from './LazyDemo';

/**
 * 效果卡片：只展示微型可运行演示区 + 名称 + 一级/二级分类标签
 * 演示区可直接交互（不触发跳转），点标题进详情页
 * 用户投稿的 demoComponent 已由 useEffects 包成 SandboxDemo 沙箱渲染
 */
export default function EffectCard({ effect }: { effect: Effect }) {
  const Demo = effect.demoComponent;
  return (
    <article className="overflow-hidden rounded-2xl bg-white ring-1 ring-neutral-200 transition hover:bg-neutral-50 hover:shadow-xl hover:ring-2 hover:ring-neutral-600">
      <div className="h-48 border-b border-neutral-100 bg-neutral-50 p-3">
        <LazyDemo demo={Demo} />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold">
          <Link
            to={`/effect/${effect.id}`}
            className="hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {effect.titleZh}
          </Link>
        </h3>
        <p className="mt-0.5 truncate text-xs text-neutral-500">{effect.titleEn}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Link
            to={`/category/${encodeURIComponent(effect.componentCategory)}`}
            className="rounded-full bg-neutral-900 px-2 py-0.5 text-[11px] text-white hover:bg-neutral-700"
          >
            {effect.componentCategory}
          </Link>
          <Link
            to={`/category/${encodeURIComponent(effect.componentCategory)}/${encodeURIComponent(effect.interactionType)}`}
            className="rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] text-neutral-600 ring-1 ring-neutral-200 hover:bg-neutral-200"
          >
            {effect.interactionType}
          </Link>
          {effect.source === 'user' && (
            <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] text-sky-600 ring-1 ring-sky-200">
              用户投稿
            </span>
          )}
        </div>
        <Link
          to={`/effect/${effect.id}`}
          className="mt-2 inline-block text-[11px] text-neutral-400 transition hover:text-neutral-700 hover:underline"
        >
          点击查看代码 →
        </Link>
        <p className="mt-2 text-[11px] text-neutral-400">添加于 {effect.addedAt}</p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <EffectStats effectId={effect.id} />
          <div className="flex shrink-0 items-center gap-1.5">
            <FavoriteButton effectId={effect.id} />
            {effect.source === 'user' && <ReportButton effectId={effect.id} />}
          </div>
        </div>
      </div>
    </article>
  );
}
