import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 骨架卡片
 * 加载时显示带流光的骨架卡片，点击切换为真实商品卡片
 */
export default function SkeletonCard() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="w-full max-w-xs overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <AnimatePresence mode="wait">
          {loaded ? (
            <motion.div
              key="real"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex h-36 items-center justify-center bg-gradient-to-br from-sky-400 to-violet-500 text-4xl text-white">
                ◐
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-neutral-900">无线降噪耳机 Pro</p>
                <p className="mt-1 text-xs text-neutral-500">主动降噪 · 续航 30 小时</p>
                <p className="mt-2 text-base font-bold text-neutral-900">¥899</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative h-36 overflow-hidden bg-neutral-200">
                <span className="absolute inset-y-0 w-1/2 animate-[shimmer_1.4s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              </div>
              <div className="space-y-3 p-4">
                <div className="relative h-4 w-3/4 overflow-hidden rounded bg-neutral-200">
                  <span className="absolute inset-y-0 w-1/2 animate-[shimmer_1.4s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                </div>
                <div className="h-3 w-1/2 rounded bg-neutral-200" />
                <div className="h-4 w-1/4 rounded bg-neutral-200" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => setLoaded((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {loaded ? '重新显示骨架' : '加载完成'}
      </button>
      <style>{'@keyframes shimmer { from { left: -50%; } to { left: 120%; } }'}</style>
    </div>
  );
}
