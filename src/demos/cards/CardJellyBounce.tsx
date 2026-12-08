import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片果冻弹跳
 * 点击卡片，它像果冻一样先压扁再拉长回弹，0.6s 内完成一次 squash-stretch
 */
export default function CardJellyBounce() {
  const [key, setKey] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        key={key}
        type="button"
        onClick={() => setKey((k) => k + 1)}
        initial={false}
        animate={{ scaleX: [1, 1.18, 0.88, 1.06, 1], scaleY: [1, 0.82, 1.12, 0.96, 1] }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="w-64 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-300 to-orange-400 p-5 text-left text-white shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
      >
        <p className="text-2xl">◉</p>
        <p className="mt-2 font-semibold">卡片果冻弹跳</p>
        <p className="mt-1 text-xs leading-5 text-white/85">点我：卡片像果冻一样先压扁、再拉长，0.6s 内回弹到原形。</p>
      </motion.button>
      <p className="text-xs text-neutral-500">已弹跳 {key} 次 · squash-stretch 0.6s</p>
    </div>
  );
}
