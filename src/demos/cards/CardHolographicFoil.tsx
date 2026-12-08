import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 全息箔片卡片
 * 悬停时一道彩虹全息箔光在 3s 内沿对角线扫过卡面，卡片同时上浮 6px
 */
export default function CardHolographicFoil() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative h-44 w-64 cursor-pointer overflow-hidden rounded-2xl bg-neutral-900 p-5 text-white shadow-xl"
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, transparent 0%, rgba(0,255,204,.35) 25%, rgba(255,255,255,.45) 50%, rgba(255,110,196,.35) 75%, transparent 100%)',
            backgroundSize: '300% 300%',
          }}
          animate={{ backgroundPosition: hover ? ['0% 0%', '200% 200%'] : '0% 0%', opacity: hover ? 1 : 0 }}
          transition={{ backgroundPosition: { duration: 3, ease: 'linear', repeat: hover ? Infinity : 0 }, opacity: { duration: 0.3 } }}
        />
        <div className="relative">
          <p className="text-xs tracking-[0.2em] opacity-70">HOLOGRAPHIC</p>
          <p className="mt-8 text-lg font-bold">全息箔片卡片</p>
          <p className="mt-1 text-xs leading-5 opacity-70">悬停时彩虹箔光 3s 扫过卡面，移出后箔光淡出。</p>
        </div>
      </motion.div>
      <p className="text-xs text-neutral-500">{hover ? '箔光扫动中 · 3s 循环' : '悬停查看全息箔光'}</p>
    </div>
  );
}
