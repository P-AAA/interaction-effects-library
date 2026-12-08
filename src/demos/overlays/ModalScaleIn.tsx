import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 弹窗缩放进入
 * 点击后遮罩 200ms 淡入到 45% 黑，弹窗从 scale(0.9) + opacity(0)
 * 用 spring(stiffness:380, damping:26) 放大到 1.0 并轻微过冲
 */
export default function ModalScaleIn() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开弹窗
        </button>
        <p className="text-xs text-neutral-500">点击打开 · 弹窗从 0.9 缩放淡入</p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 w-56 rounded-2xl bg-white p-4 shadow-2xl"
              initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.92, x: '-50%', y: '-50%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-semibold">缩放弹窗</p>
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-1.5 text-neutral-400 outline-none hover:bg-neutral-100 hover:text-neutral-700 focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  ✕
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                弹窗从中心缩放淡入，关闭时缩回 0.92 并淡出；点击遮罩也可以关闭。
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-3 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
              >
                知道了
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
