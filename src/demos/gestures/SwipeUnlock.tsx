import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 滑动解锁：把滑块拖到最右端解锁，进度条跟随填充
 */
export default function SwipeUnlock() {
  const [unlocked, setUnlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className={`relative h-14 w-full max-w-xs overflow-hidden rounded-full ${unlocked ? 'bg-emerald-500' : 'bg-neutral-200'}`}>
        <div className="absolute inset-y-0 left-0 bg-emerald-400/60 transition-all" style={{ width: `${progress}%` }} />
        <span className="absolute inset-0 grid place-items-center text-xs font-semibold text-neutral-500">
          {unlocked ? '✓ 已解锁' : '向右滑动解锁'}
        </span>
        {!unlocked && (
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 256 }}
            dragElastic={0.05}
            dragMomentum={false}
            onDrag={(_e, info) => setProgress(Math.min(100, Math.max(0, (info.offset.x / 264) * 100)))}
            onDragEnd={(_e, info) => {
              if (info.offset.x > 220) setUnlocked(true);
              else setProgress(0);
            }}
            animate={{ x: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            whileDrag={{ scale: 1.08 }}
            className="absolute left-1 top-1 z-10 grid h-12 w-12 cursor-grab place-items-center rounded-full bg-white text-lg text-neutral-700 shadow-md active:cursor-grabbing"
          >
            →
          </motion.div>
        )}
      </div>
      {unlocked && (
        <button
          type="button"
          onClick={() => { setUnlocked(false); setProgress(0); }}
          className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white"
        >
          重新上锁
        </button>
      )}
      <p className="text-xs text-neutral-500">滑块拖到最右端解锁 · 未到端点松手弹回</p>
    </div>
  );
}
