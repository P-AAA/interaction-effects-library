import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拖拽对比滑杆：左右拖动分隔线，对比修图前后
 */
export default function DragCompareSlider() {
  const [pos, setPos] = useState(50);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl ring-1 ring-neutral-200">
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-slate-300 to-slate-500 text-sm font-semibold text-white">
          修图前 · 原片
        </div>
        <div
          className="absolute inset-0 grid place-items-center overflow-hidden bg-gradient-to-br from-amber-400 via-rose-400 to-violet-500 text-sm font-semibold text-white"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <span className="w-80 text-center">修图后 · 鲜艳</span>
        </div>
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0}
          dragMomentum={false}
          onDrag={(_e, info) => setPos((p) => Math.min(96, Math.max(4, p + (info.delta.x / 320) * 100)))}
          className="absolute inset-y-0 z-10 w-6 cursor-ew-resize touch-none"
          style={{ left: `calc(${pos}% - 12px)` }}
        >
          <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white shadow" />
          <div className="absolute top-1/2 left-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-xs font-bold text-neutral-700 shadow-lg">
            ⇄
          </div>
        </motion.div>
        <span className="absolute left-2 top-2 rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white">修图后</span>
        <span className="absolute right-2 top-2 rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white">修图前</span>
      </div>
      <p className="text-xs text-neutral-500">拖动分隔线对比 · 当前 {Math.round(pos)}% / {Math.round(100 - pos)}%</p>
    </div>
  );
}
