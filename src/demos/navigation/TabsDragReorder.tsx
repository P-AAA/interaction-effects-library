import { useState } from 'react';
import { Reorder } from 'framer-motion';

const INITIAL = ['首页', '发现', '消息', '我的'];

/**
 * 标签拖拽排序
 * 按住标签横向拖动可重新排序，拖起的标签放大并带阴影，松手落位
 */
export default function TabsDragReorder() {
  const [items, setItems] = useState(INITIAL);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <Reorder.Group
        axis="x"
        values={items}
        onReorder={setItems}
        className="flex list-none gap-1 rounded-full bg-neutral-100 p-1"
      >
        {items.map((t) => (
          <Reorder.Item
            key={t}
            value={t}
            whileDrag={{ scale: 1.1, boxShadow: '0 8px 20px rgba(0,0,0,0.25)', zIndex: 10 }}
            className="cursor-grab rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-sm select-none active:cursor-grabbing"
          >
            {t}
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <p className="text-xs text-neutral-500">按住标签左右拖动排序：{items.join(' › ')}</p>
    </div>
  );
}
