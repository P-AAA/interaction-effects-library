import { useRef, useState } from 'react';

/**
 * 拖拽分割面板：拖动中间分隔条调整左右面板比例，20%–80% 夹紧
 */
export default function DragSplitPane() {
  const [leftPct, setLeftPct] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromEvent = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setLeftPct(Math.min(80, Math.max(20, Math.round(((clientX - r.left) / r.width) * 100))));
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div ref={ref} className="flex h-40 w-full max-w-xs overflow-hidden rounded-2xl ring-1 ring-neutral-200">
        <div className="grid place-items-center bg-sky-100 text-sm font-semibold text-sky-700" style={{ width: `${leftPct}%` }}>
          左 {leftPct}%
        </div>
        <div
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => { if (dragging.current) fromEvent(e.clientX); }}
          onPointerUp={() => { dragging.current = false; }}
          className="w-2 shrink-0 cursor-col-resize touch-none bg-neutral-300 hover:bg-sky-400"
        />
        <div className="grid flex-1 place-items-center bg-amber-100 text-sm font-semibold text-amber-700">
          右 {100 - leftPct}%
        </div>
      </div>
      <p className="text-xs text-neutral-500">拖动分隔条调整比例 · 左右各不小于 20%</p>
    </div>
  );
}
