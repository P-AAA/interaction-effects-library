import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片霓虹辉光
 * 悬停时卡片边框与文字亮起霓虹粉光晕，辉光在 1.2s 内呼吸明暗，移出后 0.3s 熄灭
 */
export default function CardNeonGlow() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        animate={{
          boxShadow: hover
            ? ['0 0 12px rgba(236,72,153,.8)', '0 0 32px rgba(236,72,153,.9)', '0 0 12px rgba(236,72,153,.8)']
            : '0 0 0px rgba(236,72,153,0)',
          borderColor: hover ? 'rgba(236,72,153,.9)' : 'rgba(64,64,64,1)',
        }}
        transition={{
          boxShadow: hover ? { duration: 1.2, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 },
          borderColor: { duration: 0.3 },
        }}
        className="h-44 w-64 cursor-pointer rounded-2xl border bg-neutral-950 p-5 text-white"
      >
        <p className="text-2xl text-pink-500 drop-shadow-[0_0_8px_rgba(236,72,153,0.9)]">✦</p>
        <p className="mt-3 font-semibold tracking-wide">卡片霓虹辉光</p>
        <p className="mt-1 text-xs leading-5 text-neutral-400">悬停点亮霓虹粉边框，辉光以 1.2s 为周期呼吸明暗；移出后 0.3s 熄灭。</p>
        <p className="mt-4 font-mono text-[11px] text-pink-400/80">OPEN 24H · NEON DISTRICT</p>
      </motion.div>
      <p className="text-xs text-neutral-500">{hover ? '霓虹呼吸中 · 周期 1.2s' : '悬停点亮霓虹'}</p>
    </div>
  );
}
