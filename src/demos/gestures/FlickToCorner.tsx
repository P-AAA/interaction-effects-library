import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 甩动吸附角落：甩动小播放器，松手按速度投影到最近的角落，弹簧吸附过去
 */
export default function FlickToCorner() {
  const ref = useRef<HTMLDivElement>(null);
  const [corner, setCorner] = useState('右下');
  const corners = [
    { name: '左上', x: 0, y: 0 },
    { name: '右上', x: 264, y: 0 },
    { name: '左下', x: 0, y: 128 },
    { name: '右下', x: 264, y: 128 },
  ];
  const [pos, setPos] = useState({ x: 264, y: 128 });

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={ref} className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-neutral-700">
        <div className="absolute inset-0 grid place-items-center text-[11px] text-neutral-500">甩动播放器到任意角落</div>
        <motion.div
          drag
          dragConstraints={ref}
          dragMomentum={false}
          onDragEnd={(_e, info) => {
            const projX = info.point.x + info.velocity.x * 0.12;
            const projY = info.point.y + info.velocity.y * 0.12;
            const r = ref.current?.getBoundingClientRect();
            if (!r) return;
            const cx = projX - r.left - 28;
            const cy = projY - r.top - 20;
            let best = corners[0];
            let bestD = Infinity;
            corners.forEach((c) => {
              const d = Math.hypot(c.x - cx, c.y - cy);
              if (d < bestD) {
                bestD = d;
                best = c;
              }
            });
            setCorner(best.name);
            setPos({ x: best.x, y: best.y });
          }}
          animate={{ x: pos.x, y: pos.y }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          whileDrag={{ scale: 1.05 }}
          className="absolute left-0 top-0 z-10 flex h-10 w-14 cursor-grab items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg active:cursor-grabbing"
        >
          <span className="text-xs font-bold">▶ 播放</span>
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">甩动播放器 · 松手吸附到最近角落 · 当前：{corner}</p>
    </div>
  );
}
