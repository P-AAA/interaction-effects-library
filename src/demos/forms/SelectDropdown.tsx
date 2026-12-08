import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 下拉选择框
 * 点击展开选项列表，选中后收起并回填，箭头同步旋转 180°
 */
const OPTIONS = ['设计师', '前端工程师', '产品经理', '运营专员', '数据分析师'];

export default function SelectDropdown() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(OPTIONS[1]);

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
        <span className="text-neutral-900">{value}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-neutral-400"
        >
          ▾
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute top-[calc(50%+28px)] z-10 w-full max-w-xs origin-top overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-xl"
          >
            {OPTIONS.map((opt) => (
              <li key={opt}>
                <button
                  type="button"
                  onClick={() => {
                    setValue(opt);
                    setOpen(false);
                  }}
                  className={
                    'flex w-full items-center justify-between px-3 py-2 text-left text-sm transition active:scale-[0.98] ' +
                    (opt === value ? 'bg-sky-50 font-medium text-sky-700' : 'text-neutral-700 hover:bg-neutral-100')
                  }
                >
                  {opt}
                  {opt === value && <span>✓</span>}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <p className="text-xs text-neutral-500">当前选择：{value} · 点击框体展开 / 收起</p>
    </div>
  );
}
