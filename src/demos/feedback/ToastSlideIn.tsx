import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Toast 滑入
 * 点击按钮，提示从容器右下角滑入，3 秒后自动滑出消失
 */
export default function ToastSlideIn() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const show = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setCount((c) => c + 1);
    setVisible(true);
    timer.current = window.setTimeout(() => setVisible(false), 3000);
  };

  return (
    <div className="relative h-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <p className="text-sm text-neutral-500">点击按钮，右下角滑入一条提示</p>
        <button
          type="button"
          onClick={show}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          弹出提示
        </button>
        <p className="text-xs text-neutral-400">已弹出 {count} 次 · 3 秒后自动消失</p>
      </div>
      <AnimatePresence>
        {visible && (
          <motion.div
            key={count}
            className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm text-white shadow-xl"
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs">
              ✓
            </span>
            保存成功
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
