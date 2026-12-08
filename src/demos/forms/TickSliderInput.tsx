import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const COUNT = 40;

/**
 * 刻度条滑块输入框
 * 一排刻度随数值逐个点亮，指针向移动方向倾斜，停下后回正
 */
export default function TickSliderInput() {
  const [value, setValue] = useState(18);
  const [lean, setLean] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const leanTimer = useRef<number | null>(null);

  function updateFromClientX(clientX: number) {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const next = Math.round(ratio * COUNT);
    setLean(next > value ? 10 : next < value ? -10 : 0);
    setValue(next);
    if (leanTimer.current) window.clearTimeout(leanTimer.current);
    leanTimer.current = window.setTimeout(() => setLean(0), 250);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex items-end gap-2">
        <motion.span
          key={value}
          initial={{ y: 6, opacity: 0.4 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="text-3xl font-bold tabular-nums text-neutral-900"
        >
          {value}
        </motion.span>
        <span className="pb-1 text-xs text-neutral-400">/ {COUNT}</span>
      </div>
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) updateFromClientX(e.clientX);
        }}
        className="relative flex w-full max-w-xs cursor-pointer touch-none items-end justify-between rounded-xl border border-neutral-200 bg-white px-3 py-4"
      >
        {Array.from({ length: COUNT }, (_, i) => {
          const filled = i < value;
          const near = Math.abs(i - value) < 3;
          return (
            <div
              key={i}
              className="w-1 rounded-full transition-all duration-150"
              style={{
                height: filled ? 22 : 12,
                backgroundColor: filled ? '#0ea5e9' : '#d4d4d4',
                transform: near ? 'scaleY(1.25)' : 'scaleY(1)',
              }}
            />
          );
        })}
        <motion.div
          animate={{ left: (value / COUNT) * 100 + '%', rotate: lean }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute -top-1.5 h-4 w-0.5 -translate-x-1/2 rounded-full bg-neutral-900"
          style={{ transformOrigin: 'bottom center' }}
        />
      </div>
      <p className="text-xs text-neutral-500">按住拖动 · 刻度逐个点亮，指针随方向倾斜 ±10°，停下 250ms 回正</p>
    </div>
  );
}
