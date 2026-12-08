import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const RADIUS = 44;

/**
 * 摇杆拖拽：虚拟摇杆跟随手指在圆形底座内移动，超出 44px 半径夹紧在边缘
 */
export default function JoystickDrag() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const baseRef = useRef<HTMLDivElement>(null);

  const update = (clientX: number, clientY: number) => {
    const rect = baseRef.current?.getBoundingClientRect();
    if (!rect) return;
    let dx = clientX - (rect.left + rect.width / 2);
    let dy = clientY - (rect.top + rect.height / 2);
    const len = Math.hypot(dx, dy);
    if (len > RADIUS) {
      dx = (dx / len) * RADIUS;
      dy = (dy / len) * RADIUS;
    }
    setPos({ x: Math.round(dx), y: Math.round(dy) });
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        ref={baseRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          update(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) update(e.clientX, e.clientY);
        }}
        onPointerUp={() => setPos({ x: 0, y: 0 })}
        className="relative flex h-36 w-36 cursor-pointer touch-none items-center justify-center rounded-full bg-neutral-200 shadow-inner ring-1 ring-neutral-300"
      >
        <motion.div
          animate={{ x: pos.x, y: pos.y }}
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-900 text-xs font-bold text-white shadow-lg"
        >
          摇杆
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">偏移 ({pos.x}, {pos.y}) · 松手后弹簧回中</p>
    </div>
  );
}
