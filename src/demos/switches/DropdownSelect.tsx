import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 下拉选择框
 * 点击展开选项列表，选中项回填并带 ✓，面板从顶部 6px 处淡入展开
 */
const OPTIONS = ['北京', '上海', '广州', '深圳', '杭州', '成都'];

export default function DropdownSelect() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState('上海');

  return (
    <div className="flex h-full flex-col items-center justify-center px-6">
      <div className="relative w-full max-w-[220px]">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-sm shadow-sm transition-colors duration-150 ${
            open ? 'border-sky-500 ring-2 ring-sky-100' : 'border-neutral-300'
          }`}
        >
          <span className="font-medium text-neutral-800">{sel}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="text-xs text-neutral-400">
            ▾
          </motion.span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.ul
              className="absolute z-10 mt-2 max-h-44 w-full overflow-auto rounded-xl border border-neutral-200 bg-white py-1 shadow-lg"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {OPTIONS.map((o) => (
                <li key={o}>
                  <button
                    type="button"
                    onClick={() => {
                      setSel(o);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-sky-50 ${
                      sel === o ? 'font-semibold text-sky-600' : 'text-neutral-700'
                    }`}
                  >
                    {o}
                    {sel === o && <span className="text-xs">✓</span>}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-xs text-neutral-500">当前城市：{sel} · 点击展开选择</p>
    </div>
  );
}
