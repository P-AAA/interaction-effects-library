import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 时间选择器
 * 展开后时、分两列可滚动点选，选中项放大高亮并回填到输入框
 */
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

export default function TimePicker() {
  const [open, setOpen] = useState(false);
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState(30);

  const pad = (n: number) => String(n).padStart(2, '0');
  const label = pad(hour) + ':' + pad(minute);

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
        <span className="font-medium tabular-nums text-neutral-900">{label}</span>
        <span className="text-neutral-400">◷</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute top-[calc(50%+28px)] z-10 flex w-56 origin-top gap-2 rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl"
          >
            <div className="h-40 flex-1 overflow-y-auto pr-1">
              {HOURS.map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHour(h)}
                  className={
                    'block w-full rounded-lg py-1.5 text-center text-sm tabular-nums transition active:scale-95 ' +
                    (h === hour ? 'bg-sky-500 font-semibold text-white' : 'text-neutral-700 hover:bg-neutral-100')
                  }
                >
                  {pad(h)}
                </button>
              ))}
            </div>
            <div className="h-40 flex-1 overflow-y-auto pl-1">
              {MINUTES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMinute(m)}
                  className={
                    'block w-full rounded-lg py-1.5 text-center text-sm tabular-nums transition active:scale-95 ' +
                    (m === minute ? 'bg-sky-500 font-semibold text-white' : 'text-neutral-700 hover:bg-neutral-100')
                  }
                >
                  {pad(m)}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="text-xs text-neutral-500">当前时间：{label} · 点时 / 分两列选择</p>
    </div>
  );
}
