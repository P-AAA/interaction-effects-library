import { useState } from 'react';
import { motion } from 'framer-motion';
export default function ScrollDownButton() {
  const [n, setN] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex flex-col items-center gap-2">
        <motion.button type="button" onClick={() => setN((v) => v + 1)} whileTap={{ scale: 0.92 }} className="flex h-12 w-12 flex-col items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm">
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }} className="text-lg leading-none">⌄</motion.span>
        </motion.button>
        <span className="text-xs text-neutral-500">{n === 0 ? '点击向下滚动' : '已向下滚动 ' + n + ' 次'}</span>
      </div>
      <p className="text-xs text-neutral-500">箭头每 1.2s 上下浮动一次，提示向下滚动</p>
    </div>
  );
}
