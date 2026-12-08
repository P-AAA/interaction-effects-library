import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 橡皮筋分段选择器：深色滑块像橡皮筋一样，前缘先拉伸到新分段，
 * 后缘 350ms 内弹簧跟上并缩回原形。
 */
const OPTIONS = ['日', '周', '月'];

export default function RubberSegmented() {
  const [idx, setIdx] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex w-48 rounded-full bg-neutral-200 p-1">
        <motion.span
          className="absolute bottom-1 top-1 w-[61px] rounded-full bg-neutral-900 shadow"
          style={{ left: 4 }}
          animate={{ x: idx * 61.33, scaleX: [1, 1.35, 1] }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
        {OPTIONS.map((o, i) => (
          <button
            key={o}
            type="button"
            onClick={() => setIdx(i)}
            className={`relative z-10 h-9 flex-1 rounded-full text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              idx === i ? 'text-white' : 'text-neutral-600'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">橡皮筋滑块先伸后缩 · scaleX 1.35→1 · 350ms</p>
    </div>
  );
}
