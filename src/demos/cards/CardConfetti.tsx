import { useState } from 'react';
import { motion } from 'framer-motion';

type Piece = { id: number; x: number; color: string; rotate: number; delay: number };
const COLORS = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6'];

/**
 * 卡片撒花
 * 点击卡片时从顶部中央喷出 24 片彩纸：彩纸在 0.9s 内下落 120px、
 * 旋转 360° 并淡出，落点左右随机散布
 */
export default function CardConfetti() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [count, setCount] = useState(0);

  const burst = () => {
    const id = Date.now();
    const next = Array.from({ length: 24 }, (_, i) => ({
      id: id + i,
      x: (Math.random() - 0.5) * 180,
      color: COLORS[i % COLORS.length],
      rotate: Math.random() * 360,
      delay: Math.random() * 0.15,
    }));
    setPieces(next);
    setCount((c) => c + 1);
    window.setTimeout(() => setPieces([]), 1200);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div onClick={burst} className="relative w-64 cursor-pointer select-none overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <p className="text-2xl text-amber-500">✦</p>
        <p className="mt-2 font-semibold">卡片撒花</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">点击卡片庆祝一下：24 片彩纸从顶部喷出、旋转着落下。</p>
        {pieces.map((p) => (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x: p.x, y: 120, opacity: 0, rotate: p.rotate }}
            transition={{ duration: 0.9, delay: p.delay, ease: 'easeIn' }}
            className="pointer-events-none absolute left-1/2 top-6 h-2 w-3 rounded-[2px]"
            style={{ background: p.color }}
          />
        ))}
      </div>
      <p className="text-xs text-neutral-400">已撒花 {count} 次</p>
    </div>
  );
}
