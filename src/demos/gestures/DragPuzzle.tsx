import { useState } from 'react';
import { motion } from 'framer-motion';

const PIECES = [
  { id: 0, label: 'A', color: 'bg-sky-500', slot: { x: 0, y: 0 } },
  { id: 1, label: 'B', color: 'bg-rose-500', slot: { x: 96, y: 0 } },
  { id: 2, label: 'C', color: 'bg-amber-500', slot: { x: 0, y: 96 } },
  { id: 3, label: 'D', color: 'bg-emerald-500', slot: { x: 96, y: 96 } },
];
/** 初始位置（棋盘坐标，渲染时 +16 对齐虚线格） */
const START: Record<number, { x: number; y: number }> = {
  0: { x: 200, y: 0 },
  1: { x: 200, y: 96 },
  2: { x: 0, y: 192 },
  3: { x: 96, y: 192 },
};

/**
 * 拖拽拼图：把色块拖到对应虚线格，40px 内吸附锁定
 */
export default function DragPuzzle() {
  const [placed, setPlaced] = useState<number[]>([]);
  const [pos, setPos] = useState<Record<number, { x: number; y: number }>>(START);

  const onEnd = (p: (typeof PIECES)[number]) => (_e: unknown, info: { offset: { x: number; y: number } }) => {
    const nx = pos[p.id].x + info.offset.x;
    const ny = pos[p.id].y + info.offset.y;
    if (Math.hypot(nx - p.slot.x, ny - p.slot.y) < 40) {
      setPos((prev) => ({ ...prev, [p.id]: p.slot }));
      setPlaced((prev) => (prev.includes(p.id) ? prev : [...prev, p.id]));
    } else {
      setPos((prev) => ({ ...prev, [p.id]: { x: nx, y: ny } }));
    }
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="relative h-72 w-80 rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        {PIECES.map((p) => (
          <div
            key={p.id}
            className="absolute grid h-20 w-20 place-items-center rounded-lg border-2 border-dashed border-neutral-300 text-xs text-neutral-400"
            style={{ left: p.slot.x + 16, top: p.slot.y + 16 }}
          >
            {p.label}
          </div>
        ))}
        {PIECES.map((p) => (
          <motion.div
            key={p.id}
            drag={!placed.includes(p.id)}
            dragMomentum={false}
            animate={{ x: pos[p.id].x + 16, y: pos[p.id].y + 16 }}
            onDragEnd={onEnd(p)}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            whileDrag={{ scale: 1.1, zIndex: 10 }}
            className={`absolute grid h-20 w-20 cursor-grab place-items-center rounded-lg text-lg font-bold text-white shadow-lg active:cursor-grabbing ${p.color} ${
              placed.includes(p.id) ? 'opacity-90 ring-2 ring-white' : ''
            }`}
          >
            {p.label}
          </motion.div>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        已拼好 {placed.length} / 4 · 拖到对应虚线格 40px 内吸附锁定
      </p>
    </div>
  );
}
