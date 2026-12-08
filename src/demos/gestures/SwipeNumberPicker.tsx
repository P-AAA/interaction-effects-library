import { useState } from 'react';
import { motion } from 'framer-motion';

const NUMBERS = Array.from({ length: 21 }, (_, i) => i);

/**
 * 滑动数字选择：上下拖动数字滚轮，松手吸附到最近整数
 */
export default function SwipeNumberPicker() {
  const [value, setValue] = useState(7);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="relative h-40 w-28 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-10 -translate-y-1/2 rounded-lg bg-sky-500/10 ring-1 ring-sky-400" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-white to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-white to-transparent" />
        <motion.div
          drag="y"
          dragConstraints={{ top: -800, bottom: 0 }}
          dragElastic={0.1}
          animate={{ y: -value * 40 + 80 }}
          onDragEnd={(_e, info) => {
            const next = Math.min(20, Math.max(0, Math.round(value - info.offset.y / 40)));
            setValue(next);
          }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="flex cursor-grab flex-col items-center pt-2 active:cursor-grabbing"
        >
          {NUMBERS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setValue(n)}
              className={`grid h-10 w-full place-items-center text-lg ${
                n === value ? 'font-bold text-neutral-900' : 'text-neutral-300'
              }`}
            >
              {n}
            </button>
          ))}
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">已选数字 {value} · 上下滑动，松手吸附到最近整数</p>
    </div>
  );
}
