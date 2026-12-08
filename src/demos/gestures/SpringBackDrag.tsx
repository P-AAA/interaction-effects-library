import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拖拽回弹：任意方向拖出方块，松手后弹簧弹回中心，偏移数值实时显示
 */
export default function SpringBackDrag() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-44 w-full max-w-xs items-center justify-center rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <motion.div
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.55}
          dragTransition={{ bounceStiffness: 320, bounceDamping: 14 }}
          onDrag={(_e, info) => setOffset({ x: Math.round(info.offset.x), y: Math.round(info.offset.y) })}
          onDragEnd={() => setOffset({ x: 0, y: 0 })}
          whileDrag={{ scale: 1.08 }}
          className="flex h-20 w-20 cursor-grab items-center justify-center rounded-2xl bg-sky-500 text-sm font-bold text-white shadow-lg active:cursor-grabbing"
        >
          拖我
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">
        偏移 ({offset.x}, {offset.y}) · 松手后弹簧弹回中心
      </p>
    </div>
  );
}
