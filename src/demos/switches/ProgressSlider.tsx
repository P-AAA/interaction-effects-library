import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 进度滑块
 * 拖动改变播放进度，旋钮悬停时放大，已播部分带缓冲条，时间码实时更新
 */
const TOTAL = 214; // 3:34

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function ProgressSlider() {
  const [v, setV] = useState(38);
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [hover, setHover] = useState(false);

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
  const played = Math.round((v / 100) * TOTAL);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <p className="text-sm font-semibold text-neutral-800">
        {fmt(played)} <span className="font-normal text-neutral-400">/ {fmt(TOTAL)}</span>
      </p>
      <div
        ref={ref}
        className="relative h-1.5 w-full max-w-[260px] touch-none rounded-full bg-neutral-200"
        onPointerDown={onDown}
        onPointerMove={(e) => dragging && setFromX(e.clientX)}
        onPointerUp={() => setDragging(false)}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <div className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-neutral-300" />
        <div className="absolute inset-y-0 left-0 rounded-full bg-rose-500" style={{ width: `${v}%` }} />
        <motion.span
          className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500 shadow"
          style={{ left: `${v}%` }}
          animate={{ scale: dragging || hover ? 1.6 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        />
      </div>
      <p className="text-xs text-neutral-500">拖动调进度 · 灰条为已缓冲 · 悬停旋钮放大</p>
    </div>
  );
}
