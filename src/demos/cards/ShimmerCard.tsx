import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 流光卡片
 * 每次鼠标进入卡片，一道 96px 宽的斜向流光在 0.9s 内从左向右扫过表面
 */
export default function ShimmerCard() {
  const [sweep, setSweep] = useState(0);

  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        onHoverStart={() => setSweep((s) => s + 1)}
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative w-64 overflow-hidden rounded-2xl bg-neutral-900 p-5 text-white shadow-xl"
      >
        <motion.div
          key={sweep}
          className="pointer-events-none absolute inset-y-0 w-24 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent"
          initial={{ x: -120 }}
          animate={{ x: 320 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
        <p className="text-xs tracking-widest text-white/60">SHIMMER</p>
        <p className="mt-3 text-lg font-bold">流光卡片</p>
        <p className="mt-1 text-xs leading-5 text-white/70">鼠标悬停时，一道流光在 0.9s 内从左向右扫过卡片表面。</p>
        <p className="mt-4 text-[11px] text-white/40">已扫过 {sweep} 次 · 移入即触发</p>
      </motion.div>
    </div>
  );
}
