import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
export default function AddToCartButton() {
  const [n, setN] = useState(0);
  const [fly, setFly] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-4">
        <motion.button type="button" onClick={() => { setN((v) => v + 1); setFly((v) => v + 1); }} whileTap={{ scale: 0.95 }} className="relative rounded-2xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25">
          🛒 加入购物车
          <AnimatePresence>{fly > 0 && <motion.span key={fly} initial={{ y: 0, opacity: 1, scale: 1 }} animate={{ y: -36, opacity: 0, scale: 0.6 }} transition={{ duration: 0.6, ease: 'easeOut' }} className="absolute -top-1 right-2 text-base">●</motion.span>}</AnimatePresence>
        </motion.button>
        <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white">购物车 {n}</span>
      </div>
      <p className="text-xs text-neutral-500">点击圆点 0.6s 向上飞出消失，购物车计数 +1</p>
    </div>
  );
}
