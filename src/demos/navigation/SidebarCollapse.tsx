import { useState } from 'react';
import { motion } from 'framer-motion';

const ITEMS = [
  { glyph: '⌂', label: '首页' },
  { glyph: '▦', label: '工作台' },
  { glyph: '✎', label: '草稿' },
  { glyph: '⚙', label: '设置' },
];

/**
 * 侧边栏折叠
 * 点击折叠按钮，宽度在 280ms 内以 ease-in-out 从 176px 收至 60px，
 * 文字淡出只留图标；再点展开
 */
export default function SidebarCollapse() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full items-stretch justify-center gap-3 py-4">
      <motion.aside
        animate={{ width: open ? 176 : 60 }}
        transition={{ duration: 0.28, ease: 'easeInOut' }}
        className="flex flex-col overflow-hidden rounded-2xl bg-neutral-900 py-3 text-white shadow-lg"
      >
        <div className="flex items-center gap-2 px-3 pb-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-sm">
            ✦
          </span>
          {open && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="whitespace-nowrap text-sm font-semibold"
            >
              效果库
            </motion.span>
          )}
        </div>
        {ITEMS.map((it, i) => (
          <button
            key={it.label}
            type="button"
            onClick={() => setActive(i)}
            className={
              'mx-2 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ' +
              (active === i ? 'bg-white/15 text-white' : 'text-white/60 hover:bg-white/10')
            }
          >
            <span className="w-5 shrink-0 text-center">{it.glyph}</span>
            {open && <span className="whitespace-nowrap">{it.label}</span>}
          </button>
        ))}
      </motion.aside>
      <div className="flex flex-col items-start justify-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg bg-neutral-900 px-3 py-2 text-xs font-medium text-white shadow transition hover:bg-neutral-700"
        >
          {open ? '◀ 折叠侧栏' : '▶ 展开侧栏'}
        </button>
        <p className="w-32 text-xs leading-relaxed text-neutral-500">
          当前：{ITEMS[active].label} · 宽度 {open ? '176px' : '60px'}
        </p>
      </div>
    </div>
  );
}
