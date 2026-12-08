import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 底部抽屉半屏停留
 * 点击 320ms 内上滑到半屏（50%）；拖拽把手后松手，按位置与速度吸附到
 * 半屏 / 全屏（92%）/ 关闭三档；下滑速度超过 600px/s 直接关闭；遮罩同步淡入 40% 黑
 */
export default function BottomDrawer() {
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full items-center justify-center">
        <button
          type="button"
          onClick={() => {
            setFull(false);
            setOpen(true);
          }}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开抽屉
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
              transition={{ duration: 0.32 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute inset-x-0 bottom-0 overflow-hidden rounded-t-2xl bg-white shadow-2xl"
              initial={{ y: '100%' }}
              animate={{ y: 0, height: full ? '92%' : '50%' }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.velocity.y > 600 || info.offset.y > 90) setOpen(false);
                else if (info.offset.y < -90) setFull(true);
                else setFull(false);
              }}
            >
              <div className="mx-auto mt-2 h-1.5 w-10 cursor-grab rounded-full bg-neutral-300 active:cursor-grabbing" />
              <div className="p-4">
                <p className="text-sm font-semibold">底部抽屉</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                  拖住把手上下滑：向上到全屏，向下关闭；松手自动吸附半屏 / 全屏 / 关闭。
                </p>
                <div className="mt-3 space-y-2">
                  <div className="h-2 rounded bg-neutral-100" />
                  <div className="h-2 w-4/5 rounded bg-neutral-100" />
                  <div className="h-2 w-3/5 rounded bg-neutral-100" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
