import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片旋转
 * 每次点击卡片整卡顺时针旋转 360°，0.7s 完成，缓动 easeInOut，
 * 旋转圈数累计显示在下方
 */
export default function CardSpin() {
  const [spins, setSpins] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        onClick={() => setSpins((s) => s + 1)}
        animate={{ rotate: spins * 360 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        className="w-64 cursor-pointer select-none rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <p className="text-2xl text-sky-500">↻</p>
        <p className="mt-2 font-semibold">卡片旋转</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">点击卡片，整卡顺时针转一圈（360°，0.7s），再点再转。</p>
      </motion.div>
      <p className="text-xs text-neutral-400">已旋转 {spins} 圈</p>
    </div>
  );
}
