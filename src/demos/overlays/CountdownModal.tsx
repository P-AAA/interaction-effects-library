import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 倒计时弹窗
 * 打开后顶部环形进度每秒缩减 1/5，5 秒倒计时结束自动关闭；
 * 点「再想想」立即取消倒计时
 */
export default function CountdownModal() {
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(5);
  const total = 5;

  useEffect(() => {
    if (!open) return;
    setLeft(total);
    const t = window.setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          window.clearInterval(t);
          setOpen(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [open]);

  const r = 15;
  const circ = 2 * Math.PI * r;

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          领取限时优惠
        </button>
        <p className="text-xs text-neutral-500">弹窗 5 秒倒计时后自动关闭</p>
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
            />
            <motion.div
              className="absolute left-1/2 top-1/2 w-60 rounded-2xl bg-white p-4 text-center shadow-2xl"
              initial={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative mx-auto h-12 w-12">
                <svg viewBox="0 0 36 36" className="h-12 w-12 -rotate-90">
                  <circle cx="18" cy="18" r={r} fill="none" stroke="#f5f5f5" strokeWidth="3" />
                  <circle
                    cx="18"
                    cy="18"
                    r={r}
                    fill="none"
                    stroke="#171717"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={circ * (1 - left / total)}
                    style={{ transition: 'stroke-dashoffset 1s linear' }}
                  />
                </svg>
                <span className="absolute inset-0 grid place-items-center text-sm font-bold">{left}</span>
              </div>
              <p className="mt-3 text-sm font-semibold">限时优惠即将失效</p>
              <p className="mt-1 text-xs text-neutral-500">8 折券将在 {left} 秒后过期</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
              >
                立即领取
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-2 w-full rounded-lg py-1.5 text-xs text-neutral-400"
              >
                再想想
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
