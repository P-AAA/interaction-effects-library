import { useState } from 'react';
import { motion } from 'framer-motion';

const ANCHORS = [
  { x: 24, y: 24, label: '左上' },
  { x: 224, y: 24, label: '右上' },
  { x: 24, y: 124, label: '左下' },
  { x: 224, y: 124, label: '右下' },
];

/**
 * 拖拽磁吸吸附：拖动圆点靠近锚点 60px 内，松手弹簧吸附
 */
export default function DragMagneticSnap() {
  const [pos, setPos] = useState({ x: 124, y: 74 });
  const [snapped, setSnapped] = useState<string | null>(null);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="relative h-44 w-72 rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200">
        {ANCHORS.map((a) => (
          <div key={a.label} className="absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: a.x, top: a.y }}>
            <span className={`block h-4 w-4 rounded-full border-2 ${snapped === a.label ? 'border-sky-500 bg-sky-200' : 'border-neutral-300 bg-neutral-100'}`} />
          </div>
        ))}
        <motion.div
          drag
          dragConstraints={{
            left: -pos.x,
            right: 248 - pos.x,
            top: -pos.y,
            bottom: 136 - pos.y,
          }}
          dragElastic={0.15}
          dragMomentum={false}
          animate={{ x: pos.x, y: pos.y }}
          onDragEnd={(_e, info) => {
            const nx = pos.x + info.offset.x;
            const ny = pos.y + info.offset.y;
            const near = ANCHORS.find((a) => Math.hypot(nx + 20 - a.x, ny + 20 - a.y) < 60);
            if (near) {
              setPos({ x: near.x - 20, y: near.y - 20 });
              setSnapped(near.label);
            } else {
              setPos({ x: nx, y: ny });
              setSnapped(null);
            }
          }}
          transition={{ type: 'spring', stiffness: 450, damping: 26 }}
          whileDrag={{ scale: 1.15 }}
          className="absolute left-0 top-0 grid h-10 w-10 cursor-grab place-items-center rounded-full bg-sky-500 text-xs font-bold text-white shadow-lg active:cursor-grabbing"
        >
          磁
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">
        {snapped ? `已吸附到「${snapped}」锚点` : '拖动圆点靠近锚点 60px 内松手吸附'}
      </p>
    </div>
  );
}
