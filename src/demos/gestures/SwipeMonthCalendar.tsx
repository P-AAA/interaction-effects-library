import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 滑动切换月份：横滑 ≥60px 切换月份，日历格弹簧滑入
 */
export default function SwipeMonthCalendar() {
  const [[year, month, dir], setYM] = useState<[number, number, number]>([2026, 11, 0]);
  const go = (delta: number) => {
    const d = new Date(year, month + delta, 1);
    setYM([d.getFullYear(), d.getMonth(), delta]);
  };
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [...Array<null>(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="w-full max-w-xs rounded-2xl bg-white p-3 shadow-sm ring-1 ring-neutral-200">
        <div className="mb-2 flex items-center justify-between px-1">
          <button type="button" onClick={() => go(-1)} className="grid h-7 w-7 place-items-center rounded-full bg-neutral-100 text-sm">‹</button>
          <b className="text-sm text-neutral-800">{year} 年 {month + 1} 月</b>
          <button type="button" onClick={() => go(1)} className="grid h-7 w-7 place-items-center rounded-full bg-neutral-100 text-sm">›</button>
        </div>
        <div className="mb-1 grid grid-cols-7 text-center text-[10px] text-neutral-400">
          {['日', '一', '二', '三', '四', '五', '六'].map((w) => <span key={w}>{w}</span>)}
        </div>
        <div className="relative overflow-hidden">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={`${year}-${month}`}
              custom={dir}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              dragMomentum={false}
              initial={{ x: dir >= 0 ? 120 : -120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: dir >= 0 ? -120 : 120, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onDragEnd={(_e, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              className="grid cursor-grab grid-cols-7 gap-y-1 text-center active:cursor-grabbing"
            >
              {cells.map((d, i) => (
                <span
                  key={i}
                  className={`grid h-8 place-items-center rounded-full text-xs ${
                    d === 8 ? 'bg-neutral-900 font-bold text-white' : 'text-neutral-600'
                  }`}
                >
                  {d ?? ''}
                </span>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <p className="text-xs text-neutral-500">横滑切换月份 · 8 号已标出 · 也可点箭头切换</p>
    </div>
  );
}
