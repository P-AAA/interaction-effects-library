import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 卡片划走关闭
 * 左右拖动卡片：拖动时卡片跟随手指并微微倾斜；
 * 松手时位移超过 100px 则在 0.25s 内沿该方向飞出关闭，否则弹簧弹回原位
 */
export default function CardDismiss() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-44 w-64 items-center justify-center overflow-hidden">
        <AnimatePresence>
          {!dismissed && (
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.8}
              onDragEnd={(_e, info) => {
                if (Math.abs(info.offset.x) > 100) setDismissed(true);
              }}
              exit={{ x: 320, opacity: 0, rotate: 12 }}
              transition={{ duration: 0.25, ease: 'easeIn' }}
              whileDrag={{ scale: 1.03, rotate: 3 }}
              className="w-64 cursor-grab rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)] active:cursor-grabbing"
            >
              <p className="text-2xl text-sky-500">✉</p>
              <p className="mt-2 font-semibold">新消息提醒</p>
              <p className="mt-1 text-xs leading-5 text-neutral-500">左右拖动我：拖过 100px 松手就飞走关闭，拖得少会弹回来。</p>
            </motion.div>
          )}
        </AnimatePresence>
        {dismissed && <p className="text-sm text-neutral-400">卡片已关闭</p>}
      </div>
      {dismissed && (
        <button type="button" onClick={() => setDismissed(false)} className="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs hover:bg-neutral-50">
          ↺ 恢复卡片
        </button>
      )}
    </div>
  );
}
