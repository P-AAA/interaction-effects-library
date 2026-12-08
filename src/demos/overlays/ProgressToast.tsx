import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 进度提示条
 * 点击后提示条从底部上浮，底部有一条 3.5 秒走完的进度线；
 * 进度走完自动关闭，点 ✕ 可提前关闭
 */
export default function ProgressToast() {
  const [show, setShow] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(() => setShow(false), 3500);
    return () => window.clearTimeout(t);
  }, [show, key]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setKey((k) => k + 1);
            setShow(true);
          }}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          同步数据
        </button>
        <p className="text-xs text-neutral-500">提示条带 3.5 秒倒计时进度线</p>
      </div>

      <AnimatePresence>
        {show && (
          <motion.div
            className="absolute bottom-4 left-1/2 w-64 overflow-hidden rounded-xl bg-neutral-900 text-white shadow-xl"
            initial={{ opacity: 0, y: 24, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 16, x: '-50%' }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between px-3 py-2.5">
              <span className="flex items-center gap-2 text-xs">
                <span className="text-emerald-400">✓</span> 数据已同步到云端
              </span>
              <button
                type="button"
                aria-label="关闭"
                onClick={() => setShow(false)}
                className="text-white/50 hover:text-white"
              >
                ✕
              </button>
            </div>
            <motion.div
              key={key}
              className="h-0.5 bg-emerald-400"
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 3.5, ease: 'linear' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
