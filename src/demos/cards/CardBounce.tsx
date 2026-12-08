import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片弹跳
 * 点击卡片时它向上弹起：y 按 0 → -28 → 0 → -12 → 0 衰减跳动，
 * 全程 0.55s，落地时阴影同步收紧再松开
 */
export default function CardBounce() {
  const [n, setN] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        key={n}
        animate={{ y: [0, -28, 0, -12, 0] }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        onClick={() => setN((v) => v + 1)}
        className="w-64 cursor-pointer select-none rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <p className="text-2xl text-emerald-500">●</p>
        <p className="mt-2 font-semibold">卡片弹跳</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">点击卡片，它会向上弹起再落下，第二次弹起更矮，0.55s 停稳。</p>
      </motion.div>
      <p className="text-xs text-neutral-400">已弹跳 {n} 次</p>
    </div>
  );
}
