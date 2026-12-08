import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 搜索覆盖层
 * 点击搜索框后全屏覆盖层 240ms 淡入，输入框自动聚焦；
 * 输入关键词实时过滤结果列表，点结果或 ✕ 关闭
 */
export default function SearchOverlay() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const all = ['弹窗缩放进入', '底部抽屉半屏停留', '图片灯箱', '通知堆叠', '可拖拽弹窗', '气泡提示', '右侧抽屉', '视频灯箱'];
  const results = all.filter((t) => t.includes(q));

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full items-center justify-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-56 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-400 shadow-sm"
        >
          <span>⌕</span> 搜索动效案例…
          <kbd className="ml-auto rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute inset-0 bg-white/95 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-2 border-b border-neutral-200 pb-3">
                <span className="text-neutral-400">⌕</span>
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="输入关键词搜索…"
                  className="flex-1 text-sm outline-none placeholder:text-neutral-400"
                />
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-100"
                >
                  ✕
                </button>
              </div>
              <div className="mt-2">
                {results.length === 0 && <p className="py-4 text-center text-xs text-neutral-400">没有找到「{q}」相关案例</p>}
                {results.map((r, i) => (
                  <motion.button
                    key={r}
                    type="button"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.03 }}
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-neutral-600 hover:bg-neutral-100"
                  >
                    <span className="text-neutral-300">▸</span> {r}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
