import { useState } from 'react';
import { motion } from 'framer-motion';
export default function SlideUnlockButton() {
  const [unlocked, setUnlocked] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex flex-col items-center gap-2">
        <div className="relative h-12 w-64 overflow-hidden rounded-full bg-neutral-200">
          <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-neutral-500">{unlocked ? '✓ 已解锁' : '向右滑动解锁 →'}</span>
          {!unlocked && (
            <motion.div drag="x" dragConstraints={{ left: 0, right: 192 }} dragElastic={0} onDragEnd={(_e, info) => { if (info.offset.x > 120) setUnlocked(true); }} whileTap={{ scale: 1.05 }} className="relative z-10 flex h-12 w-12 cursor-grab items-center justify-center rounded-full bg-emerald-500 text-lg text-white shadow-md active:cursor-grabbing">→</motion.div>
          )}
        </div>
        {unlocked && <button type="button" onClick={() => setUnlocked(false)} className="text-xs text-sky-600 underline">重新上锁</button>}
      </div>
      <p className="text-xs text-neutral-500">拖动滑块超过 120px 即解锁，松开不足则回弹</p>
    </div>
  );
}
