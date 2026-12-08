import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 日历选择浮层
 * 点击输入框后日历浮层 180ms 内从上方 6px 下落淡入；
 * 点选日期后浮层关闭，输入框填入所选日期
 */
export default function CalendarPopover() {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState<number | null>(null);
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const weeks = ['日', '一', '二', '三', '四', '五', '六'];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="w-56 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-left text-sm text-neutral-700 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {day ? '2026 年 12 月 ' + day + ' 日' : '选择日期'}
            <span className="float-right text-neutral-400">▦</span>
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                className="absolute left-0 top-full z-10 mt-2 w-64 rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl"
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-2 flex items-center justify-between text-xs font-semibold">
                  <span>‹</span> 2026 年 12 月 <span>›</span>
                </p>
                <div className="grid grid-cols-7 gap-0.5 text-center text-[11px] text-neutral-400">
                  {weeks.map((w) => (
                    <span key={w} className="py-1">{w}</span>
                  ))}
                  {days.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setDay(d);
                        setOpen(false);
                      }}
                      className={
                        'rounded-md py-1.5 text-xs ' +
                        (day === d ? 'bg-neutral-900 font-medium text-white' : 'text-neutral-600 hover:bg-neutral-100')
                      }
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="text-xs text-neutral-500">点选日期后浮层关闭并回填</p>
      </div>
    </div>
  );
}
