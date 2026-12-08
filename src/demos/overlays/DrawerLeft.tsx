import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 左侧抽屉
 * 点击后 300ms 内从左侧滑入，遮罩淡入 40% 黑；
 * 向左拖拽超过 80px 或速度超过 500px/s 时松手关闭
 */
export default function DrawerLeft() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开左侧抽屉
        </button>
        <p className="text-xs text-neutral-500">左滑入 · 可向左拖拽关闭</p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="absolute bottom-0 left-0 top-0 w-52 bg-white shadow-2xl"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.velocity.x < -500 || info.offset.x < -80) setOpen(false);
              }}
            >
              <div className="flex items-center justify-between border-b border-neutral-100 p-4">
                <p className="text-sm font-semibold">菜单</p>
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                >
                  ✕
                </button>
              </div>
              <ul className="space-y-1 p-3">
                {['首页', '发现', '收藏', '设置'].map((item) => (
                  <li
                    key={item}
                    className="cursor-pointer rounded-lg px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="px-4 text-[11px] text-neutral-400">向左拖动抽屉也可关闭</p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
