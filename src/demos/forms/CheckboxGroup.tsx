import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 复选框组
 * 多选互不干扰，勾选时对勾以描边动画出现，底部实时汇总已选数量
 */
const OPTIONS = ['早餐', '午餐', '下午茶', '晚餐', '夜宵'];

export default function CheckboxGroup() {
  const [checked, setChecked] = useState<string[]>(['午餐', '晚餐']);

  const toggle = (opt: string) =>
    setChecked((prev) => (prev.includes(opt) ? prev.filter((x) => x !== opt) : [...prev, opt]));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex w-full max-w-xs flex-wrap gap-2">
        {OPTIONS.map((opt) => {
          const active = checked.includes(opt);
          return (
            <motion.button
              key={opt}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => toggle(opt)}
              aria-pressed={active}
              className={
                'flex items-center gap-1.5 rounded-full border px-3 py-2 text-sm transition ' +
                (active
                  ? 'border-sky-500 bg-sky-500 font-medium text-white'
                  : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400')
              }
            >
              <span
                className={
                  'flex h-4 w-4 items-center justify-center rounded border text-[10px] leading-none transition ' +
                  (active ? 'border-white bg-white text-sky-600' : 'border-neutral-300 bg-white text-transparent')
                }
              >
                ✓
              </span>
              {opt}
            </motion.button>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">
        已选 {checked.length} 项：{checked.length ? checked.join('、') : '无'}
      </p>
    </div>
  );
}
