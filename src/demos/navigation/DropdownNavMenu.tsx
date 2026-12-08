import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MORE = ['模板中心', '插件市场', 'API 文档', '更新日志'];

/**
 * 下拉导航菜单
 * 点击“更多”展开下拉菜单，选中一项后菜单收起并显示已选项
 */
export default function DropdownNavMenu() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('');
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="flex items-center gap-1 rounded-full bg-neutral-900 px-2 py-1.5 text-sm text-white">
        {['首页', '产品', '定价'].map((t) => (
          <button key={t} type="button" className="rounded-full px-3 py-1.5 hover:bg-white/10">{t}</button>
        ))}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full px-3 py-1.5 hover:bg-white/10"
          >
            更多 {open ? '▴' : '▾'}
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-full z-10 mt-2 w-36 overflow-hidden rounded-xl bg-white py-1 text-neutral-700 shadow-xl ring-1 ring-neutral-200"
              >
                {MORE.map((m) => (
                  <li key={m}>
                    <button
                      type="button"
                      onClick={() => {
                        setPicked(m);
                        setOpen(false);
                      }}
                      className="block w-full px-3 py-2 text-left hover:bg-neutral-100"
                    >
                      {m}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </nav>
      <p className="text-xs text-neutral-500">{picked ? '已选：' + picked : '点击“更多”展开下拉菜单'}</p>
    </div>
  );
}
