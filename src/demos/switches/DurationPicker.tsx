import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 时长选择器
 * 15 / 30 / 45 / 60 分钟四档，点击后选中档放大并变蓝，下方显示换算的结束时间
 */
const DURATIONS = [15, 30, 45, 60];

export default function DurationPicker() {
  const [sel, setSel] = useState(30);
  const end = new Date(Date.now() + sel * 60000);
  const endStr = `${String(end.getHours()).padStart(2, '0')}:${String(end.getMinutes()).padStart(2, '0')}`;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex gap-2">
        {DURATIONS.map((d) => (
          <motion.button
            key={d}
            type="button"
            onClick={() => setSel(d)}
            whileTap={{ scale: 0.9 }}
            animate={{ scale: sel === d ? 1.1 : 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className={`rounded-xl px-3 py-2 text-sm font-semibold transition-colors duration-150 ${
              sel === d ? 'bg-sky-500 text-white shadow' : 'bg-white text-neutral-600 ring-1 ring-neutral-200'
            }`}
          >
            {d} 分钟
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        专注 {sel} 分钟 · 预计 {endStr} 结束
      </p>
    </div>
  );
}
