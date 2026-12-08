import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COLS = [
  { title: '产品', items: ['工作台', '组件库', '模板'] },
  { title: '资源', items: ['文档', '教程', '示例'] },
  { title: '支持', items: ['帮助中心', '社区', '联系我们'] },
];

/**
 * 巨型菜单导航
 * 悬停或点击“产品”展开三列巨型菜单面板，移出或再点收起
 */
export default function MegaMenuNav() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('');
  return (
    <div className="relative flex h-full flex-col items-center justify-start pt-4">
      <nav className="flex gap-6 rounded-full bg-neutral-900 px-6 py-2.5 text-sm text-white shadow-lg">
        <button type="button" className="hover:text-neutral-300">首页</button>
        <button
          type="button"
          onMouseEnter={() => setOpen(true)}
          onClick={() => setOpen((v) => !v)}
          className="font-semibold"
        >
          产品 {open ? '▴' : '▾'}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="hover:text-neutral-300">定价</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onMouseLeave={() => setOpen(false)}
            className="mt-2 grid w-full max-w-md grid-cols-3 gap-4 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-neutral-200"
          >
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="mb-2 text-xs font-semibold text-neutral-400">{c.title}</p>
                {c.items.map((it) => (
                  <button
                    key={it}
                    type="button"
                    onClick={() => {
                      setPicked(it);
                      setOpen(false);
                    }}
                    className="block w-full rounded-lg px-2 py-1.5 text-left text-sm text-neutral-700 hover:bg-neutral-100"
                  >
                    {it}
                  </button>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <p className="mt-4 text-xs text-neutral-500">{picked ? '已选：' + picked : '悬停或点击“产品”展开巨型菜单'}</p>
    </div>
  );
}
