import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 单选按钮组
 * 点选项切换选中，圆点内芯以弹簧缩放弹出，整组只允许一个选中
 */
const OPTIONS = [
  { value: 'standard', label: '标准配送', hint: '3–5 天送达 · 免费' },
  { value: 'express', label: '加急配送', hint: '次日送达 · ¥12' },
  { value: 'pickup', label: '门店自提', hint: '当日可取 · 免费' },
];

export default function RadioGroup() {
  const [value, setValue] = useState('express');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs space-y-2" role="radiogroup" aria-label="配送方式">
        {OPTIONS.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setValue(opt.value)}
              className={
                'flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition active:scale-[0.98] ' +
                (active ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-200' : 'border-neutral-300 bg-white hover:border-neutral-400')
              }
            >
              <span
                className={
                  'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ' +
                  (active ? 'border-sky-500' : 'border-neutral-300')
                }
              >
                {active && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    className="h-2.5 w-2.5 rounded-full bg-sky-500"
                  />
                )}
              </span>
              <span>
                <span className="block text-sm font-medium text-neutral-900">{opt.label}</span>
                <span className="block text-xs text-neutral-500">{opt.hint}</span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">
        已选：{OPTIONS.find((o) => o.value === value)?.label}
      </p>
    </div>
  );
}
