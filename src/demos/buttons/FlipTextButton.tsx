import { useState } from 'react';
import { motion } from 'framer-motion';
export default function FlipTextButton() {
  const [hov, setHov] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} whileTap={{ scale: 0.96 }} className="overflow-hidden rounded-2xl bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white">
        <motion.span className="block" animate={{ y: hov ? -22 : 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
          <span className="block h-[22px] leading-[22px]">查看详情</span>
          <span className="block h-[22px] leading-[22px] text-amber-300">立即进入 →</span>
        </motion.span>
      </motion.button>
      <p className="text-xs text-neutral-500">悬停 0.3s 文字向上翻出第二行文案</p>
    </div>
  );
}
