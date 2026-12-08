import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const INITIAL = [
  { id: 1, label: '设计稿评审' },
  { id: 2, label: '原型图修改' },
  { id: 3, label: '需求文档' },
  { id: 4, label: '测试用例' },
  { id: 5, label: '上线检查' },
];
const ITEM_H = 52;

/**
 * 长按拖拽排序：按住 500ms 激活拖拽，行放大 1.04 后可上下换位
 */
export default function LongPressDragSort() {
  const [items, setItems] = useState(INITIAL);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [dy, setDy] = useState(0);
  const startY = useRef(0);
  const startIndex = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const moveItem = (from: number, to: number) => {
    setItems((prev) => {
      const next = [...prev];
      const [it] = next.splice(from, 1);
      next.splice(to, 0, it);
      return next;
    });
  };
  const onDown = (item: { id: number }, index: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    startY.current = e.clientY;
    startIndex.current = index;
    timer.current = setTimeout(() => setActiveId(item.id), 500);
  };
  const onMove = (item: { id: number }) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeId !== item.id) return;
    const d = e.clientY - startY.current;
    setDy(d);
    const target = Math.min(items.length - 1, Math.max(0, startIndex.current + Math.round(d / ITEM_H)));
    if (target !== startIndex.current) {
      moveItem(startIndex.current, target);
      startY.current += (target - startIndex.current) * ITEM_H;
      startIndex.current = target;
    }
  };
  const onUp = () => {
    clearTimer();
    setActiveId(null);
    setDy(0);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex w-full max-w-xs flex-col gap-2">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            layout
            animate={{
              y: activeId === item.id ? dy : 0,
              scale: activeId === item.id ? 1.04 : 1,
            }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            onPointerDown={onDown(item, i)}
            onPointerMove={onMove(item)}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className={`flex touch-none items-center rounded-xl px-4 py-3 text-sm font-medium shadow-sm ring-1 select-none ${
              activeId === item.id
                ? 'z-10 cursor-grabbing bg-sky-50 text-sky-800 shadow-lg ring-sky-300'
                : 'cursor-grab bg-white text-neutral-800 ring-neutral-200'
            }`}
          >
            <span className="mr-3 grid h-6 w-6 place-items-center rounded-full bg-neutral-900 text-xs text-white">
              {i + 1}
            </span>
            {item.label}
            <span className="ml-auto text-xs text-neutral-400">
              {activeId === item.id ? '拖动中' : '长按 500ms 激活'}
            </span>
          </motion.div>
        ))}
      </div>
      <p className="text-xs text-neutral-500">按住某行 500ms 后上下拖动换位 · 松手即锁定</p>
    </div>
  );
}
