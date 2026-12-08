import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 滑动确认：把滑块拖到最右端确认操作，进度条跟随填充
 */
export default function SwipeToConfirm() {
  const [confirmed, setConfirmed] = useState(false);
  const [progress, setProgress] = useState(0);

  const reset = () => { setConfirmed(false); setProgress(0); };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="w-full max-w-xs rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-200">
        <p className="text-sm font-semibold text-neutral-800">确认支付 ¥128.00</p>
        <p className="mt-0.5 text-xs text-neutral-400">滑动到最右端完成确认</p>
        <div className={`relative mt-3 h-12 overflow-hidden rounded-full ${confirmed ? 'bg-emerald-500' : 'bg-neutral-200'}`}>
          <div className="absolute inset-y-0 left-0 bg-emerald-400/60" style={{ width: `${progress}%` }} />
          <span className="absolute inset-0 grid place-items-center text-xs font-semibold text-neutral-500">
            {confirmed ? '✓ 已确认支付' : '滑动确认'}
          </span>
          {!confirmed && (
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 260 }}
              dragElastic={0.05}
              dragMomentum={false}
              onDrag={(_e, info) => setProgress(Math.min(100, Math.max(0, (info.offset.x / 272) * 100)))}
              onDragEnd={(_e, info) => {
                if (info.offset.x > 230) { setConfirmed(true); setProgress(100); }
                else setProgress(0);
              }}
              animate={{ x: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              whileDrag={{ scale: 1.08 }}
              className="absolute left-1 top-1 z-10 grid h-10 w-10 cursor-grab place-items-center rounded-full bg-white text-base text-neutral-700 shadow-md active:cursor-grabbing"
            >
              →
            </motion.div>
          )}
        </div>
      </div>
      {confirmed && (
        <button type="button" onClick={reset} className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white">
          重新发起
        </button>
      )}
      <p className="text-xs text-neutral-500">未滑到端点松手弹回 · 防止误触确认</p>
    </div>
  );
}
