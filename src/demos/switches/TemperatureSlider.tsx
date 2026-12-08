import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 温度滑块
 * 拖动调温 16–30°C，轨道由蓝渐变为红，温度计图标随温度升降
 */
export default function TemperatureSlider() {
  const [t, setT] = useState(24);
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const setFromX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setT(Math.round(16 + Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * 14));
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
  };
  const pct = ((t - 16) / 14) * 100;
  const color = t < 21 ? '#38bdf8' : t < 26 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <motion.p
        className="text-3xl font-bold"
        animate={{ color }}
        transition={{ duration: 0.2 }}
      >
        {t}°C
      </motion.p>
      <div
        ref={ref}
        className="relative h-2 w-full max-w-[260px] touch-none rounded-full"
        style={{ background: 'linear-gradient(90deg, #38bdf8, #f59e0b, #ef4444)' }}
        onPointerDown={onDown}
        onPointerMove={(e) => dragging && setFromX(e.clientX)}
        onPointerUp={() => setDragging(false)}
      >
        <motion.span
          className="absolute top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[10px] font-bold shadow"
          style={{ left: `${pct}%`, color }}
          animate={{ scale: dragging ? 1.2 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        >
          °C
        </motion.span>
      </div>
      <p className="text-xs text-neutral-500">16–30°C · 蓝→橙→红渐变 · 拖动调温</p>
    </div>
  );
}
