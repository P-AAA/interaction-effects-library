import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 卡片抛掷
 * 拖动卡片后松手：松手速度超过 500px/s 时卡片沿速度方向飞出（x ±420px、
 * 旋转 ±20°、透明度 0，0.3s），随后一张新卡从原位淡入；速度不足则弹回
 */
export default function CardToss() {
  const [thrown, setThrown] = useState(false);
  const [dir, setDir] = useState(1);
  const [n, setN] = useState(1);

  const reset = () => {
    setN((v) => v + 1);
    setThrown(false);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-44 w-64 items-center justify-center overflow-hidden">
        <AnimatePresence>
          {!thrown && (
            <motion.div
              key={n}
              drag
              dragConstraints={{ left: -40, right: 40, top: -20, bottom: 20 }}
              dragElastic={0.5}
              onDragEnd={(_e, info) => {
                if (Math.abs(info.velocity.x) > 500 || Math.abs(info.offset.x) > 140) {
                  setDir(info.offset.x >= 0 ? 1 : -1);
                  setThrown(true);
                }
              }}
              exit={{ x: dir * 420, rotate: dir * 20, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeIn' }}
              whileDrag={{ scale: 1.05, rotate: 4 }}
              className="w-64 cursor-grab rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)] active:cursor-grabbing"
            >
              <p className="text-2xl text-violet-500">✈</p>
              <p className="mt-2 font-semibold">卡片抛掷 · 第 {n} 张</p>
              <p className="mt-1 text-xs leading-5 text-neutral-500">用力向左右一甩，卡片会飞出去；轻轻拖动则弹回原位。</p>
            </motion.div>
          )}
        </AnimatePresence>
        {thrown && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="w-64 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-5 text-center">
            <p className="text-sm text-neutral-500">第 {n} 张卡片已飞走</p>
            <button type="button" onClick={reset} className="mt-3 rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white">再拿一张 →</button>
          </motion.div>
        )}
      </div>
      <p className="text-xs text-neutral-400">甩出阈值：速度 &gt; 500px/s 或位移 &gt; 140px</p>
    </div>
  );
}
