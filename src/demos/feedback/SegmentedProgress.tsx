import { useState } from 'react';
import { motion } from 'framer-motion';

const SEGMENTS = [0, 1, 2, 3, 4];

/**
 * 分段进度
 * 点击下一步，下一段以弹簧曲线弹出填充，五段填满后显示完成
 */
export default function SegmentedProgress() {
  const [filled, setFilled] = useState(0);
  const done = filled === SEGMENTS.length;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6">
      <div className="flex w-full max-w-xs gap-1.5">
        {SEGMENTS.map((i) => (
          <motion.div
            key={i}
            className={'h-3 flex-1 rounded-full ' + (i < filled ? 'bg-sky-500' : 'bg-neutral-200')}
            animate={i === filled - 1 ? { scaleY: [1, 1.6, 1] } : { scaleY: 1 }}
            transition={{ duration: 0.35 }}
          />
        ))}
      </div>
      <p className="text-sm text-neutral-500">
        {done ? '五段全部完成' : '已完成 ' + filled + ' / ' + SEGMENTS.length + ' 段'}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setFilled((f) => Math.min(SEGMENTS.length, f + 1))}
          disabled={done}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {done ? '已完成' : '填充下一段'}
        </button>
        <button
          type="button"
          onClick={() => setFilled(0)}
          className="rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-semibold text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          重置
        </button>
      </div>
    </div>
  );
}
