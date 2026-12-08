import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const INITIAL = {
  todo: ['写需求文档', '画原型图', '评审设计稿'],
  done: ['搭建脚手架'],
};

/**
 * 拖拽跨列表移动：把任务拖到另一列，松手时按指针位置归属
 */
export default function DragBetweenLists() {
  const [lists, setLists] = useState(INITIAL);
  const todoRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const move = (from: 'todo' | 'done', label: string) => (_e: unknown, info: { point: { x: number; y: number } }) => {
    const target = [todoRef, doneRef].find((r) => {
      const rect = r.current?.getBoundingClientRect();
      return rect && info.point.x >= rect.left && info.point.x <= rect.right && info.point.y >= rect.top && info.point.y <= rect.bottom;
    });
    const to = target === todoRef ? 'todo' : target === doneRef ? 'done' : null;
    if (!to || to === from) return;
    setLists((prev) => ({
      todo: to === 'todo' ? [...prev.todo, label] : prev.todo.filter((t) => t !== label),
      done: to === 'done' ? [...prev.done, label] : prev.done.filter((t) => t !== label),
    }));
  };

  const col = (key: 'todo' | 'done', title: string, ref: React.Ref<HTMLDivElement>) => (
    <div ref={ref} className="w-36 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-neutral-200">
      <p className="px-2 py-1 text-xs font-semibold text-neutral-500">{title} · {lists[key].length}</p>
      {lists[key].map((label) => (
        <motion.div
          key={label}
          drag
          dragSnapToOrigin
          dragElastic={0.15}
          onDragEnd={move(key, label)}
          whileDrag={{ scale: 1.06, zIndex: 20, boxShadow: '0 12px 24px rgba(0,0,0,.18)' }}
          className="mb-1.5 cursor-grab rounded-lg bg-neutral-100 px-3 py-2 text-xs font-medium text-neutral-700 active:cursor-grabbing"
        >
          {label}
        </motion.div>
      ))}
      {lists[key].length === 0 && <p className="px-2 py-2 text-center text-[11px] text-neutral-300">拖任务到这里</p>}
    </div>
  );

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex items-start gap-3">
        {col('todo', '待办', todoRef)}
        {col('done', '已完成', doneRef)}
      </div>
      <p className="text-xs text-neutral-500">拖动任务卡片到另一列松手 · 未跨列则弹回原位</p>
    </div>
  );
}
