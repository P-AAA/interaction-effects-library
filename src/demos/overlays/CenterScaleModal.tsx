import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 居中缩放弹窗
 * 点击后遮罩带毛玻璃 200ms 淡入，弹窗从 scale(0.8) 用 spring 放大居中，
 * 内容行依次错开 40ms 上浮入场
 */
export default function CenterScaleModal() {
  const [open, setOpen] = useState(false);
  const rows = ['设计稿-v3.fig', '原型评审记录', '动效案例库'];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开居中弹窗
        </button>
        <p className="text-xs text-neutral-500">毛玻璃遮罩 · 弹窗从 0.8 缩放居中</p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 w-60 rounded-2xl bg-white p-4 shadow-2xl"
              initial={{ opacity: 0, scale: 0.8, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.85, x: '-50%', y: '-50%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-semibold">最近文件</p>
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {rows.map((r, i) => (
                  <motion.div
                    key={r}
                    className="rounded-lg bg-neutral-100 px-3 py-2 text-xs text-neutral-600"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.04 }}
                  >
                    {r}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
