import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 底部上滑弹窗
 * 居中弹窗从下方 60px + 透明上滑入场，关闭时下滑淡出；
 * 与底部抽屉的区别是弹窗居中且带圆角卡片
 */
export default function SlideUpModal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开上滑弹窗
        </button>
        <p className="text-xs text-neutral-500">弹窗从下方 60px 上滑入场</p>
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
              className="absolute left-1/2 top-1/2 w-60 rounded-2xl bg-white p-4 shadow-2xl"
              initial={{ opacity: 0, x: '-50%', y: 'calc(-50% + 60px)' }}
              animate={{ opacity: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, x: '-50%', y: 'calc(-50% + 40px)' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm font-semibold">上滑弹窗</p>
              <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                弹窗从下方 60px 处上滑到中心，关闭时再滑回下方并淡出。
              </p>
              <div className="mt-3 space-y-2">
                <div className="h-2 rounded bg-neutral-100" />
                <div className="h-2 w-4/5 rounded bg-neutral-100" />
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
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
