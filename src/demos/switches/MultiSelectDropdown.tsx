import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 多选下拉
 * 点击展开面板，选项带勾选框，选中项以芯片形式回填到输入框内
 */
const OPTIONS = ['设计', '开发', '产品', '运营', '市场', '数据'];

export default function MultiSelectDropdown() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<string[]>(['设计', '开发']);
  const toggle = (o: string) =>
    setSel((s) => (s.includes(o) ? s.filter((x) => x !== o) : [...s, o]));

  return (
    <div className="flex h-full flex-col items-center justify-center px-6">
      <div className="relative w-full max-w-[260px]">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3 py-2 text-left shadow-sm"
        >
          {sel.length === 0 && <span className="text-sm text-neutral-400">选择标签…</span>}
          {sel.map((s) => (
            <span key={s} className="rounded-full bg-sky-100 px-2 py-0.5 text-xs font-medium text-sky-700">
              {s}
            </span>
          ))}
          <motion.span
            className="ml-auto text-xs text-neutral-400"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            ▾
          </motion.span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.ul
              className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18 }}
            >
              {OPTIONS.map((o) => (
                <li key={o}>
                  <button
                    type="button"
                    onClick={() => toggle(o)}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-neutral-700 hover:bg-sky-50"
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded border text-[10px] text-white ${
                        sel.includes(o) ? 'border-sky-500 bg-sky-500' : 'border-neutral-300 bg-white'
                      }`}
                    >
                      {sel.includes(o) ? '✓' : ''}
                    </span>
                    {o}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-xs text-neutral-500">已选 {sel.length} 个 · 点击展开多选</p>
    </div>
  );
}
