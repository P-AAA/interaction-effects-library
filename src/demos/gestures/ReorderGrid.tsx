import { useState } from 'react';
import { Reorder } from 'framer-motion';

const INITIAL = [
  { id: 1, label: 'A', bg: 'bg-sky-500' },
  { id: 2, label: 'B', bg: 'bg-rose-500' },
  { id: 3, label: 'C', bg: 'bg-amber-500' },
  { id: 4, label: 'D', bg: 'bg-emerald-500' },
  { id: 5, label: 'E', bg: 'bg-violet-500' },
  { id: 6, label: 'F', bg: 'bg-cyan-500' },
  { id: 7, label: 'G', bg: 'bg-orange-500' },
  { id: 8, label: 'H', bg: 'bg-teal-500' },
];

/**
 * 拖拽网格重排：拖动色块换位，其余色块弹簧让位，拖动块放大 1.12 置顶
 */
export default function ReorderGrid() {
  const [items, setItems] = useState(INITIAL);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <Reorder.Group
        axis="x"
        values={items}
        onReorder={setItems}
        className="flex w-64 flex-wrap gap-2"
      >
        {items.map((item) => (
          <Reorder.Item
            key={item.id}
            value={item}
            whileDrag={{ scale: 1.12, zIndex: 10 }}
            className={
              'flex h-14 w-14 cursor-grab items-center justify-center rounded-xl text-lg font-bold text-white shadow active:cursor-grabbing ' +
              item.bg
            }
          >
            {item.label}
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <p className="text-xs text-neutral-500">拖动色块换位 · 其余色块弹簧让位</p>
    </div>
  );
}
