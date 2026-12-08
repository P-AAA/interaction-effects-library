import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 翻转加载
 * 方块沿 X 轴持续翻转 180°，点击按钮开始或停止
 */
export default function FlipLoader() {
  const [flipping, setFlipping] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6" style={{ perspective: 400 }}>
      <motion.div
        className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-sky-500 text-xl font-bold text-white shadow-lg"
        animate={flipping ? { rotateX: [0, 180, 360] } : { rotateX: 0 }}
        transition={flipping ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
      >
        ◈
      </motion.div>
      <p className="text-sm text-neutral-500">{flipping ? '方块翻转中，每圈 1.4 秒' : '方块已停下'}</p>
      <button
        type="button"
        onClick={() => setFlipping((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        {flipping ? '停止翻转' : '开始翻转'}
      </button>
    </div>
  );
}
