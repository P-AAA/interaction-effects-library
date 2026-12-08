import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 亮度调节滑块
 * 拖动时上方预览卡片的亮度实时变化，太阳图标随亮度旋转并放大
 */
export default function BrightnessSlider() {
  const [v, setV] = useState(70);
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

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div
        className="flex h-16 w-full max-w-[260px] items-center justify-center rounded-2xl transition-colors duration-150"
        style={{ background: `rgb(${30 + v * 2}, ${30 + v * 2}, ${40 + v * 1.8})` }}
      >
        <motion.span
          className="text-2xl text-amber-300"
          animate={{ rotate: v * 1.8, scale: 0.7 + v / 200 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          ☀
        </motion.span>
      </div>
      <div
        ref={ref}
        className="relative h-2 w-full max-w-[260px] touch-none rounded-full bg-neutral-200"
        onPointerDown={onDown}
        onPointerMove={(e) => dragging && setFromX(e.clientX)}
        onPointerUp={() => setDragging(false)}
      >
        <div className="absolute inset-y-0 left-0 rounded-full bg-amber-400" style={{ width: `${v}%` }} />
        <motion.span
          className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-400 bg-white shadow"
          style={{ left: `${v}%` }}
          animate={{ scale: dragging ? 1.25 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        />
      </div>
      <p className="text-xs text-neutral-500">亮度 {v}% · 拖动滑块预览卡片实时变亮</p>
    </div>
  );
}
