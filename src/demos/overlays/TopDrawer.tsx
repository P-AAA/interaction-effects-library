import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 顶部抽屉
 * 点击后面板 280ms 内从顶部滑下，遮罩同步淡入；
 * 向上拖拽超过 60px 或速度超过 500px/s 即关闭
 */
export default function TopDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full items-center justify-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开顶部抽屉
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute inset-x-0 top-0 rounded-b-2xl bg-white p-4 shadow-2xl"
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.velocity.y < -500 || info.offset.y < -60) setOpen(false);
              }}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">通知与公告</p>
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-100"
                >
                  ✕
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                本周新增 37 个覆盖层动效案例，案例库总数达到 137 个。向上拖动面板也可关闭。
              </p>
              <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-neutral-200" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
