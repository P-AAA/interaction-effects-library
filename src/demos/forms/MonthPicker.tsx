import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 月份选择器
 * 展开 12 个月份网格，点选后收起并回填“某年某月”，支持切换年份
 */
const MONTHS = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

export default function MonthPicker() {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState<number | null>(11);
  const now = new Date();

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-3 px-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={
          'flex w-full max-w-xs items-center justify-between rounded-xl border bg-white px-3 py-2.5 text-sm outline-none transition ' +
          (open ? 'border-sky-500 ring-2 ring-sky-200' : 'border-neutral-300 hover:border-neutral-400')
        }
      >
        <span className={month === null ? 'text-neutral-400' : 'text-neutral-900'}>
          {month === null ? '选择月份' : year + '年 ' + MONTHS[month]}
        </span>
        <span className="text-neutral-400">▾</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute top-[calc(50%+28px)] z-10 w-64 origin-top rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl"
          >
            <div className="mb-2 flex items-center justify-between">
              <button type="button" aria-label="上一年" onClick={() => setYear((y) => y - 1)} className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-100 active:scale-90">‹</button>
              <span className="text-sm font-semibold text-neutral-900">{year}年</span>
              <button type="button" aria-label="下一年" onClick={() => setYear((y) => y + 1)} className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-100 active:scale-90">›</button>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {MONTHS.map((label, i) => {
                const isCurrent = year === now.getFullYear() && i === now.getMonth();
                const active = month === i;
                return (
                  <motion.button
                    key={label}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => {
                      setMonth(i);
                      setOpen(false);
                    }}
                    className={
                      'rounded-lg py-2 text-sm transition ' +
                      (active
                        ? 'bg-sky-500 font-semibold text-white'
                        : isCurrent
                          ? 'bg-sky-100 font-medium text-sky-700 hover:bg-sky-200'
                          : 'text-neutral-700 hover:bg-neutral-100')
                    }
                  >
                    {label}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="text-xs text-neutral-500">
        {month === null ? '点击上方选择月份' : '已选 ' + year + '年 ' + MONTHS[month]}
      </p>
    </div>
  );
}
