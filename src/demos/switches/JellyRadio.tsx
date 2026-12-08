import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 果冻单选组：选中项像果冻一样先膨胀到 1.18 倍再回缩 0.94，
 * 450ms 内抖回原形。
 */
const OPTIONS = ['小', '中', '大', '超大'];

export default function JellyRadio() {
  const [idx, setIdx] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-2" role="radiogroup" aria-label="果冻单选组">
        {OPTIONS.map((o, i) => (
          <motion.button
            key={o}
            type="button"
            role="radio"
            aria-checked={idx === i}
            onClick={() => setIdx(i)}
            animate={idx === i ? { scale: [1, 1.18, 0.94, 1] } : { scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className={`rounded-full px-4 py-2 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              idx === i ? 'bg-violet-500 text-white shadow-lg' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            {o}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">选中项果冻式膨胀 1.18 倍 · 450ms 回弹</p>
    </div>
  );
}
