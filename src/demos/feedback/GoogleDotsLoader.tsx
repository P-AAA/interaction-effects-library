import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 四点循环加载
 * Google 风格四色圆点依次弹跳、汇聚再散开
 */
const COLORS = ['#4285f4', '#ea4335', '#fbbc05', '#34a853'];

export default function GoogleDotsLoader() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="flex h-12 items-center gap-3">
        {COLORS.map((color, i) => (
          <motion.span
            key={color}
            className="h-4 w-4 rounded-full"
            style={{ backgroundColor: color }}
            animate={playing ? { y: [0, -14, 0], scale: [1, 1.15, 1] } : { y: 0, scale: 1 }}
            transition={{ duration: 0.9, repeat: playing ? Infinity : 0, delay: i * 0.12, ease: 'easeInOut' }}
          />
        ))}
      </div>
      <p className="text-sm text-neutral-500">{playing ? '四点依次弹跳，周期 900ms，间隔 120ms' : '圆点已停下'}</p>
      <button
        type="button"
        onClick={() => setPlaying((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {playing ? '停止' : '开始加载'}
      </button>
    </div>
  );
}
