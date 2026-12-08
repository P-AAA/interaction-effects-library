import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 日期范围选择
 * 展开月历点两次定起止，区间内日期浅蓝连片，起止点深蓝高亮
 */
export default function DateRangePicker() {
  const today = new Date();
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const fmt = (d: Date) => d.getMonth() + 1 + '月' + d.getDate() + '日';
  const time = (day: number) => new Date(year, month, day).getTime();
  const inRange = (day: number) =>
    start && end && time(day) > start.getTime() && time(day) < end.getTime();
  const isEdge = (day: number) =>
    (start && time(day) === start.getTime()) || (end && time(day) === end.getTime());

  const pick = (day: number) => {
    const d = new Date(year, month, day);
    if (!start || (start && end)) {
      setStart(d);
      setEnd(null);
    } else if (d.getTime() < start.getTime()) {
      setEnd(start);
      setStart(d);
    } else {
      setEnd(d);
    }
  };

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
        <span className={start ? 'text-neutral-900' : 'text-neutral-400'}>
          {start ? fmt(start) + (end ? ' → ' + fmt(end) : ' → 选择结束日期') : '选择日期范围'}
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
              <button type="button" aria-label="上一月" onClick={() => setView(new Date(year, month - 1, 1))} className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-100 active:scale-90">‹</button>
              <span className="text-sm font-semibold text-neutral-900">{year}年 {month + 1}月</span>
              <button type="button" aria-label="下一月" onClick={() => setView(new Date(year, month + 1, 1))} className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-100 active:scale-90">›</button>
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
                    onClick={() => pick(day)}
                    className={
                      'flex h-8 items-center justify-center text-xs transition active:scale-90 ' +
                      (isEdge(day)
                        ? 'rounded-lg bg-sky-500 font-semibold text-white'
                        : inRange(day)
                          ? 'bg-sky-100 text-sky-700'
                          : 'rounded-lg text-neutral-700 hover:bg-neutral-100')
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
        {start && end
          ? '共 ' + Math.round((end.getTime() - start.getTime()) / 86400000) + 1 + ' 天'
          : '点两次确定起止日期，点第三次重新开始'}
      </p>
    </div>
  );
}
