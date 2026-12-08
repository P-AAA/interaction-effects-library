import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 变形弹窗
 * 点击底部小胶囊，弹窗以 spring 从胶囊位置放大变形展开；
 * 关闭时缩回胶囊原位，宽高从 64×40 变到 240×180
 */
export default function MorphModal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full items-end justify-center pb-6">
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          whileTap={{ scale: 0.94 }}
        >
          ＋ 新建
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute bottom-6 left-1/2 w-60 origin-bottom rounded-2xl bg-white p-4 shadow-2xl"
              initial={{ opacity: 0, scale: 0.3, x: '-50%', y: 40 }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: 0 }}
              exit={{ opacity: 0, scale: 0.3, x: '-50%', y: 40 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-semibold">快速新建</p>
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-100"
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 space-y-1.5">
                {['新建文档', '新建文件夹', '从模板创建'].map((t, i) => (
                  <motion.button
                    key={t}
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.04 }}
                    onClick={() => setOpen(false)}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-neutral-600 hover:bg-neutral-100"
                  >
                    {t}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
