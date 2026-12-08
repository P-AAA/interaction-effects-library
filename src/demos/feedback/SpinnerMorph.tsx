import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 加载旋转形变
 * 圆环持续旋转，同时在圆形与圆角方形之间往复形变，边框粗细同步呼吸
 */
export default function SpinnerMorph() {
  const [key, setKey] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <motion.div
        key={key}
        className="h-16 w-16 border-4 border-neutral-200 border-t-sky-500"
        animate={{
          rotate: 360,
          borderRadius: ['50%', '28%', '50%'],
          scale: [1, 0.85, 1],
        }}
        transition={{
          rotate: { duration: 1, repeat: Infinity, ease: 'linear' },
          borderRadius: { duration: 1.6, repeat: Infinity, ease: 'easeInOut' },
          scale: { duration: 1.6, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <p className="text-xs text-neutral-500">旋转 360°/秒 · 圆形 ↔ 圆角方形形变</p>
      <button
        type="button"
        onClick={() => setKey((k) => k + 1)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        重新播放
      </button>
    </div>
  );
}
