import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 透明度滑块
 * 拖动时棋盘格背景上的色块透明度实时变化，百分比数字同步更新
 */
export default function OpacitySlider() {
  const [v, setV] = useState(60);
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
        className="h-14 w-full max-w-[260px] overflow-hidden rounded-2xl border border-neutral-200"
        style={{
          backgroundImage:
            'linear-gradient(45deg, #d4d4d4 25%, transparent 25%), linear-gradient(-45deg, #d4d4d4 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d4d4d4 75%), linear-gradient(-45deg, transparent 75%, #d4d4d4 75%)',
          backgroundSize: '16px 16px',
          backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0',
        }}
      >
        <div className="flex h-full items-center justify-center bg-sky-500 text-sm font-semibold text-white" style={{ opacity: v / 100 }}>
          透明度 {v}%
        </div>
      </div>
      <div
        ref={ref}
        className="relative h-2 w-full max-w-[260px] touch-none rounded-full bg-neutral-200"
        onPointerDown={onDown}
        onPointerMove={(e) => dragging && setFromX(e.clientX)}
        onPointerUp={() => setDragging(false)}
      >
        <div className="absolute inset-y-0 left-0 rounded-full bg-sky-500" style={{ width: `${v}%`, opacity: 0.4 + (v / 100) * 0.6 }} />
        <motion.span
          className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-sky-500 bg-white shadow"
          style={{ left: `${v}%` }}
          animate={{ scale: dragging ? 1.25 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        />
      </div>
      <p className="text-xs text-neutral-500">拖动滑块 · 色块在棋盘格上实时变透明</p>
    </div>
  );
}
