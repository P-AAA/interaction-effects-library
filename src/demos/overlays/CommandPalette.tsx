import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 命令面板
 * 点击后面板从 scale(0.96) + 下移 8px 弹出并自动聚焦输入；
 * 输入过滤命令列表，点选一项后显示已执行反馈
 */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [last, setLast] = useState('');
  const commands = [
    { key: '⌘ N', label: '新建文档' },
    { key: '⌘ S', label: '保存当前文件' },
    { key: '⌘ P', label: '快速打开文件' },
    { key: '⌘ ,', label: '打开设置' },
    { key: '⌘ ⇧ K', label: '清空缓存' },
  ];
  const list = commands.filter((c) => c.label.includes(q));

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开命令面板 ⌘K
        </button>
        <p className="text-xs text-neutral-500">{last ? '已执行：' + last : '输入关键词过滤命令'}</p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute left-1/2 top-8 w-72 overflow-hidden rounded-2xl bg-white shadow-2xl"
              initial={{ opacity: 0, scale: 0.96, x: '-50%', y: 8 }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: 0 }}
              exit={{ opacity: 0, scale: 0.96, x: '-50%', y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-2 border-b border-neutral-100 px-3 py-2.5">
                <span className="text-neutral-400">⌕</span>
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="输入命令…"
                  className="flex-1 text-sm outline-none placeholder:text-neutral-400"
                />
                <kbd className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[10px] text-neutral-400">ESC</kbd>
              </div>
              <div className="max-h-44 overflow-auto p-1.5">
                {list.length === 0 && <p className="py-3 text-center text-xs text-neutral-400">无匹配命令</p>}
                {list.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => {
                      setLast(c.label);
                      setOpen(false);
                      setQ('');
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm text-neutral-600 hover:bg-neutral-100"
                  >
                    {c.label}
                    <kbd className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[10px] text-neutral-400">{c.key}</kbd>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
