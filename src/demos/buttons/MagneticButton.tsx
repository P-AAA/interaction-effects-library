import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * 磁吸按钮
 * 光标靠近时按钮向光标吸附位移（最大 12px），离开后 spring 回弹原位
 */
export default function MagneticButton() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-12, Math.min(12, dx * 0.3)));
    y.set(Math.max(-12, Math.min(12, dy * 0.3)));
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0); }} className="p-10">
        <motion.button
          type="button"
          style={{ x: sx, y: sy }}
          whileTap={{ scale: 0.94 }}
          className="rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-neutral-900/25 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          靠近我试试
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">向光标吸附最大 12px · 离开后 spring 回弹</p>
    </div>
  );
}
