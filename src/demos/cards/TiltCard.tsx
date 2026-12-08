import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * 3D 倾斜卡片
 * 鼠标在卡片上移动时，卡片绕 X/Y 轴倾斜（最大 ±10°/±12°），
 * 一道高光跟随光标位置，移出后弹簧回正
 */
export default function TiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 200, damping: 20 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px);
    my.set(py);
    setGlow({ x: px * 100, y: py * 100 });
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
    setGlow({ x: 50, y: 50 });
  };

  return (
    <div className="flex h-full items-center justify-center" style={{ perspective: 800 }}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-44 w-64 overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-400 p-5 text-white shadow-2xl"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(180px circle at ' + glow.x + '% ' + glow.y + '%, rgba(255,255,255,.45), transparent 70%)' }}
        />
        <p className="text-xs tracking-widest opacity-80">PREMIUM CARD</p>
        <p className="mt-8 text-xl font-bold tracking-wider">5284 •••• •••• 0917</p>
        <p className="mt-6 flex justify-between text-xs">
          <span>持卡人 FENG</span>
          <span>12/28</span>
        </p>
      </motion.div>
    </div>
  );
}
