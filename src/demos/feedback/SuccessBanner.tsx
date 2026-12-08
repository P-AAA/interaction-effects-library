import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 成功提示条
 * 点击触发，绿色提示条从容器顶部滑下，3 秒后自动收起，也可手动关闭
 */
export default function SuccessBanner() {
  const [visible, setVisible] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const trigger = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setVisible(true);
    timer.current = window.setTimeout(() => setVisible(false), 3000);
  };

  return (
    <div className="relative h-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <p className="text-sm text-neutral-500">点击按钮，顶部滑下一条成功提示</p>
        <button
          type="button"
          onClick={trigger}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          触发成功提示
        </button>
      </div>
      <AnimatePresence>
        {visible && (
          <motion.div
            className="absolute left-4 right-4 top-4 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 shadow-lg"
            initial={{ y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -64, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs text-white">
              ✓
            </span>
            <span className="flex-1">操作成功，内容已同步到云端。</span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="text-emerald-500 outline-none hover:text-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="关闭提示"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
