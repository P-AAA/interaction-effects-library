import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片图片揭开
 * 悬停时图片上的遮罩在 0.4s 内向上滑走（y -100%，easeInOut），
 * 露出下方完整的图片与标题；移出后遮罩滑回盖住
 */
export default function CardImageReveal() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full items-center justify-center">
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="w-64 cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <div className="relative h-36 overflow-hidden bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600">
          <div className="flex h-full flex-col items-center justify-center text-white">
            <p className="text-4xl">◍</p>
            <p className="mt-2 text-sm font-semibold">深海蓝洞</p>
            <p className="text-xs opacity-80">水下 40 米的静谧世界</p>
          </div>
          <motion.div
            animate={{ y: hover ? '-100%' : '0%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-900 text-white"
          >
            <p className="text-2xl">▣</p>
            <p className="mt-2 text-xs font-medium">悬停揭开图片</p>
          </motion.div>
        </div>
        <div className="p-4">
          <p className="text-sm font-semibold">深海蓝洞</p>
          <p className="mt-1 text-xs leading-5 text-neutral-500">遮罩在 0.4s 内向上滑走，露出完整图片；移出后滑回盖住。</p>
        </div>
      </div>
    </div>
  );
}
