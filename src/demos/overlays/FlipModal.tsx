import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 翻转弹窗
 * 弹窗弹入后点「查看详情」，卡片 500ms 内绕 Y 轴翻转 180° 显示背面；
 * 再点一次翻回正面，带 3D 透视
 */
export default function FlipModal() {
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setFlipped(false);
            setOpen(true);
          }}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开翻转弹窗
        </button>
        <p className="text-xs text-neutral-500">弹窗内卡片可 3D 翻转查看背面</p>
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
              className="absolute left-1/2 top-1/2 w-60 [perspective:800px]"
              initial={{ opacity: 0, scale: 0.92, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="relative h-44 [transform-style:preserve-3d]"
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="absolute inset-0 rounded-2xl bg-white p-4 shadow-2xl [backface-visibility:hidden]">
                  <p className="text-sm font-semibold">年度会员</p>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                    解锁全部 137 个动效案例的高清演示与代码片段。
                  </p>
                  <button
                    type="button"
                    onClick={() => setFlipped(true)}
                    className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
                  >
                    查看详情 →
                  </button>
                </div>
                <div className="absolute inset-0 rounded-2xl bg-neutral-900 p-4 text-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <p className="text-sm font-semibold">会员权益</p>
                  <ul className="mt-2 space-y-1.5 text-xs text-white/70">
                    <li>✓ 全部案例代码下载</li>
                    <li>✓ 每周新增案例推送</li>
                    <li>✓ 专属动效咨询通道</li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => setFlipped(false)}
                    className="mt-4 w-full rounded-lg bg-white py-2 text-xs font-medium text-neutral-900"
                  >
                    ← 返回
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
