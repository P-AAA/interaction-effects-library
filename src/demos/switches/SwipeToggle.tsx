import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 滑动开关
 * 左右拖动滑块切换开关，拖过中线即切换，未过中线松手弹簧回位
 */
export default function SwipeToggle() {
  const [on, setOn] = useState(false);
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const maxX = () => (ref.current ? ref.current.clientWidth - 44 : 76);
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setX(Math.max(0, Math.min(maxX(), e.clientX - r.left - 22)));
  };
  const onUp = () => {
    setDragging(false);
    const target = x > maxX() / 2;
    setOn(target);
    setX(target ? maxX() : 0);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        ref={ref}
        className={`relative h-11 w-full max-w-[160px] touch-none rounded-full transition-colors duration-200 ${
          on ? 'bg-sky-500' : 'bg-neutral-300'
        }`}
        onPointerMove={onMove}
        onPointerUp={onUp}
      >
        <span className="absolute inset-0 flex items-center justify-between px-4 text-xs font-bold text-white">
          <span style={{ opacity: on ? 1 : 0.4 }}>开</span>
          <span style={{ opacity: on ? 0.4 : 1 }}>关</span>
        </span>
        <motion.span
          className="absolute top-1 left-1 flex h-9 w-9 cursor-grab items-center justify-center rounded-full bg-white text-xs text-neutral-500 shadow"
          animate={{ x: on && !dragging ? maxX() : x }}
          transition={dragging ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 30 }}
          onPointerDown={(e) => {
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
        >
          ⇄
        </motion.span>
      </div>
      <p className="text-xs text-neutral-500">拖动滑块过中线切换 · 未过中线松手回弹</p>
    </div>
  );
}
