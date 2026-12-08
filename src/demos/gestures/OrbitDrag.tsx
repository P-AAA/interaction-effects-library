import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 轨道拖拽旋转：横向拖动旋转轨道，卫星球沿圆形轨道公转，1px 对应 0.6°
 */
export default function OrbitDrag() {
  const [angle, setAngle] = useState(30);
  const rad = (angle * Math.PI) / 180;
  const sx = 50 + 42 * Math.cos(rad);
  const sy = 50 + 42 * Math.sin(rad);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0}
        dragMomentum={false}
        onDrag={(_e, info) => setAngle((a) => (a + info.delta.x * 0.6 + 360) % 360)}
        className="relative h-44 w-44 cursor-grab rounded-full ring-2 ring-neutral-300 active:cursor-grabbing"
      >
        <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg" />
        <div
          className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500 shadow-md ring-2 ring-white"
          style={{ left: sx + '%', top: sy + '%' }}
        />
        <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-9 text-[11px] font-medium text-neutral-500">
          拖动旋转
        </span>
      </motion.div>
      <p className="text-xs text-neutral-500">轨道角度 {Math.round(angle)}° · 横向拖动 1px 转 0.6°</p>
    </div>
  );
}
