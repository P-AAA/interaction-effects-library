import { useRef, useState } from 'react';

/**
 * 拖拽方向锁定：拖动 10px 后锁定主导方向，横向拖只走横向，纵向拖只走纵向
 */
export default function DragDirectionLock() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [lock, setLock] = useState<'x' | 'y' | 'free'>('free');
  const start = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const locked = useRef<'x' | 'y' | null>(null);

  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
    locked.current = null;
    setLock('free');
  };
  const onMove = (e: React.PointerEvent) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    if (!locked.current && Math.hypot(dx, dy) > 10) {
      locked.current = Math.abs(dx) > 2 * Math.abs(dy) ? 'x' : Math.abs(dy) > 2 * Math.abs(dx) ? 'y' : null;
      if (locked.current) setLock(locked.current);
    }
    const nx = locked.current === 'y' ? start.current.px : start.current.px + dx;
    const ny = locked.current === 'x' ? start.current.py : start.current.py + dy;
    setPos({ x: Math.max(-90, Math.min(90, nx)), y: Math.max(-56, Math.min(56, ny)) });
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={ref} className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none items-center justify-center rounded-2xl bg-violet-500 text-sm font-bold text-white shadow-lg transition-transform duration-100 active:cursor-grabbing"
          style={{ transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))` }}
        >
          拖我
        </div>
      </div>
      <p className="text-xs text-neutral-500">
        拖动超过 10px 锁定方向 · 当前锁定：{lock === 'x' ? '横向' : lock === 'y' ? '纵向' : '自由'}
      </p>
    </div>
  );
}
