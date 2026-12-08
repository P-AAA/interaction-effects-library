import { useState } from 'react';

/**
 * 卡片骨架加载
 * 点“重新加载”后卡片进入骨架态：灰色色块以 1.2s 周期脉冲闪烁，
 * 1.2s 后真实内容淡入出现
 */
export default function CardSkeleton() {
  const [loading, setLoading] = useState(true);

  const reload = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1200);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="w-64 rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        {loading ? (
          <div aria-hidden>
            <div className="h-12 w-12 animate-pulse rounded-xl bg-neutral-200" />
            <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-neutral-200" />
            <div className="mt-2 h-3 w-full animate-pulse rounded bg-neutral-200" />
            <div className="mt-2 h-3 w-2/3 animate-pulse rounded bg-neutral-200" />
          </div>
        ) : (
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-2xl text-rose-500">♥</span>
            <p className="mt-3 font-semibold">今日精选歌单</p>
            <p className="mt-1 text-xs leading-5 text-neutral-500">32 首 · 已为你按心情排序，点击即可开始播放。</p>
            <p className="mt-3 text-xs font-medium text-sky-600">▶ 开始播放</p>
          </div>
        )}
      </div>
      <button type="button" onClick={reload} className="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs hover:bg-neutral-50">
        {loading ? '加载中…' : '↻ 重新加载'}
      </button>
    </div>
  );
}
