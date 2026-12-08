import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 弹出菜单
 * 点击按钮，菜单 180ms 内从 scale(0.95) + 下移 4px 放大淡入，
 * 菜单项依次错开 20ms 滑入；点击外部或选中后关闭
 */
const ITEMS = [
  { label: '编辑', mark: '✎' },
  { label: '复制', mark: '⧉' },
  { label: '置顶', mark: '↑' },
  { label: '删除', mark: '✕' },
];

export default function PopoverMenu() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open ]);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div ref={ref} className="relative">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          操作菜单 ▾
        </button>
        <AnimatePresence>
          {open && (
            <motion.ul
              className="absolute left-0 top-full z-10 mt-2 w-40 origin-top overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-xl"
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -2 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {ITEMS.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 + i * 0.02, duration: 0.15 }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setPicked(item.label);
                      setOpen(false);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-neutral-700 hover:bg-neutral-100"
                  >
                    <span className="w-4 text-center text-neutral-400">{item.mark}</span>
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <p className="absolute bottom-3 text-xs text-neutral-400">
        {picked ? '你选择了：「' + picked + '」' : '点击按钮弹出菜单，点外部关闭'}
      </p>
    </div>
  );
}
