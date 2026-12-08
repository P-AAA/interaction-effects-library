import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 心跳双跳按钮
 * 点击爱心 0.6s 内双跳：1 → 1.35 → 1 → 1.28 → 1
 */
export default function HeartbeatButton() {
  const [beats, setBeats] = useState(0);
  const [count, setCount] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-3">
        <motion.button
          type="button"
          onClick={() => {
            setBeats((b) => b + 1);
            setCount((c) => c + 1);
          }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-rose-200 bg-rose-50 text-2xl text-rose-500 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          aria-label="喜欢"
        >
          <motion.span
            key={beats}
            initial={false}
            animate={beats > 0 ? { scale: [1, 1.35, 1, 1.28, 1] } : { scale: 1 }}
            transition={{ duration: 0.6, times: [0, 0.25, 0.45, 0.7, 1] }}
          >
            ♥
          </motion.span>
        </motion.button>
        <span className="text-sm font-semibold text-neutral-700">{count} 次心跳</span>
      </div>
      <p className="text-xs text-neutral-500">点击爱心 0.6s 内双跳：1 → 1.35 → 1 → 1.28 → 1</p>
    </div>
  );
}
