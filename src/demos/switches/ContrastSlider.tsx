import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 对比度滑块
 * 拖动时预览图的对比度从 0.2 实时变化到 2.0，灰色渐变条同步加深
 */
export default function ContrastSlider() {
  const [v, setV] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const setFromX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setV(Math.round(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100))));
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
  };
  const contrast = 0.2 + (v / 100) * 1.8;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div
        className="flex h-14 w-full max-w-[260px] items-center justify-center gap-2 rounded-2xl bg-neutral-100"
        style={{ filter: `contrast(${contrast})` }}
      >
        <span className="h-8 w-8 rounded-full bg-sky-400" />
        <span className="h-8 w-8 rounded-full bg-amber-400" />
        <span className="h-8 w-8 rounded-full bg-rose-400" />
        <span className="h-8 w-8 rounded-full bg-emerald-400" />
      </div>
      <div
        ref={ref}
        className="relative h-2 w-full max-w-[260px] touch-none rounded-full bg-neutral-200"
        onPointerDown={onDown}
        onPointerMove={(e) => dragging && setFromX(e.clientX)}
        onPointerUp={() => setDragging(false)}
      >
        <div className="absolute inset-y-0 left-0 rounded-full bg-neutral-700" style={{ width: `${v}%` }} />
        <motion.span
          className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-neutral-700 bg-white shadow"
          style={{ left: `${v}%` }}
          animate={{ scale: dragging ? 1.25 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        />
      </div>
      <p className="text-xs text-neutral-500">对比度 {contrast.toFixed(1)} · 0.2–2.0 · 彩色圆点实时变化</p>
    </div>
  );
}
