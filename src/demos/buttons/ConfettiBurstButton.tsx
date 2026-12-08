import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

type Piece = { id: number; a: number; d: number; c: string; s: number; r: number };

/**
 * 彩带喷发按钮
 * 点击时 14 片彩带沿放射方向飞出 52–92px，0.9s 内旋转淡出
 */
export default function ConfettiBurstButton() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const idRef = useRef(0);
  const burst = () => {
    const id = ++idRef.current;
    setPieces(
      Array.from({ length: 14 }, (_, i) => ({
        id: id * 100 + i,
        a: (i / 14) * Math.PI * 2 + Math.random() * 0.4,
        d: 52 + Math.random() * 40,
        c: COLORS[i % COLORS.length],
        s: 6 + Math.random() * 5,
        r: Math.random() * 360,
      })),
    );
    window.setTimeout(() => setPieces([]), 950);
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={burst}
        whileTap={{ scale: 0.9 }}
        className="relative rounded-2xl bg-amber-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-500/30 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        点击喷彩带
        {pieces.map((p) => (
          <motion.span
            key={p.id}
            className="pointer-events-none absolute left-1/2 top-1/2 block"
            style={{
              width: p.s,
              height: p.s * 0.6,
              background: p.c,
              marginLeft: -p.s / 2,
              marginTop: -p.s * 0.3,
            }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: Math.cos(p.a) * p.d,
              y: Math.sin(p.a) * p.d + 28,
              opacity: 0,
              rotate: p.r + 360,
            }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        ))}
      </motion.button>
      <p className="text-xs text-neutral-500">点击 14 片彩带沿放射方向飞出 52–92px，0.9s 内旋转淡出</p>
    </div>
  );
}
