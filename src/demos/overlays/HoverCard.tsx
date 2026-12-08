import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 悬停卡片
 * 悬停头像/用户名 300ms 后，详情卡从下方 8px + 透明度 0 上浮出现，
 * 带阴影与小箭头；离开后 150ms 淡出
 */
export default function HoverCard() {
  const [show, setShow] = useState(false);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div
        className="relative"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      >
        <button
          type="button"
          className="flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white py-1.5 pl-1.5 pr-4 shadow-sm outline-none hover:border-neutral-300 focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-xs font-bold text-white">
            林
          </span>
          <span className="text-sm font-medium text-neutral-800">林小北</span>
        </button>

        <AnimatePresence>
          {show && (
            <motion.div
              className="absolute bottom-full left-1/2 z-10 mb-3 w-56 -translate-x-1/2 rounded-2xl border border-neutral-100 bg-white p-4 shadow-xl"
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-sm font-bold text-white">
                  林
                </span>
                <div>
                  <p className="text-sm font-semibold">林小北</p>
                  <p className="text-[11px] text-neutral-400">产品设计师 · 北京</p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-neutral-500">
                专注交互动效与设计系统，正在做一套覆盖层动效案例库。
              </p>
              <div className="mt-3 flex gap-4 text-[11px] text-neutral-500">
                <span>
                  <b className="text-neutral-800">128</b> 关注
                </span>
                <span>
                  <b className="text-neutral-800">3.2k</b> 粉丝
                </span>
              </div>
              <span className="absolute left-1/2 top-full -translate-x-1/2 border-[7px] border-transparent border-t-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="absolute bottom-3 text-xs text-neutral-400">悬停用户名，详情卡上浮出现</p>
    </div>
  );
}
