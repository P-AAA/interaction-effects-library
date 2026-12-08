import { useState } from 'react';
import { motion } from 'framer-motion';

const MIN = 40;
const MAX = 120;

/**
 * 拖拽标尺选值：横向拖动标尺，中央指针指示数值，松手吸附整数
 */
export default function DragRuler() {
  const [value, setValue] = useState(72);
  const PX_PER_UNIT = 8;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="text-center">
        <span className="text-3xl font-bold text-neutral-800">{value}</span>
        <span className="ml-1 text-sm text-neutral-400">kg</span>
      </div>
      <div className="relative h-20 w-full max-w-xs overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200">
        <div className="absolute left-1/2 top-0 z-10 h-full w-0.5 bg-rose-500" />
        <div className="absolute left-1/2 top-0 z-10 h-3 w-3 -translate-x-1/2 rounded-b-full bg-rose-500" />
        <motion.div
          drag="x"
          dragConstraints={{ left: -(MAX - MIN) * PX_PER_UNIT, right: 0 }}
          dragElastic={0.08}
          animate={{ x: -(value - MIN) * PX_PER_UNIT }}
          onDragEnd={(_e, info) => {
            const next = Math.min(MAX, Math.max(MIN, Math.round(value - info.offset.x / PX_PER_UNIT)));
            setValue(next);
          }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="absolute inset-y-0 left-1/2 flex cursor-grab items-stretch active:cursor-grabbing"
        >
          {Array.from({ length: MAX - MIN + 1 }, (_, i) => {
            const v = MIN + i;
            const major = v % 10 === 0;
            return (
              <div key={v} className="relative w-2 shrink-0" style={{ marginLeft: i === 0 ? -4 : 0 }}>
                <div className={`absolute bottom-0 left-1/2 w-px -translate-x-1/2 bg-neutral-300 ${major ? 'h-8' : 'h-4'}`} />
                {major && (
                  <span className="absolute bottom-9 left-1/2 -translate-x-1/2 text-[10px] text-neutral-400">{v}</span>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">拖动标尺选体重 · 40–120kg · 松手吸附到整数</p>
    </div>
  );
}
