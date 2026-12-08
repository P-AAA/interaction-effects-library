import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 图片加载
 * 点击加载，灰色占位先模糊闪烁，1 秒后图片从模糊到清晰淡入
 */
export default function ImageLoading() {
  const [phase, setPhase] = useState<'idle' | 'loading' | 'done'>('idle');

  const load = () => {
    setPhase('loading');
    window.setTimeout(() => setPhase('done'), 1000);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl bg-neutral-200">
        <AnimatePresence mode="wait">
          {phase === 'done' ? (
            <motion.div
              key="img"
              className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-amber-300 via-rose-400 to-violet-500 text-white"
              initial={{ opacity: 0, filter: 'blur(12px)', scale: 1.06 }}
              animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <span className="text-4xl">◐</span>
              <span className="mt-2 text-sm font-semibold">黄昏海滩.jpg</span>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              className="flex h-full w-full flex-col items-center justify-center gap-2 bg-neutral-200 text-neutral-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'loading' ? [0.6, 1, 0.6] : 1 }}
              exit={{ opacity: 0 }}
              transition={phase === 'loading' ? { duration: 1.2, repeat: Infinity } : { duration: 0.3 }}
            >
              <span className="text-3xl">▣</span>
              <span className="text-xs">{phase === 'loading' ? '图片加载中…' : '图片尚未加载'}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={load}
        disabled={phase === 'loading'}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {phase === 'done' ? '重新加载' : phase === 'loading' ? '加载中…' : '加载图片'}
      </button>
    </div>
  );
}
