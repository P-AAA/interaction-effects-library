import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 加载圆点跳动
 * 三个圆点依次向上弹跳 10px，间隔 150ms 循环；可开始 / 停止
 */
export default function LoadingDots() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      <div className="flex h-10 items-end gap-2">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-4 w-4 rounded-full bg-sky-500"
            animate={playing ? { y: [0, -12, 0] } : { y: 0 }}
            transition={{
              duration: 0.6,
              repeat: playing ? Infinity : 0,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
      <p className="text-xs text-neutral-500">三点依次弹跳，周期 600ms，间隔 150ms</p>
      <button
        type="button"
        onClick={() => setPlaying((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {playing ? '停止' : '开始跳动'}
      </button>
    </div>
  );
}
