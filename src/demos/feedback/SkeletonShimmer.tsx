import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 骨架闪烁
 * 内容加载时显示灰色骨架块，一道流光从左向右循环扫过；点击按钮模拟加载完成
 */
export default function SkeletonShimmer() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        {loaded ? (
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-500 text-sm font-bold text-white">
              木
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-neutral-900">木子李的文章</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                骨架屏消失，真实内容已经加载完成，可以正常阅读了。
              </p>
            </div>
          </div>
        ) : (
          <div className="flex gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-neutral-200">
              <Shimmer />
            </div>
            <div className="flex-1 space-y-2 pt-1">
              <div className="relative h-3 w-2/3 overflow-hidden rounded bg-neutral-200">
                <Shimmer />
              </div>
              <div className="relative h-3 w-full overflow-hidden rounded bg-neutral-200">
                <Shimmer />
              </div>
              <div className="relative h-3 w-4/5 overflow-hidden rounded bg-neutral-200">
                <Shimmer />
              </div>
            </div>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={() => setLoaded((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {loaded ? '重新播放骨架屏' : '模拟加载完成'}
      </button>
    </div>
  );
}

function Shimmer() {
  return (
    <motion.div
      className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent"
      animate={{ x: ['-120%', '240%'] }}
      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}
