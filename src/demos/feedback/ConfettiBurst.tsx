import { useState } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

type Particle = { id: number; x: number; y: number; rotate: number; color: string; size: number };

/**
 * 彩带爆发
 * 点击按钮，24 片彩带从中心向四周喷出、旋转下落并淡出
 */
export default function ConfettiBurst() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [burst, setBurst] = useState(0);

  const fire = () => {
    const next: Particle[] = Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 60 + Math.random() * 70;
      return {
        id: Date.now() + i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 30,
        rotate: Math.random() * 540 - 270,
        color: COLORS[i % COLORS.length],
        size: 6 + Math.random() * 6,
      };
    });
    setParticles(next);
    setBurst((b) => b + 1);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="relative flex h-32 w-48 items-center justify-center">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-sm"
            style={{ background: p.color, width: p.size, height: p.size * 0.6 }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x: p.x, y: p.y + 70, opacity: 0, rotate: p.rotate }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        ))}
        <button
          type="button"
          onClick={fire}
          className="relative rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          喷彩带
        </button>
      </div>
      <p className="text-xs text-neutral-500">已爆发 {burst} 次 · 24 片彩带，0.9 秒飞散淡出</p>
    </div>
  );
}
