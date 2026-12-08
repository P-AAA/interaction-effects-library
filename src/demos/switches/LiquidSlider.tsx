import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 液态滑块
 * 拖拽时旋钮横向拉伸 1.5 倍、纵向压扁 0.85，松手后弹簧回弹
 */
export default function LiquidSlider() {
  const [value, setValue] = useState(62);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const update = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setValue(Math.max(0, Math.min(100, Math.round(((clientX - r.left) / r.width) * 100))));
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-8">
      <div
        ref={trackRef}
        role="slider"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="液态滑块"
        tabIndex={0}
        className="relative h-3 w-full max-w-xs cursor-pointer touch-none rounded-full bg-neutral-200 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          update(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) update(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') setValue((v) => Math.min(100, v + 5));
          if (e.key === 'ArrowLeft') setValue((v) => Math.max(0, v - 5));
        }}
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-sky-500"
          style={{ width: value + '%' }}
        />
        <motion.div
          className="absolute -ml-3.5 -mt-3.5 left-0 top-1/2 h-7 w-7 rounded-full bg-sky-500 shadow-lg shadow-sky-500/40"
          style={{ left: value + '%' }}
          animate={{ scaleX: dragging ? 1.5 : 1, scaleY: dragging ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        />
      </div>
      <p className="text-xs text-neutral-500">
        拖动滑块 · 拖拽时旋钮拉伸 1.5× · 当前 {value}%
      </p>
    </div>
  );
}
