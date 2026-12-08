import { useRef, useState } from 'react';

const ITEMS = Array.from({ length: 16 }, (_, i) => i);
const CELL = 56;

/**
 * 拖拽框选：拖出矩形选框，框住的格子全部选中
 */
export default function DragMultiSelect() {
  const [selected, setSelected] = useState<number[]>([]);
  const [rect, setRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const start = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);

  const toLocal = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    return { x: e.clientX - (r?.left ?? 0), y: e.clientY - (r?.top ?? 0) };
  };
  const down = (e: React.PointerEvent) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = toLocal(e);
    setRect({ ...start.current, w: 0, h: 0 });
  };
  const move = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const p = toLocal(e);
    const x = Math.min(start.current.x, p.x);
    const y = Math.min(start.current.y, p.y);
    const w = Math.abs(p.x - start.current.x);
    const h = Math.abs(p.y - start.current.y);
    setRect({ x, y, w, h });
    setSelected(
      ITEMS.filter((i) => {
        const cx = (i % 4) * CELL + CELL / 2;
        const cy = Math.floor(i / 4) * CELL + CELL / 2;
        return cx >= x && cx <= x + w && cy >= y && cy <= y + h;
      }),
    );
  };
  const up = () => { dragging.current = false; setRect(null); };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        ref={ref}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        className="relative grid h-56 w-56 cursor-crosshair touch-none grid-cols-4 gap-0 rounded-2xl bg-white p-0 shadow-sm ring-1 ring-neutral-200"
      >
        {ITEMS.map((i) => (
          <div key={i} className="grid place-items-center">
            <div
              className={`grid h-12 w-12 place-items-center rounded-xl text-sm font-bold transition-colors ${
                selected.includes(i) ? 'bg-sky-500 text-white' : 'bg-neutral-100 text-neutral-500'
              }`}
            >
              {i + 1}
            </div>
          </div>
        ))}
        {rect && (
          <div
            className="pointer-events-none absolute rounded-md border-2 border-sky-500 bg-sky-500/15"
            style={{ left: rect.x, top: rect.y, width: rect.w, height: rect.h }}
          />
        )}
      </div>
      <p className="text-xs text-neutral-500">
        已选 {selected.length} 个{selected.length > 0 ? `：${selected.map((i) => i + 1).join('、')}` : ''} · 拖出矩形框选
      </p>
    </div>
  );
}
