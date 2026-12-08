import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片挤压
 * 按下卡片时它在 120ms 内被横向挤扁（scaleX 0.88）同时纵向拉长（scaleY 1.06），
 * 像一块被捏住的软糖；松手用 spring(stiffness:400, damping:16) 弹回原形
 */
export default function CardSqueeze() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        role="button"
        tabIndex={0}
        whileTap={{ scaleX: 0.88, scaleY: 1.06 }}
        transition={{ type: 'spring', stiffness: 400, damping: 16 }}
        onClick={() => setCount((c) => c + 1)}
        className="w-64 cursor-pointer select-none rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)] outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <p className="text-2xl text-rose-500">●</p>
        <p className="mt-2 font-semibold">卡片挤压</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">按住我：卡片被横向挤扁、纵向拉长，像一块软糖；松手弹回原形。</p>
      </motion.div>
      <p className="text-xs text-neutral-500">已捏 {count} 次</p>
    </div>
  );
}
