import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 霓虹光晕按钮
 * 悬停时辉光从 8px 扩到 28px、透明度 0.35→0.8，边框同步发亮
 */
export default function NeonGlowButton() {
  const [hover, setHover] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        whileTap={{ scale: 0.96 }}
        animate={{
          boxShadow: hover
            ? '0 0 28px rgba(34, 211, 238, 0.8), 0 0 64px rgba(34, 211, 238, 0.4), inset 0 0 12px rgba(34, 211, 238, 0.35)'
            : '0 0 8px rgba(34, 211, 238, 0.35), inset 0 0 4px rgba(34, 211, 238, 0.15)',
          borderColor: hover ? 'rgba(165, 243, 252, 1)' : 'rgba(34, 211, 238, 0.6)',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="rounded-xl border bg-slate-950 px-8 py-3.5 text-sm font-semibold tracking-widest text-cyan-300 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        NEON 启动
      </motion.button>
      <p className="text-xs text-neutral-500">悬停辉光 8px → 28px · 0.3s ease-out</p>
    </div>
  );
}
