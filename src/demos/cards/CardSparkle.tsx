import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SPARKS = [
  { x: 12, y: 18, d: 0 },
  { x: 78, y: 10, d: 0.15 },
  { x: 88, y: 46, d: 0.3 },
  { x: 60, y: 72, d: 0.45 },
  { x: 22, y: 66, d: 0.6 },
  { x: 45, y: 30, d: 0.75 },
];

/**
 * 卡片星光闪烁
 * 悬停时卡片表面 6 颗星星依次亮起：每颗在 0.5s 内由 scale 0、透明度 0
 * 放大到 scale 1 再淡出，依次延迟 0.15s，移出后星星消失
 */
export default function CardSparkle() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full items-center justify-center">
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="relative w-64 cursor-pointer overflow-hidden rounded-2xl bg-neutral-900 p-5 text-white shadow-[0_8px_20px_rgba(0,0,0,0.25)]"
      >
        <p className="text-2xl text-amber-300">✦</p>
        <p className="mt-2 font-semibold">卡片星光闪烁</p>
        <p className="mt-1 text-xs leading-5 text-neutral-400">悬停时 6 颗星星在卡片表面依次亮起闪烁，移出后消失。</p>
        <AnimatePresence>
          {hover && SPARKS.map((s) => (
            <motion.span
              key={s.x + '-' + s.y}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1, 0.4, 1, 0], opacity: [0, 1, 0.6, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, delay: s.d }}
              className="pointer-events-none absolute text-sm text-amber-300"
              style={{ left: s.x + '%', top: s.y + '%' }}
            >
              ✦
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
