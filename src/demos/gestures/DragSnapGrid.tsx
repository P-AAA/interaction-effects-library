import { useState } from 'react';
import { motion } from 'framer-motion';

const CELL = 64;

/**
 * 拖拽吸附网格：拖动色块，松手吸附到最近的网格格位
 */
export default function DragSnapGrid() {
  const [cell, setCell] = useState({ col: 1, row: 1 });
  const [dragging, setDragging] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        className="relative h-52 w-52 rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200"
        style={{
          backgroundImage:
            'linear-gradient(#e5e5e5 1px, transparent 1px), linear-gradient(90deg, #e5e5e5 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      >
        <motion.div
          drag
          dragConstraints={{
            left: -(cell.col * CELL),
            right: (3 - cell.col) * CELL,
            top: -(cell.row * CELL),
            bottom: (3 - cell.row) * CELL,
          }}
          dragElastic={0.2}
          dragMomentum={false}
          animate={{ x: cell.col * CELL, y: cell.row * CELL }}
          onDragStart={() => setDragging(true)}
          onDragEnd={(_e, info) => {
            setDragging(false);
            const col = Math.min(3, Math.max(0, Math.round((cell.col * CELL + info.offset.x) / CELL)));
            const row = Math.min(3, Math.max(0, Math.round((cell.row * CELL + info.offset.y) / CELL)));
            setCell({ col, row });
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          whileDrag={{ scale: 1.1 }}
          className="absolute left-0 top-0 grid h-12 w-12 cursor-grab place-items-center rounded-xl bg-sky-500 text-sm font-bold text-white shadow-lg active:cursor-grabbing"
        >
          拖
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">
        格位 ({cell.col}, {cell.row}) · {dragging ? '拖动中…' : '松手吸附到最近格位'}
      </p>
    </div>
  );
}
