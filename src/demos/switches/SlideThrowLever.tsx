import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 滑动拉杆开关：橙色拉杆可沿轨道左右拖动 72px，
 * 松手后 spring(stiffness:400, damping:16) 弹回原位。
 */
export default function SlideThrowLever() {
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const startVal = useRef(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        className="relative h-12 w-56 touch-none select-none rounded-full bg-neutral-200 shadow-inner"
        onPointerDown={(e) => {
          setDragging(true);
          startX.current = e.clientX;
          startVal.current = x;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          setX(Math.max(-72, Math.min(72, startVal.current + e.clientX - startX.current)));
        }}
        onPointerUp={() => {
          setDragging(false);
          setX(0);
        }}
        onPointerCancel={() => {
          setDragging(false);
          setX(0);
        }}
      >
        <div className="absolute inset-x-4 top-1/2 h-1 -translate-y-1/2 rounded bg-neutral-300" />
        <motion.div
          className="absolute left-1/2 top-1/2 -ml-5 -mt-5 h-10 w-10 cursor-grab rounded-full bg-orange-500 shadow-lg active:cursor-grabbing"
          animate={{ x }}
          transition={dragging ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 16 }}
        />
      </div>
      <p className="text-xs text-neutral-500">拖动拉杆 ±72px · 松手 spring(400, 16) 弹回原位</p>
    </div>
  );
}
