import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 加载幕布
 * 点击开始，两块幕布向左右滑开露出内容，点击复位可重新合上
 */
export default function LoadingCurtain() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
          <span className="text-3xl text-sky-500">✦</span>
          <p className="text-sm font-semibold text-neutral-900">欢迎回来</p>
          <p className="text-xs text-neutral-500">幕布拉开后，这里就是你的工作台首页。</p>
        </div>
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2 bg-neutral-900"
          animate={{ x: open ? '-100%' : '0%' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2 bg-neutral-900"
          animate={{ x: open ? '100%' : '0%' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        {!open && (
          <div className="absolute inset-0 z-10 grid place-items-center">
            <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-white/30 border-t-white" />
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {open ? '合上幕布' : '拉开幕布'}
      </button>
    </div>
  );
}
