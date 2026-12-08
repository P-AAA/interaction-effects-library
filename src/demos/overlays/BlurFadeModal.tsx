import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 模糊渐显弹窗
 * 打开时背景内容整体模糊 6px 并变暗，弹窗只做淡入 + 轻微缩放；
 * 关闭后模糊在 240ms 内解除
 */
export default function BlurFadeModal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <motion.div
        className="flex h-full flex-col items-center justify-center gap-3"
        animate={{ filter: open ? 'blur(6px) brightness(0.85)' : 'blur(0px) brightness(1)' }}
        transition={{ duration: 0.24 }}
      >
        <div className="grid h-16 w-44 place-items-center rounded-xl bg-gradient-to-br from-amber-200 to-rose-200 text-xs font-medium text-neutral-600">
          背景内容会被模糊
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开模糊弹窗
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute left-1/2 top-1/2 w-60 rounded-2xl bg-white/90 p-4 shadow-2xl backdrop-blur-md"
            initial={{ opacity: 0, scale: 0.96, x: '-50%', y: '-50%' }}
            animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
            exit={{ opacity: 0, scale: 0.96, x: '-50%', y: '-50%' }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between">
              <p className="text-sm font-semibold">模糊渐显</p>
              <button
                type="button"
                aria-label="关闭"
                onClick={() => setOpen(false)}
                className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-100"
              >
                ✕
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-neutral-500">
              弹窗本身只做淡入，视觉焦点靠背景整体模糊 6px + 变暗来衬托。
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-3 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
            >
              关闭
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
