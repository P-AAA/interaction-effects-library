import { useState } from 'react';
import { motion } from 'framer-motion';

const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const WEEK = ['日', '一', '二', '三', '四', '五', '六'];

/**
 * 滑动选择日期：横向拖动日期条，点选日期后弹簧高亮
 */
export default function SwipeDatePicker() {
  const [selected, setSelected] = useState(15);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="w-full max-w-xs overflow-hidden rounded-2xl bg-white py-3 shadow-sm ring-1 ring-neutral-200">
        <motion.div
          drag="x"
          dragConstraints={{ left: -560, right: 0 }}
          dragElastic={0.06}
          className="flex cursor-grab gap-2 px-3 active:cursor-grabbing"
        >
          {DAYS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setSelected(d)}
              className="flex w-11 shrink-0 flex-col items-center gap-1"
            >
              <span className="text-[10px] text-neutral-400">周{WEEK[d % 7]}</span>
              <motion.span
                animate={{ scale: selected === d ? 1.15 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold ${
                  selected === d ? 'bg-neutral-900 text-white shadow-lg' : 'bg-neutral-100 text-neutral-700'
                }`}
              >
                {d}
              </motion.span>
            </button>
          ))}
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">
        2026 年 12 月 {selected} 日 · 星期{WEEK[selected % 7]} · 拖动浏览，点选日期
      </p>
    </div>
  );
}
