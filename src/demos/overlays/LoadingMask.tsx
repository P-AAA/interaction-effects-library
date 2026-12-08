import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 加载遮罩
 * 点击开始后半透明遮罩 180ms 淡入，环形 spinner 持续旋转，
 * 进度每 120ms 前进 5%，到 100% 时切换为完成态
 */
export default function LoadingMask() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const done = progress >= 100;

  useEffect(() => {
    if (!loading || done) return;
    const t = window.setInterval(() => setProgress((p) => Math.min(100, p + 5)), 120);
    return () => window.clearInterval(t);
  }, [loading, done]);

  const start = () => {
    setProgress(0);
    setLoading(true);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <div className="grid h-20 w-40 place-items-center rounded-xl bg-neutral-100 text-xs text-neutral-500">
          页面内容区域
        </div>
        <button
          type="button"
          onClick={start}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          开始加载
        </button>
      </div>

      <AnimatePresence>
        {loading && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/70 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {done ? (
              <>
                <motion.div
                  className="grid h-11 w-11 place-items-center rounded-full bg-emerald-500 text-lg text-white"
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                >
                  ✓
                </motion.div>
                <p className="text-xs font-medium text-neutral-700">加载完成</p>
                <button
                  type="button"
                  onClick={() => setLoading(false)}
                  className="rounded-full bg-neutral-900 px-3 py-1.5 text-[11px] font-medium text-white"
                >
                  关闭遮罩
                </button>
              </>
            ) : (
              <>
                <motion.div
                  className="h-9 w-9 rounded-full border-[3px] border-neutral-200 border-t-neutral-900"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                />
                <p className="text-xs text-neutral-600">正在加载… {progress}%</p>
                <div className="h-1 w-32 overflow-hidden rounded-full bg-neutral-200">
                  <div className="h-full rounded-full bg-neutral-900 transition-[width] duration-120" style={{ width: progress + '%' }} />
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
