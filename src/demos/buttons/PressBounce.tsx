import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 按压回弹按钮
 * 按下 scale(0.92)，松手 spring(stiffness:300, damping:20) 过冲 1.05 再回落 1.0
 */
export default function PressBounce() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        onClick={() => setCount((c) => c + 1)}
        className="rounded-2xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-neutral-900/20 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        按住我试试
      </motion.button>
      <p className="text-xs text-neutral-500">
        已按压 {count} 次 · 按下 0.92 / 松手回弹 1.05 → 1.0
      </p>
    </div>
  );
}
