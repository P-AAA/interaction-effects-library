import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 果冻按钮
 * 点击时横向拉长、纵向压扁（scaleX 1.25 / scaleY 0.8），再以弹簧抖动回弹
 */
export default function JellyButton() {
  const [presses, setPresses] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        key={presses}
        onClick={() => setPresses((n) => n + 1)}
        initial={false}
        animate={{ scaleX: [1, 1.25, 0.9, 1.06, 1], scaleY: [1, 0.8, 1.12, 0.96, 1] }}
        transition={{ duration: 0.55, times: [0, 0.25, 0.5, 0.75, 1], ease: 'easeOut' }}
        className="rounded-2xl bg-rose-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
      >
        捏我一下
      </motion.button>
      <p className="text-xs text-neutral-500">已捏 {presses} 次 · 形变 0.55s 弹簧回弹</p>
    </div>
  );
}
