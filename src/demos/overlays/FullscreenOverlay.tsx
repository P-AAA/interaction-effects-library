import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 全屏覆盖层
 * 点击后覆盖层在容器内 300ms 淡入铺满，内容从 scale(0.96) 放大、
 * 从下方 12px 上移入场；关闭时整体淡出并下移
 */
export default function FullscreenOverlay() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开全屏
        </button>
        <p className="text-xs text-neutral-500">覆盖层在演示容器内淡入铺满</p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-neutral-900"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-xl text-white">
                ✦
              </span>
              <p className="text-base font-semibold text-white">全屏覆盖层</p>
              <p className="max-w-56 text-center text-xs leading-relaxed text-white/60">
                覆盖层铺满整个演示容器，内容淡入上浮；关闭按钮在右上角。
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-full bg-white px-4 py-2 text-xs font-medium text-neutral-900"
              >
                关闭全屏
              </button>
            </motion.div>
            <button
              type="button"
              aria-label="关闭"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
