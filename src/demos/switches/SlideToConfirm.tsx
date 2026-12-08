import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 滑动确认
 * 向右拖动滑块到末端触发确认，成功后变绿并显示 ✓，2 秒后自动复位
 */
export default function SlideToConfirm() {
  const [x, setX] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const maxX = () => (ref.current ? ref.current.clientWidth - 48 : 200);
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setX(Math.max(0, Math.min(maxX(), e.clientX - r.left - 24)));
  };
  const onUp = () => {
    setDragging(false);
    if (x >= maxX() * 0.9) {
      setDone(true);
      setTimeout(() => {
        setDone(false);
        setX(0);
      }, 2000);
    } else {
      setX(0);
    }
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        ref={ref}
        className={`relative h-12 w-full max-w-[260px] touch-none overflow-hidden rounded-full transition-colors duration-300 ${
          done ? 'bg-emerald-500' : 'bg-neutral-200'
        }`}
        onPointerMove={onMove}
        onPointerUp={onUp}
      >
        <div
          className="absolute inset-y-0 left-0 bg-emerald-400/60"
          style={{ width: `${(x / (maxX() || 1)) * 100}%` }}
        />
        <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-neutral-500">
          {done ? '已确认 ✓' : '向右滑动确认支付'}
        </span>
        <motion.span
          className="absolute top-1 flex h-10 w-10 cursor-grab items-center justify-center rounded-full bg-white text-sm font-bold text-neutral-700 shadow"
          style={{ left: 4 }}
          animate={{ x: done ? maxX() : x }}
          transition={dragging ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 28 }}
          onPointerDown={(e) => {
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
        >
          {done ? '✓' : '›'}
        </motion.span>
      </div>
      <p className="text-xs text-neutral-500">拖到最右端确认 · 未到末端松手自动回弹</p>
    </div>
  );
}
