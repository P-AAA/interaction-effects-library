import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 字号滑块
 * 拖动时预览文字从 12px 平滑放大到 32px，左右两端有 A− / A＋ 参照字
 */
export default function FontSizeSlider() {
  const [v, setV] = useState(18);
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const setFromX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setV(Math.round(12 + Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * 20));
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
  };
  const pct = ((v - 12) / 20) * 100;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <motion.p
        className="font-bold text-neutral-900"
        animate={{ fontSize: v }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        预览文字 Aa
      </motion.p>
      <div className="flex w-full max-w-[260px] items-center gap-3">
        <span className="text-xs font-bold text-neutral-400">A</span>
        <div
          ref={ref}
          className="relative h-2 flex-1 touch-none rounded-full bg-neutral-200"
          onPointerDown={onDown}
          onPointerMove={(e) => dragging && setFromX(e.clientX)}
          onPointerUp={() => setDragging(false)}
        >
          <div className="absolute inset-y-0 left-0 rounded-full bg-violet-500" style={{ width: `${pct}%` }} />
          <motion.span
            className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-violet-500 bg-white shadow"
            style={{ left: `${pct}%` }}
            animate={{ scale: dragging ? 1.25 : 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
          />
        </div>
        <span className="text-lg font-bold text-neutral-400">A</span>
      </div>
      <p className="text-xs text-neutral-500">字号 {v}px · 12–32px · 预览文字实时缩放</p>
    </div>
  );
}
