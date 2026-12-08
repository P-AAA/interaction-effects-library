import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拖拽吸附边缘：拖动悬浮球，松手弹簧吸附到最近的左右边缘
 */
export default function DragSnapEdge() {
  const ref = useRef<HTMLDivElement>(null);
  const [side, setSide] = useState<'left' | 'right'>('right');
  const [y, setY] = useState(60);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={ref} className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <div className="absolute inset-0 grid place-items-center text-[11px] text-neutral-400">拖动悬浮球 · 松手吸附到最近边缘</div>
        <motion.div
          drag
          dragConstraints={ref}
          dragMomentum={false}
          onDragEnd={(_e, info) => {
            const r = ref.current?.getBoundingClientRect();
            if (!r) return;
            const cx = info.point.x - r.left;
            setSide(cx < r.width / 2 ? 'left' : 'right');
            setY(Math.max(0, Math.min(132, info.point.y - r.top - 22)));
          }}
          animate={{ x: side === 'left' ? 8 : 268, y }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          whileDrag={{ scale: 1.15 }}
          className="absolute left-0 top-0 z-10 flex h-11 w-11 cursor-grab items-center justify-center rounded-full bg-indigo-500 text-white shadow-xl active:cursor-grabbing"
        >
          ✦
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">拖动悬浮球 · 松手吸附到{side === 'left' ? '左' : '右'}边缘 · spring(320, 24)</p>
    </div>
  );
}
