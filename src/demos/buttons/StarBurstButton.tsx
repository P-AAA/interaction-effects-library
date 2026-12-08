import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
export default function StarBurstButton() {
  const [parts, setParts] = useState<{ id: number; a: number; d: number }[]>([]);
  const idRef = useRef(0);
  const burst = () => { const id = ++idRef.current; const ps = Array.from({ length: 8 }, (_, i) => ({ id: id * 100 + i, a: (i / 8) * Math.PI * 2, d: 46 + Math.random() * 22 })); setParts(ps); window.setTimeout(() => setParts([]), 700); };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex items-center gap-2">
        <motion.button type="button" onClick={burst} whileTap={{ scale: 0.88 }} className="relative flex h-12 w-12 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-2xl text-amber-500 shadow-sm">
          ★
          {parts.map((pt) => (
            <motion.span key={pt.id} className="pointer-events-none absolute left-1/2 top-1/2 block text-sm text-amber-400" initial={{ x: '-50%', y: '-50%', opacity: 1, scale: 1 }} animate={{ x: Math.cos(pt.a) * pt.d - 7, y: Math.sin(pt.a) * pt.d - 7, opacity: 0, scale: 0.4 }} transition={{ duration: 0.65, ease: 'easeOut' }}>★</motion.span>
          ))}
        </motion.button>
        <span className="text-sm text-neutral-600">点击星星看爆发</span>
      </div>
      <p className="text-xs text-neutral-500">点击 8 颗小星星沿放射方向飞出 46–68px 后淡出</p>
    </div>
  );
}
