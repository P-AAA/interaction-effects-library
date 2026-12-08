import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Ripple = { id: number; x: number; y: number };

/**
 * 波纹跟随按钮
 * 点击处生成涟漪：从点击点扩散到 240px，0.6s 内淡出
 */
export default function RippleFollowButton() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const btnRef = useRef<HTMLButtonElement>(null);
  const idRef = useRef(0);

  const spawn = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const id = ++idRef.current;
    const ripple = { id, x: e.clientX - rect.left, y: e.clientY - rect.top };
    setRipples((r) => [...r, ripple]);
    window.setTimeout(() => setRipples((r) => r.filter((p) => p.id !== id)), 650);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        ref={btnRef}
        type="button"
        onClick={spawn}
        className="relative overflow-hidden rounded-2xl bg-sky-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 outline-none focus-visible:ring-2 focus-visible:ring-sky-400 active:scale-[0.98]"
      >
        点击任意位置
        <AnimatePresence>
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              className="pointer-events-none absolute block rounded-full bg-white/50"
              style={{ left: r.x, top: r.y, width: 12, height: 12 }}
              initial={{ x: '-50%', y: '-50%', scale: 0, opacity: 0.8 }}
              animate={{ scale: 20, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          ))}
        </AnimatePresence>
      </button>
      <p className="text-xs text-neutral-500">涟漪从点击点扩散 240px · 0.6s 淡出</p>
    </div>
  );
}
