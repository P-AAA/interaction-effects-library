import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 信息浮层
 * 点击 ⓘ 后信息卡 180ms 内从下方 6px 上浮出现，带标题、说明
 * 与链接；再点一次或点外部空白处关闭
 */
export default function InfoPopover() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3" onClick={() => setOpen(false)}>
        <p className="flex items-center gap-2 text-sm text-neutral-700">
          会员价格按月结算
          <span className="relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="查看说明"
              onClick={() => setOpen((v) => !v)}
              className="grid h-5 w-5 place-items-center rounded-full border border-neutral-300 text-[11px] text-neutral-500 hover:border-neutral-900 hover:text-neutral-900"
            >
              ⓘ
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  className="absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-xl border border-neutral-200 bg-white p-3 text-left shadow-xl"
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-xs font-semibold text-neutral-800">计费说明</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
                    会员按自然月计费，每月 1 日自动续费；年付可享 8 折，随时可在设置中取消。
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="mt-2 text-[11px] font-medium text-sky-600"
                  >
                    查看完整价格 →
                  </button>
                  <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        </p>
        <p className="text-xs text-neutral-500">点击 ⓘ 查看计费说明浮层</p>
      </div>
    </div>
  );
}
