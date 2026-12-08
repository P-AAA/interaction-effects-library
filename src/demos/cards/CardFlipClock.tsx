import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 卡片翻牌计时
 * 点“+1 分钟”时数字牌上半部分绕 X 轴翻下 0.4s，露出新数字，模拟翻牌时钟
 */
export default function CardFlipClock() {
  const [minutes, setMinutes] = useState(25);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="w-64 rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <p className="text-xs tracking-widest text-neutral-400">专注计时 · 番茄钟</p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-neutral-900 text-white">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={Math.floor(minutes / 10)}
                initial={{ rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: 90, opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                style={{ transformOrigin: 'center bottom' }}
                className="absolute inset-0 grid place-items-center text-3xl font-bold tabular-nums"
              >
                {Math.floor(minutes / 10)}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-neutral-900 text-white">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={minutes % 10}
                initial={{ rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: 90, opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                style={{ transformOrigin: 'center bottom' }}
                className="absolute inset-0 grid place-items-center text-3xl font-bold tabular-nums"
              >
                {minutes % 10}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="text-sm font-medium text-neutral-500">分钟</span>
        </div>
        <div className="mt-4 flex justify-center gap-2">
          <button
            type="button"
            onClick={() => setMinutes((m) => Math.max(0, m - 1))}
            className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium transition-colors duration-200 hover:bg-neutral-50"
          >
            −1 分钟
          </button>
          <button
            type="button"
            onClick={() => setMinutes((m) => Math.min(99, m + 1))}
            className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white transition-transform duration-200 active:scale-95"
          >
            +1 分钟
          </button>
        </div>
      </div>
      <p className="text-xs text-neutral-500">剩余 {minutes} 分钟 · 数字翻牌 0.4s</p>
    </div>
  );
}
