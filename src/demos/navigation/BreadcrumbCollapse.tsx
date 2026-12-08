import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HIDDEN = ['2024 年', '2025 年', '2026 年上半年', '2026 年第三季度'];

/**
 * 面包屑折叠
 * 层级过多时中间折叠成省略号，点击展开浮层列出被隐藏的层级并可跳转
 */
export default function BreadcrumbCollapse() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('2026 年上半年');
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="relative flex items-center gap-1 rounded-full bg-white px-3 py-2 text-sm shadow-md ring-1 ring-neutral-200">
        <span className="rounded px-2 py-1 text-neutral-500">首页</span>
        <span className="text-neutral-300">›</span>
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded bg-neutral-100 px-2 py-1 font-bold tracking-widest text-neutral-600 hover:bg-neutral-200"
            aria-label="展开被折叠的层级"
          >
            …
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute left-0 top-full z-10 mt-1 w-40 overflow-hidden rounded-xl bg-white py-1 shadow-xl ring-1 ring-neutral-200"
              >
                {HIDDEN.map((h) => (
                  <li key={h}>
                    <button
                      type="button"
                      onClick={() => {
                        setPicked(h);
                        setOpen(false);
                      }}
                      className={'block w-full px-3 py-2 text-left hover:bg-neutral-100 ' + (picked === h ? 'font-semibold text-sky-600' : '')}
                    >
                      {h}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
        <span className="text-neutral-300">›</span>
        <span className="rounded px-2 py-1 text-neutral-500">{picked}</span>
        <span className="text-neutral-300">›</span>
        <span className="rounded px-2 py-1 font-semibold text-neutral-900">12 月报表</span>
      </nav>
      <p className="text-xs text-neutral-500">点击 … 查看被折叠的层级</p>
    </div>
  );
}
