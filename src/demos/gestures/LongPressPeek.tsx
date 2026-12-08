import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 长按预览：按住 400ms 弹出大图预览，松手关闭
 */
export default function LongPressPeek() {
  const [peeking, setPeeking] = useState(false);
  const [progress, setProgress] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raf = useRef(0);
  const start = useRef(0);

  const begin = () => {
    start.current = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start.current) / 400);
      setProgress(p);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    timer.current = setTimeout(() => setPeeking(true), 400);
  };
  const end = () => {
    if (timer.current) clearTimeout(timer.current);
    cancelAnimationFrame(raf.current);
    setPeeking(false);
    setProgress(0);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="relative">
        <div
          onPointerDown={begin}
          onPointerUp={end}
          onPointerLeave={end}
          onContextMenu={(e) => e.preventDefault()}
          className="grid h-28 w-44 cursor-pointer touch-none select-none place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white shadow-md"
        >
          按住预览
          <div className="absolute inset-x-4 bottom-3 h-1 overflow-hidden rounded-full bg-white/40">
            <div className="h-full bg-white transition-none" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
        <AnimatePresence>
          {peeking && (
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 26 }}
              className="absolute -top-40 left-1/2 z-20 grid h-36 w-56 -translate-x-1/2 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-base font-bold text-white shadow-2xl"
            >
              大图预览
              <span className="absolute bottom-2 text-[10px] font-normal text-white/80">松手关闭预览</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">按住 400ms 弹出预览 · 提前松手取消</p>
    </div>
  );
}
