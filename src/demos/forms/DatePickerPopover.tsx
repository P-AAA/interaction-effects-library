import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 日期选择气泡
 * 点击输入框弹出月历，左右切月，点日期选中并收起气泡
 */
export default function DatePickerPopover() {
  const today = new Date();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Date | null>(null);
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const fmt = (d: Date) => d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日';
  const sameDay = (d: Date | null, day: number) =>
    !!d && d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
  const isToday = (day: number) =>
    today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;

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
        <span className={selected ? 'text-neutral-900' : 'text-neutral-400'}>
          {selected ? fmt(selected) : '选择日期'}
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
              <button
                type="button"
                aria-label="上一月"
                onClick={() => setView(new Date(year, month - 1, 1))}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-600 transition hover:bg-neutral-100 active:scale-90"
              >
                ‹
              </button>
              <span className="text-sm font-semibold text-neutral-900">
                {year}年 {month + 1}月
              </span>
              <button
                type="button"
                aria-label="下一月"
                onClick={() => setView(new Date(year, month + 1, 1))}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-600 transition hover:bg-neutral-100 active:scale-90"
              >
                ›
              </button>
            </div>
            <div className="grid grid-cols-7 gap-0.5 text-center text-[11px] text-neutral-400">
              {['日', '一', '二', '三', '四', '五', '六'].map((w) => (
                <span key={w} className="py-1">{w}</span>
              ))}
              {cells.map((day, i) =>
                day === null ? (
                  <span key={'e' + i} />
                ) : (
                  <button
                    key={day}
                    type="button"
                    onClick={() => {
                      setSelected(new Date(year, month, day));
                      setOpen(false);
                    }}
                    className={
                      'flex h-8 items-center justify-center rounded-lg text-xs transition active:scale-90 ' +
                      (sameDay(selected, day)
                        ? 'bg-sky-500 font-semibold text-white'
                        : isToday(day)
                          ? 'bg-sky-100 font-semibold text-sky-700 hover:bg-sky-200'
                          : 'text-neutral-700 hover:bg-neutral-100')
                    }
                  >
                    {day}
                  </button>
                ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="text-xs text-neutral-500">
        {selected ? '已选 ' + fmt(selected) : '点击上方输入框弹出日历'}
      </p>
    </div>
  );
}
