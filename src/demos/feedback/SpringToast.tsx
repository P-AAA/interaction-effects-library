import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 弹簧滑入提示
 * Toast 以弹簧曲线从右下角滑入，3 秒后自动滑出
 * 灵感：Ding 弹簧 Toast（cssscript.com）
 */
export default function SpringToast() {
  const [visible, setVisible] = useState(false);
  const timer = useRef<number | null>(null);

  const show = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setVisible(true);
    timer.current = window.setTimeout(() => setVisible(false), 3000);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="relative h-44 w-80 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-neutral-200">
        <div className="flex h-full items-center justify-center">
          <p className="text-xs text-neutral-400">点击按钮，提示从右下角弹出</p>
        </div>
        <AnimatePresence>
          {visible && (
            <motion.div
              className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm text-white shadow-xl"
              initial={{ x: 140, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 140, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs">✓</span>
              设置已保存
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={show}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        弹出提示
      </button>
    </div>
  );
}
