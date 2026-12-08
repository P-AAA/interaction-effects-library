import { useState } from 'react';
import { Reorder } from 'framer-motion';

const INITIAL = [
  { id: 'a', label: '第一项 · 设计稿' },
  { id: 'b', label: '第二项 · 原型图' },
  { id: 'c', label: '第三项 · 需求文档' },
  { id: 'd', label: '第四项 · 测试用例' },
];

/**
 * 拖拽排序列表：拖动行上下换位，其余行弹簧让位，松手缩回 1.0
 */
export default function DragSortList() {
  const [items, setItems] = useState(INITIAL);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <Reorder.Group
        axis="y"
        values={items}
        onReorder={setItems}
        className="flex w-full max-w-xs flex-col gap-2"
      >
        {items.map((item, i) => (
          <Reorder.Item
            key={item.id}
            value={item}
            whileDrag={{ scale: 1.04, boxShadow: '0 12px 24px rgba(0,0,0,.18)' }}
            className="flex cursor-grab items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium text-neutral-800 shadow-sm ring-1 ring-neutral-200 active:cursor-grabbing"
          >
            <span className="text-neutral-400">⠿</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-xs text-white">
              {i + 1}
            </span>
            {item.label}
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <p className="text-xs text-neutral-500">拖动任意一行换位 · 松手后弹簧归位</p>
    </div>
  );
}
