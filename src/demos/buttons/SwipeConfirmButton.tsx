import { useState } from 'react';
import { motion } from 'framer-motion';
export default function SwipeConfirmButton() {
  const [x, setX] = useState(0);
  const [done, setDone] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex flex-col items-center gap-2">
        <div className="relative h-12 w-64 overflow-hidden rounded-2xl bg-neutral-200">
          <motion.span className="absolute inset-y-0 left-0 block bg-sky-500" animate={{ width: done ? '100%' : x + 48 }} transition={{ duration: 0.05 }} />
          <span className="absolute inset-0 z-10 flex items-center justify-center text-sm font-medium text-neutral-700">{done ? '✓ 已确认付款' : '滑动确认付款 →'}</span>
          {!done && (
            <motion.div drag="x" dragConstraints={{ left: 0, right: 208 }} dragElastic={0} onDrag={(_e, info) => setX(info.offset.x)} onDragEnd={(_e, info) => { if (info.offset.x > 150) { setDone(true); } else { setX(0); } }} whileTap={{ scale: 1.05 }} className="relative z-20 flex h-12 w-12 cursor-grab items-center justify-center rounded-2xl bg-white text-lg text-sky-600 shadow-md active:cursor-grabbing">→</motion.div>
          )}
        </div>
        {done && <button type="button" onClick={() => { setDone(false); setX(0); }} className="text-xs text-sky-600 underline">重置</button>}
      </div>
      <p className="text-xs text-neutral-500">拖动滑块，蓝色填充跟随，超过 150px 确认付款</p>
    </div>
  );
}
