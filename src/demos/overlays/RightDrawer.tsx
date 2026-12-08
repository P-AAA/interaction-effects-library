import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 右侧抽屉
 * 点击 300ms 内从右侧滑入，遮罩同步淡入；向右拖拽超过 80px
 * 或速度超过 500px/s 即关闭，否则弹回原位
 */
export default function RightDrawer() {
  const [open, setOpen] = useState(false);
  const items = ['我的订单', '收货地址', '优惠券', '客服中心', '设置'];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full items-center justify-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开右侧抽屉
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
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute bottom-0 right-0 top-0 w-52 bg-white shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.velocity.x > 500 || info.offset.x > 80) setOpen(false);
              }}
            >
              <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
                <p className="text-sm font-semibold">个人中心</p>
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-100"
                >
                  ✕
                </button>
              </div>
              <ul className="p-2">
                {items.map((it) => (
                  <li
                    key={it}
                    className="cursor-pointer rounded-lg px-3 py-2.5 text-sm text-neutral-600 hover:bg-neutral-100"
                  >
                    {it}
                  </li>
                ))}
              </ul>
              <p className="px-4 text-[11px] text-neutral-400">向右拖动抽屉也可关闭</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
