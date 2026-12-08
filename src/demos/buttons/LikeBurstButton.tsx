import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Particle = { id: number; angle: number; dist: number; size: number };

/**
 * 点赞粒子爆发
 * 点击爱心放大到 1.4 再回弹，同时 8 颗粒子沿放射方向飞出 56px 后淡出
 */
export default function LikeBurstButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(128);
  const [particles, setParticles] = useState<Particle[]>([]);
  const idRef = useRef(0);

  const burst = () => {
    const next = !liked;
    setLiked(next);
    setCount((c) => c + (next ? 1 : -1));
    if (!next) return;
    const batch: Particle[] = Array.from({ length: 8 }, (_, i) => ({
      id: ++idRef.current,
      angle: (i / 8) * Math.PI * 2,
      dist: 44 + Math.random() * 24,
      size: 5 + Math.random() * 5,
    }));
    setParticles(batch);
    window.setTimeout(() => setParticles([]), 700);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex items-center">
        <motion.button
          type="button"
          onClick={burst}
          aria-pressed={liked}
          whileTap={{ scale: 0.85 }}
          animate={{ scale: liked ? [1, 1.4, 1] : 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-2xl shadow-lg outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-rose-400 ${
            liked ? 'bg-rose-500 text-white shadow-rose-500/30' : 'bg-white text-rose-500 shadow-neutral-900/10 ring-1 ring-neutral-200'
          }`}
        >
          ♥
        </motion.button>
        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-rose-400"
              style={{ width: p.size, height: p.size }}
              initial={{ x: '-50%', y: '-50%', opacity: 1, scale: 1 }}
              animate={{
                x: `calc(-50% + ${Math.cos(p.angle) * p.dist}px)`,
                y: `calc(-50% + ${Math.sin(p.angle) * p.dist}px)`,
                opacity: 0,
                scale: 0.4,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            />
          ))}
        </AnimatePresence>
        <span className="ml-3 text-sm font-semibold text-neutral-700">{count}</span>
      </div>
      <p className="text-xs text-neutral-500">爱心放大 1.4 回弹 · 8 颗粒子 0.65s 飞散</p>
    </div>
  );
}
