import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 星期选择器
 * 一周七天可多选，选中天变蓝上浮，常用于重复提醒设置
 */
const DAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

export default function WeekdayPicker() {
  const [selected, setSelected] = useState<string[]>(['周一', '周三', '周五']);

  const toggle = (day: string) =>
    setSelected((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));

  const all = () => setSelected([...DAYS]);
  const none = () => setSelected([]);
  const workdays = () => setSelected(DAYS.slice(0, 5));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex w-full max-w-xs gap-1.5">
        {DAYS.map((day, i) => {
          const active = selected.includes(day);
          const weekend = i >= 5;
          return (
            <motion.button
              key={day}
              type="button"
              whileTap={{ scale: 0.88 }}
              animate={{ y: active ? -3 : 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              onClick={() => toggle(day)}
              aria-pressed={active}
              className={
                'flex h-11 flex-1 flex-col items-center justify-center rounded-xl border text-xs transition ' +
                (active
                  ? 'border-sky-500 bg-sky-500 font-semibold text-white shadow-md shadow-sky-200'
                  : weekend
                    ? 'border-neutral-200 bg-orange-50 text-orange-500 hover:border-orange-300'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400')
              }
            >
              {day}
            </motion.button>
          );
        })}
      </div>
      <div className="flex gap-2">
        {[
          { label: '全选', fn: all },
          { label: '工作日', fn: workdays },
          { label: '清空', fn: none },
        ].map((b) => (
          <button
            key={b.label}
            type="button"
            onClick={b.fn}
            className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs text-neutral-600 transition hover:bg-neutral-50 active:scale-95"
          >
            {b.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        已选 {selected.length} 天：{selected.length ? selected.join('、') : '未选'}
      </p>
    </div>
  );
}
