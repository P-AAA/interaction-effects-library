import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 色相滑块
 * 拖动时在彩虹渐变轨道上取色，预览圆实时显示当前色相与色值
 */
export default function HueSlider() {
  const [hue, setHue] = useState(200);
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const setFromX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setHue(Math.round(Math.max(0, Math.min(360, ((clientX - r.left) / r.width) * 360))));
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="flex items-center gap-3">
        <motion.span
          className="h-12 w-12 rounded-full border-2 border-white shadow"
          animate={{ backgroundColor: `hsl(${hue}, 80%, 55%)`, scale: dragging ? 1.15 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        />
        <div>
          <p className="text-sm font-bold text-neutral-800">hsl({hue}, 80%, 55%)</p>
          <p className="text-xs text-neutral-500">色相 {hue}°</p>
        </div>
      </div>
      <div
        ref={ref}
        className="relative h-3 w-full max-w-[260px] touch-none rounded-full"
        style={{
          background:
            'linear-gradient(90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)',
        }}
        onPointerDown={onDown}
        onPointerMove={(e) => dragging && setFromX(e.clientX)}
        onPointerUp={() => setDragging(false)}
      >
        <motion.span
          className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow"
          style={{ left: `${(hue / 360) * 100}%`, backgroundColor: `hsl(${hue}, 80%, 55%)` }}
          animate={{ scale: dragging ? 1.25 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        />
      </div>
      <p className="text-xs text-neutral-500">拖动取色 · 彩虹轨道 0–360°</p>
    </div>
  );
}
