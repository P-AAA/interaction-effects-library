import { useState } from 'react';
import type { MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Ripple = { id: number; x: number; y: number };

/**
 * 卡片涟漪
 * 点击卡片任意位置，以点击点为圆心扩出一圈涟漪：
 * 圆环在 0.6s 内由 scale 0 放大到 3.5、透明度由 0.4 淡到 0 后移除
 */
export default function CardRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const addRipple = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setRipples((list) => [...list, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    window.setTimeout(() => setRipples((list) => list.filter((p) => p.id !== id)), 650);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div onClick={addRipple} className="relative w-64 cursor-pointer select-none overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <p className="text-2xl text-sky-500">◉</p>
        <p className="mt-2 font-semibold">卡片涟漪</p>
        <p className="relative z-10 mt-1 text-xs leading-5 text-neutral-500">点击卡片任意位置，涟漪从点击点扩散开，0.6s 后消失。</p>
        <AnimatePresence>
          {ripples.map((p) => (
            <motion.span
              key={p.id}
              initial={{ scale: 0, opacity: 0.4 }}
              animate={{ scale: 3.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="pointer-events-none absolute h-16 w-16 rounded-full border-2 border-sky-400"
              style={{ left: p.x - 32, top: p.y - 32 }}
            />
          ))}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-400">已产生 {ripples.length} 圈涟漪（进行中）</p>
    </div>
  );
}
