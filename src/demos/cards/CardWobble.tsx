import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片摇摆
 * 点击卡片时整卡左右摇摆：旋转角度按 0 → -8° → 6° → -4° → 2° → 0° 衰减，
 * 全程 0.6s，每次点击重新触发
 */
export default function CardWobble() {
  const [n, setN] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        key={n}
        animate={{ rotate: [0, -8, 6, -4, 2, 0] }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        onClick={() => setN((v) => v + 1)}
        className="w-64 cursor-pointer select-none rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <p className="text-2xl text-amber-500">⚖</p>
        <p className="mt-2 font-semibold">卡片摇摆</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">点击卡片，它会左右摇摆几下再停稳，摆幅逐次衰减。</p>
      </motion.div>
      <p className="text-xs text-neutral-400">已摇摆 {n} 次</p>
    </div>
  );
}
