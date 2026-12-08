import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 翻转开关
 * 点击后卡片沿 Y 轴翻转 180°，正面「关」翻到背面「开」，带 3D 透视
 */
export default function FlipSwitch() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3" style={{ perspective: 600 }}>
      <motion.button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className="relative h-16 w-28"
        animate={{ rotateY: on ? 180 : 0 }}
        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        whileTap={{ scale: 0.95 }}
      >
        <span
          className="absolute inset-0 flex items-center justify-center rounded-2xl bg-neutral-300 text-sm font-bold text-neutral-600 shadow"
          style={{ backfaceVisibility: 'hidden' }}
        >
          ✕ 关闭
        </span>
        <span
          className="absolute inset-0 flex items-center justify-center rounded-2xl bg-emerald-500 text-sm font-bold text-white shadow"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          ✓ 开启
        </span>
      </motion.button>
      <p className="text-xs text-neutral-500">点击翻转 180° · 3D 透视 · 正反面各带状态</p>
    </div>
  );
}
