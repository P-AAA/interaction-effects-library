import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 算盘珠分段选择器：陶土珠沿横杆滑动到选中档位，
 * spring(stiffness:380, damping:13) 带来约 8px 超调回摆。
 */
const OPTIONS = ['低', '中', '高'];

export default function AbacusBeadSegments() {
  const [idx, setIdx] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-16 w-56">
        <div className="absolute left-2 right-2 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-amber-700/70" />
        <motion.div
          className="absolute left-0 top-3 h-10 w-10 cursor-pointer rounded-full bg-amber-500 shadow-lg ring-4 ring-amber-200"
          animate={{ x: 8 + idx * 84 }}
          transition={{ type: 'spring', stiffness: 380, damping: 13 }}
          onClick={() => setIdx((i) => (i + 1) % OPTIONS.length)}
        />
        {OPTIONS.map((o, i) => (
          <button
            key={o}
            type="button"
            onClick={() => setIdx(i)}
            className={`absolute bottom-0 w-10 text-center text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              idx === i ? 'text-amber-700' : 'text-neutral-400'
            }`}
            style={{ left: 8 + i * 84 }}
          >
            {o}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">点击档位 · 陶土珠滑杆移动 · 超调约 8px · spring(380, 13)</p>
    </div>
  );
}
