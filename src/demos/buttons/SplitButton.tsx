import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const OPTIONS = ['新建文档', '新建文件夹', '从模板创建', '导入文件'];

/**
 * 分段按钮
 * 左侧主按钮执行默认动作，右侧箭头点击展开菜单，菜单 0.18s 淡入下滑
 */
export default function SplitButton() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('新建文档');
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open ]);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={wrapRef} className="relative flex">
        <button
          type="button"
          onClick={() => setLast('新建文档')}
          className="rounded-l-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 outline-none transition-colors hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          ＋ 新建
        </button>
        <button
          type="button"
          aria-expanded={open}
          aria-label="展开更多新建选项"
          onClick={() => setOpen((o) => !o)}
          className="rounded-r-xl border-l border-white/30 bg-indigo-600 px-3 py-2.5 text-sm text-white shadow-lg shadow-indigo-600/25 outline-none transition-colors hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="inline-block">
            ▾
          </motion.span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute right-0 top-full z-20 mt-2 w-44 origin-top overflow-hidden rounded-xl bg-white py-1 shadow-xl ring-1 ring-neutral-200"
            >
              {OPTIONS.map((opt) => (
                <li key={opt}>
                  <button
                    type="button"
                    onClick={() => { setLast(opt); setOpen(false); }}
                    className="w-full px-4 py-2 text-left text-sm text-neutral-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {opt}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">上次选择：{last} · 菜单 0.18s 淡入下滑</p>
    </div>
  );
}
