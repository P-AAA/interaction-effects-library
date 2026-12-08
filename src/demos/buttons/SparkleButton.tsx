import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
export default function SparkleButton() {
  const [sp, setSp] = useState<{ id: number; x: number; y: number; s: number }[]>([]);
  const idRef = useRef(0);
  const go = () => { const id = ++idRef.current; const arr = Array.from({ length: 6 }, (_, i) => ({ id: id * 100 + i, x: 8 + Math.random() * 84, y: 8 + Math.random() * 70, s: 10 + Math.random() * 10 })); setSp(arr); window.setTimeout(() => setSp([]), 900); };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onClick={go} whileTap={{ scale: 0.96 }} className="relative overflow-visible rounded-2xl bg-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25">
        点亮星光
        {sp.map((s) => (
          <motion.span key={s.id} className="pointer-events-none absolute text-amber-300" style={{ left: s.x + '%', top: s.y + '%', fontSize: s.s }} initial={{ scale: 0, opacity: 1, rotate: 0 }} animate={{ scale: [0, 1.2, 0], opacity: [1, 1, 0], rotate: 90 }} transition={{ duration: 0.9, ease: 'easeOut' }}>✦</motion.span>
        ))}
      </motion.button>
      <p className="text-xs text-neutral-500">点击 6 颗星光在按钮上随机位置闪烁 0.9s</p>
    </div>
  );
}
