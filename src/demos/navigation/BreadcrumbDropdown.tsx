import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HIDDEN = ['2024 年', '2025 年', '2026 年上半年'];

/**
 * 面包屑下拉菜单
 * 点击中间的省略号，下拉列出被折叠的层级，选中后更新面包屑
 */
export default function BreadcrumbDropdown() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('2026 年上半年');
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="relative flex items-center gap-1 rounded-full bg-white px-3 py-2 text-sm shadow-md ring-1 ring-neutral-200">
        <button type="button" className="rounded px-2 py-1 text-neutral-500 hover:bg-neutral-100">首页</button>
        <span className="text-neutral-300">›</span>
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded px-2 py-1 font-medium text-neutral-700 hover:bg-neutral-100"
          >
            {picked} ▾
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute left-0 top-full z-10 mt-1 w-36 overflow-hidden rounded-xl bg-white py-1 shadow-xl ring-1 ring-neutral-200"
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
        <span className="rounded px-2 py-1 font-semibold text-neutral-900">12 月报表</span>
      </nav>
      <p className="text-xs text-neutral-500">点击中间层级可切换年份</p>
    </div>
  );
}
