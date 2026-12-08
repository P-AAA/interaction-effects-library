import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 滑动评分：横向滑动滑过星星评分，支持 0.5 星，松手弹簧定格
 */
export default function SwipeRate() {
  const [rating, setRating] = useState(3.5);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromEvent = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    setRating(Math.round(ratio * 10) / 2);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        ref={ref}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromEvent(e.clientX);
        }}
        onPointerMove={(e) => { if (dragging.current) fromEvent(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        className="flex cursor-pointer touch-none gap-1 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-neutral-200"
      >
        {[1, 2, 3, 4, 5].map((n) => {
          const fill = Math.min(1, Math.max(0, rating - (n - 1)));
          return (
            <div key={n} className="relative h-9 w-9 text-4xl leading-none">
              <span className="absolute inset-0 text-neutral-200">★</span>
              <motion.span
                animate={{ width: `${fill * 100}%` }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="absolute inset-0 overflow-hidden whitespace-nowrap text-amber-400"
              >
                ★
              </motion.span>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">
        当前评分 {rating.toFixed(1)} / 5 · 横向滑动滑过星星打分
      </p>
    </div>
  );
}
