import { useState } from 'react';
import { Reorder } from 'framer-motion';

const INITIAL = [
  { id: 1, label: '设计规范', color: 'bg-rose-400' },
  { id: 2, label: '组件库', color: 'bg-amber-400' },
  { id: 3, label: '动效案例', color: 'bg-emerald-400' },
  { id: 4, label: '上线清单', color: 'bg-sky-400' },
];

/**
 * 拖拽排序卡片
 * 按住卡片上下拖动，被拖卡片放大 1.04 并浮起，其余卡片平滑让位，松手落位
 */
export default function DragSortCards() {
  const [items, setItems] = useState(INITIAL);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <Reorder.Group axis="y" values={items} onReorder={setItems} className="flex w-64 flex-col gap-2">
        {items.map((item, i) => (
          <Reorder.Item
            key={item.id}
            value={item}
            whileDrag={{ scale: 1.04, boxShadow: '0 12px 24px rgba(0,0,0,.15)' }}
            className="flex cursor-grab items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-sm active:cursor-grabbing"
          >
            <span className={'h-8 w-8 shrink-0 rounded-lg ' + item.color} />
            <span className="flex-1 text-sm font-medium">
              {i + 1}. {item.label}
            </span>
            <span className="text-sm text-neutral-300">⋮⋮</span>
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <p className="w-64 text-center text-xs leading-5 text-neutral-500">拖动卡片上下换位 · 当前顺序：{items.map((i) => i.label).join(' → ')}</p>
    </div>
  );
}
