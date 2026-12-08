import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 按压卡片
 * 按下时整卡下沉 4px、缩小到 0.96，松手以 spring(stiffness:400, damping:18) 回弹，
 * 底部 8px 实色阴影模拟卡片厚度
 */
export default function PressableCard() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        role="button"
        tabIndex={0}
        whileTap={{ scale: 0.96, y: 4 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        onClick={() => setCount((c) => c + 1)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setCount((c) => c + 1);
        }}
        className="w-64 cursor-pointer select-none rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_0_0_#e5e5e5,0_16px_24px_rgba(0,0,0,0.08)] outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <p className="text-2xl text-rose-500">♥</p>
        <p className="mt-2 font-semibold">按压卡片</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">按下时整体下沉 4px、缩小到 0.96，松手弹簧回弹；底部 8px 实色阴影模拟厚度。</p>
      </motion.div>
      <p className="text-xs text-neutral-500">已按压 {count} 次</p>
    </div>
  );
}
