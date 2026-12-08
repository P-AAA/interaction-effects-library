import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 铃铛摇晃按钮
 * 点击铃铛 0.6s 左右摇摆 6 次，角标弹簧弹出并 +1
 */
export default function BellShakeButton() {
  const [rings, setRings] = useState(0);
  const [count, setCount] = useState(3);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={() => {
          setRings((r) => r + 1);
          setCount((c) => c + 1);
        }}
        whileTap={{ scale: 0.9 }}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-2xl text-white shadow-lg shadow-amber-400/40 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        aria-label="通知"
      >
        <motion.span
          key={rings}
          initial={false}
          animate={rings > 0 ? { rotate: [0, -14, 12, -9, 6, -3, 0] } : { rotate: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block"
        >
          🔔
        </motion.span>
        <motion.span
          key={count}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 12 }}
          className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white"
        >
          {count}
        </motion.span>
      </motion.button>
      <p className="text-xs text-neutral-500">点击铃铛 0.6s 左右摇摆 6 次，角标弹簧弹出并 +1</p>
    </div>
  );
}
