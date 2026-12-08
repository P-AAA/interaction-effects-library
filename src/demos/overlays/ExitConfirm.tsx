import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 退出确认
 * 点击退出弹出确认框；按住确认按钮 1 秒，进度环填满后才真正退出，
 * 中途松手进度回落，避免误触
 */
export default function ExitConfirm() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exited, setExited] = useState(false);
  const timer = useRef<number | null>(null);

  const stop = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    setProgress(0);
  };

  const hold = () => {
    timer.current = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (timer.current) window.clearInterval(timer.current);
          setExited(true);
          setOpen(false);
          return 100;
        }
        return p + 5;
      });
    }, 50);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setExited(false);
            setOpen(true);
          }}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          退出登录
        </button>
        <p className="text-xs text-neutral-500">
          {exited ? '已退出登录（按住确认 1 秒才生效）' : '确认框需按住按钮 1 秒才退出'}
        </p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 w-60 rounded-2xl bg-white p-4 text-center shadow-2xl"
              initial={{ opacity: 0, scale: 0.94, x: '-50%', y: 'calc(-50% + 8px)' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm font-semibold">确定要退出吗？</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                退出后需要重新登录才能查看收藏。
              </p>
              <button
                type="button"
                onPointerDown={hold}
                onPointerUp={stop}
                onPointerLeave={stop}
                className="relative mt-4 w-full overflow-hidden rounded-lg bg-red-600 py-2.5 text-xs font-medium text-white select-none"
              >
                <span
                  className="absolute inset-y-0 left-0 bg-red-800/60"
                  style={{ width: progress + '%' }}
                />
                <span className="relative">按住 1 秒确认退出</span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-2 w-full rounded-lg border border-neutral-200 py-2 text-xs font-medium text-neutral-600"
              >
                取消
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
