import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 时间选择器
 * 小时与分钟两列滚轮式选择，点击上下箭头切换，选中项放大加粗并居中高亮
 */
const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = ['00', '15', '30', '45'];

export default function TimeSelector() {
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState('30');
  const [ampm, setAmpm] = useState('上午');

  const cycle = (list: (number | string)[], cur: number | string, d: number, set: (v: never) => void) => {
    const i = list.indexOf(cur);
    const next = list[(i + d + list.length) % list.length];
    set(next as never);
  };

  const col = (label: string, value: string | number, up: () => void, down: () => void) => (
    <div className="flex flex-col items-center gap-1">
      <button type="button" onClick={up} aria-label={`${label}增加`} className="text-xs text-neutral-400 hover:text-neutral-700">▲</button>
      <motion.span
        key={String(value)}
        className="flex h-10 w-12 items-center justify-center rounded-xl bg-white text-lg font-bold text-neutral-900 shadow-sm ring-1 ring-neutral-200"
        initial={{ y: -6, opacity: 0.4 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      >
        {value}
      </motion.span>
      <button type="button" onClick={down} aria-label={`${label}减少`} className="text-xs text-neutral-400 hover:text-neutral-700">▼</button>
    </div>
  );

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-start gap-2">
        {col('小时', hour, () => cycle(HOURS, hour, 1, setHour), () => cycle(HOURS, hour, -1, setHour))}
        <span className="pt-7 text-lg font-bold text-neutral-400">:</span>
        {col('分钟', minute, () => cycle(MINUTES, minute, 1, setMinute), () => cycle(MINUTES, minute, -1, setMinute))}
        <div className="flex flex-col gap-1 pt-6">
          {['上午', '下午'].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAmpm(a)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors duration-150 ${
                ampm === a ? 'bg-sky-500 text-white' : 'bg-neutral-100 text-neutral-500'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs text-neutral-500">
        已选 {ampm} {hour}:{minute} · 点击箭头切换时间
      </p>
    </div>
  );
}
