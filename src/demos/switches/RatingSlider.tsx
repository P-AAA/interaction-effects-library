import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 评分滑块
 * 拖动滑块 0–10 分，数值实时变化，刻度与表情文字随分数同步切换
 */
const LABELS = ['很差', '一般', '不错', '很好', '极佳'];

export default function RatingSlider() {
  const [v, setV] = useState(7);
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const setFromX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setV(Math.round(Math.max(0, Math.min(10, ((clientX - r.left) / r.width) * 10))));
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <motion.p
        key={v}
        className="text-3xl font-bold text-amber-500"
        initial={{ scale: 0.8, opacity: 0.5 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
      >
        {v.toFixed(1)}
        <span className="ml-2 text-sm font-medium text-neutral-500">{LABELS[Math.min(4, Math.floor(v / 2))]}</span>
      </motion.p>
      <div
        ref={ref}
        className="relative h-2 w-full max-w-[260px] touch-none rounded-full bg-neutral-200"
        onPointerDown={onDown}
        onPointerMove={(e) => dragging && setFromX(e.clientX)}
        onPointerUp={() => setDragging(false)}
      >
        <div className="absolute inset-y-0 left-0 rounded-full bg-amber-400" style={{ width: `${v * 10}%` }} />
        {Array.from({ length: 11 }).map((_, i) => (
          <span
            key={i}
            className={`absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              i <= v ? 'bg-amber-500' : 'bg-neutral-300'
            }`}
            style={{ left: `${i * 10}%` }}
          />
        ))}
        <motion.span
          className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 shadow"
          style={{ left: `${v * 10}%` }}
          animate={{ scale: dragging ? 1.3 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        />
      </div>
      <p className="text-xs text-neutral-500">拖动滑块打分 · 0–10 分 · 刻度随分数点亮</p>
    </div>
  );
}
