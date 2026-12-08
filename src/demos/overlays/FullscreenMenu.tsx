import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 全屏菜单
 * 点击汉堡图标后深色全屏菜单 280ms 淡入，导航链接从下方 24px
 * 依次错开 60ms 上浮入场；点链接后菜单关闭
 */
export default function FullscreenMenu() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState('首页');
  const links = ['首页', '案例库', '收藏夹', '关于我们', '联系方式'];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="打开菜单"
          className="grid h-11 w-11 place-items-center rounded-xl border border-neutral-200 bg-white text-lg shadow-sm"
        >
          ☰
        </button>
        <p className="text-xs text-neutral-500">{page === '首页' ? '点击汉堡图标打开全屏菜单' : '当前页面：' + page}</p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute inset-0 z-10 bg-neutral-900"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <button
              type="button"
              aria-label="关闭菜单"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white"
            >
              ✕
            </button>
            <div className="flex h-full flex-col items-start justify-center gap-1 px-10">
              {links.map((l, i) => (
                <motion.button
                  key={l}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    setPage(l);
                    setOpen(false);
                  }}
                  className="py-1.5 text-left text-2xl font-semibold text-white/90 hover:text-white"
                >
                  {l}
                </motion.button>
              ))}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="mt-6 text-xs text-white/40"
              >
                交互设计案例库 · 137 个效果
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
