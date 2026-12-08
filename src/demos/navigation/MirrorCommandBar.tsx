import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS = [
  { key: '新建文档', hint: '⌘ N' },
  { key: '搜索文件', hint: '⌘ P' },
  { key: '切换主题', hint: '⌘ T' },
  { key: '打开设置', hint: '⌘ ,' },
];

/**
 * 镜面命令栏
 * 点击唤起：面板从 scale(0.96) + opacity(0) 以 180ms ease-out 展开，
 * 玻璃镜面背景；输入可过滤命令，Esc 或点击遮罩关闭
 */
export default function MirrorCommandBar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const list = ITEMS.filter((it) => it.key.includes(q));
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-sky-100 via-white to-violet-100">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white/80 px-4 py-2.5 text-sm text-neutral-600 shadow-md backdrop-blur transition hover:shadow-lg"
      >
        <span>⌘</span> 输入命令…
        <kbd className="rounded-md border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[11px] text-neutral-500">
          ⌘ K
        </kbd>
      </button>
      <p className="text-xs text-neutral-500">点击唤起镜面命令面板</p>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 z-10 flex items-start justify-center bg-black/20 pt-6 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="w-72 overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-2xl backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
                placeholder="输入命令…"
                className="w-full border-b border-white/60 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-neutral-400"
              />
              {list.map((it) => (
                <button
                  key={it.key}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-white/70"
                >
                  {it.key}
                  <span className="text-xs text-neutral-400">{it.hint}</span>
                </button>
              ))}
              {list.length === 0 && (
                <p className="px-4 py-3 text-sm text-neutral-400">没有匹配的命令</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
