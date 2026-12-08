import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const INITIAL = ['姓名', '邮箱', '手机号', '城市', '备注'];

/**
 * 拖拽排序表单
 * 拖动字段行的手柄上下换位，邻行让位滑开，松手落位
 */
export default function SortReorderForm() {
  const [fields, setFields] = useState(INITIAL);
  const dragIndex = useRef<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  function onDragStart(i: number) {
    dragIndex.current = i;
  }

  function onDragOver(e: React.DragEvent, i: number) {
    e.preventDefault();
    setOverIndex(i);
  }

  function onDrop(i: number) {
    const from = dragIndex.current;
    if (from === null || from === i) return;
    const next = [...fields];
    const [moved] = next.splice(from, 1);
    next.splice(i, 0, moved);
    setFields(next);
    dragIndex.current = null;
    setOverIndex(null);
  }

  function move(i: number, d: number) {
    const j = i + d;
    if (j < 0 || j >= fields.length) return;
    const next = [...fields];
    [next[i], next[j]] = [next[j], next[i]];
    setFields(next);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs space-y-1.5">
        {fields.map((f, i) => (
          <motion.div
            key={f}
            layout
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            draggable
            onDragStart={() => onDragStart(i)}
            onDragOver={(e) => onDragOver(e, i)}
            onDrop={() => onDrop(i)}
            onDragEnd={() => {
              dragIndex.current = null;
              setOverIndex(null);
            }}
            className={
              'flex cursor-grab items-center gap-2 rounded-xl border bg-white px-3 py-2.5 text-sm text-neutral-800 transition-all duration-150 active:cursor-grabbing ' +
              (overIndex === i && dragIndex.current !== null && dragIndex.current !== i
                ? 'border-sky-400 ring-2 ring-sky-200'
                : 'border-neutral-200 shadow-sm')
            }
          >
            <span className="text-neutral-400">⠿</span>
            <span className="flex-1">{f}</span>
            <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] text-neutral-400">第 {i + 1} 位</span>
            <span className="flex flex-col">
              <button
                type="button"
                aria-label={'上移 ' + f}
                onClick={() => move(i, -1)}
                disabled={i === 0}
                className="text-[10px] leading-none text-neutral-400 hover:text-neutral-700 disabled:opacity-20"
              >
                ▲
              </button>
              <button
                type="button"
                aria-label={'下移 ' + f}
                onClick={() => move(i, 1)}
                disabled={i === fields.length - 1}
                className="text-[10px] leading-none text-neutral-400 hover:text-neutral-700 disabled:opacity-20"
              >
                ▼
              </button>
            </span>
          </motion.div>
        ))}
      </div>
      <p className="text-xs text-neutral-500">拖手柄上下换位 · 邻行以 spring(stiffness:400, damping:30) 让位滑开</p>
    </div>
  );
}
