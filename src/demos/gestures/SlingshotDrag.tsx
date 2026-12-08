import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拖拽弹弓发射：向后拉动小球，橡皮筋拉伸，松手按拉力弹簧发射，落地后回到原位
 */
export default function SlingshotDrag() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [flying, setFlying] = useState(false);
  const [shots, setShots] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={ref} className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400" />
        <svg className="absolute inset-0 h-full w-full">
          <line x1="50%" y1="50%" x2={`${50 + pos.x / 2.4}%`} y2={`${50 + pos.y / 1.76}%`} stroke="#0ea5e9" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
        <motion.div
          drag
          dragConstraints={ref}
          dragElastic={0.9}
          onDrag={(_e, info) => setPos({ x: info.offset.x, y: info.offset.y })}
          onDragEnd={(_e, info) => {
            const power = Math.hypot(info.offset.x, info.offset.y);
            if (power < 24) {
              setPos({ x: 0, y: 0 });
              return;
            }
            setFlying(true);
            setShots((s) => s + 1);
            setPos({ x: -info.offset.x * 1.6, y: -info.offset.y * 1.6 - 40 });
            window.setTimeout(() => {
              setFlying(false);
              setPos({ x: 0, y: 0 });
            }, 650);
          }}
          animate={flying ? { x: pos.x, y: pos.y } : { x: pos.x, y: pos.y }}
          transition={{ type: 'spring', stiffness: 180, damping: 12 }}
          whileDrag={{ scale: 1.2 }}
          className="absolute left-1/2 top-1/2 z-10 -ml-[22px] -mt-[22px] flex h-11 w-11 cursor-grab items-center justify-center rounded-full bg-rose-500 text-lg text-white shadow-lg active:cursor-grabbing"
        >
          ●
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">向后拉小球再松手发射 · 已发射 {shots} 次</p>
    </div>
  );
}
