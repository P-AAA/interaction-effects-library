import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 加载渐变遮罩
 * 点击加载，半透明渐变遮罩从顶部淡入盖住内容并显示转圈，完成后遮罩淡出
 */
export default function LoadingFadeMask() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="space-y-2 p-4">
          <div className="h-4 w-2/3 rounded bg-neutral-200" />
          <div className="h-3 w-full rounded bg-neutral-100" />
          <div className="h-3 w-5/6 rounded bg-neutral-100" />
          <div className="h-3 w-4/6 rounded bg-neutral-100" />
          <p className="pt-1 text-sm text-neutral-700">这是一段正在加载的正文内容，加载时会盖上一层渐变遮罩。</p>
        </div>
        <AnimatePresence>
          {loading && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-white/70 via-white/85 to-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
            >
              <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-neutral-300 border-t-sky-500" />
              <span className="text-sm text-neutral-600">内容加载中…</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => setLoading((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {loading ? '完成加载' : '开始加载'}
      </button>
    </div>
  );
}
