import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 操作菜单
 * 点击按钮后菜单在下方 180ms 内从 scale(0.95) 放大淡入，
 * 菜单项各错开 25ms 从左侧滑入；选中一项后显示已执行反馈
 */
export default function ActionMenu() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('');
  const items = [
    { icon: '✎', label: '编辑文档' },
    { icon: '⧉', label: '创建副本' },
    { icon: '↗', label: '导出 PDF' },
    { icon: '✕', label: '移到回收站' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            更多操作 ▾
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                className="absolute left-0 top-full z-10 mt-2 w-44 origin-top rounded-xl border border-neutral-200 bg-white p-1 shadow-xl"
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -4 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {items.map((it, i) => (
                  <motion.button
                    key={it.label}
                    type="button"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 + i * 0.025 }}
                    onClick={() => {
                      setLast(it.label);
                      setOpen(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-neutral-600 hover:bg-neutral-100"
                  >
                    <span className="w-4 text-center">{it.icon}</span>
                    {it.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="text-xs text-neutral-500">{last ? '已执行：' + last : '点击按钮展开操作菜单'}</p>
      </div>
    </div>
  );
}
