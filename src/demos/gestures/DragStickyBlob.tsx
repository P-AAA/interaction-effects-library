import { useRef, useState } from 'react';

/**
 * 拖拽粘性气泡：拖动气泡拉出粘性连接，超过 90px 断开回弹
 */
export default function DragStickyBlob() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [broken, setBroken] = useState(false);
  const start = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const dist = Math.hypot(pos.x, pos.y);
  const stretch = Math.max(0.4, 1 - dist / 220);

  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    setBroken(false);
    start.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const nx = e.clientX - start.current.x;
    const ny = e.clientY - start.current.y;
    setPos({ x: nx, y: ny });
    if (Math.hypot(nx, ny) > 90) setBroken(true);
  };
  const onUp = () => {
    dragging.current = false;
    setPos({ x: 0, y: 0 });
    setBroken(false);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400" />
        {!broken && dist > 4 && (
          <div
            className="absolute left-1/2 top-1/2 h-10 rounded-full bg-teal-400"
            style={{
              width: dist + 20,
              transform: `translate(-50%, -50%) rotate(${Math.atan2(pos.y, pos.x)}rad) scaleY(${stretch})`,
              transformOrigin: 'left center',
            }}
          />
        )}
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          className="absolute left-1/2 top-1/2 z-10 flex h-10 w-10 cursor-grab touch-none items-center justify-center rounded-full bg-teal-500 text-[10px] font-bold text-white shadow-lg active:cursor-grabbing"
          style={{
            transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
            transition: dragging.current ? 'none' : 'transform 300ms cubic-bezier(.34,1.56,.64,1)',
          }}
        >
          拖
        </div>
      </div>
      <p className="text-xs text-neutral-500">拖动气泡 · 拉伸 {Math.round(dist)}px · 超过 90px 断开回弹</p>
    </div>
  );
}
