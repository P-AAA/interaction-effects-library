import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 快速预览弹窗
 * 点击商品卡后预览弹窗 220ms 内从 scale(0.94) 弹出；
 * 尺码可选，点「加入购物车」后按钮 1.2 秒变为已加入态
 */
export default function QuickViewModal() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState('M');
  const [added, setAdded] = useState(false);

  const add = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-44 overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left shadow-sm"
        >
          <div className="grid h-24 place-items-center bg-gradient-to-br from-sky-200 to-indigo-200 text-2xl">◈</div>
          <div className="p-3">
            <p className="text-sm font-medium">简约针织衫</p>
            <p className="mt-0.5 text-xs text-neutral-400">¥299 · 点击快速预览</p>
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 w-64 overflow-hidden rounded-2xl bg-white shadow-2xl"
              initial={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative grid h-28 place-items-center bg-gradient-to-br from-sky-200 to-indigo-200 text-3xl">
                ◈
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={() => setOpen(false)}
                  className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-xs text-neutral-600"
                >
                  ✕
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-semibold">简约针织衫</p>
                  <p className="text-sm font-bold">¥299</p>
                </div>
                <p className="mt-1 text-[11px] text-neutral-400">柔软羊毛混纺 · 4.9 分（2.3k 评价）</p>
                <p className="mt-3 text-[11px] font-medium text-neutral-500">尺码</p>
                <div className="mt-1.5 flex gap-1.5">
                  {['S', 'M', 'L', 'XL'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={
                        'h-8 w-10 rounded-lg border text-xs font-medium ' +
                        (size === s ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200 text-neutral-600')
                      }
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={add}
                  className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
                >
                  {added ? '✓ 已加入购物车' : '加入购物车（' + size + ' 码）'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
