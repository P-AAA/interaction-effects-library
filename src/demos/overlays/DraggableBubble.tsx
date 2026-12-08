import { useRef, useState, type PointerEvent } from 'react';

/**
 * 可拖拽气泡
 * 气泡悬浮在容器内，按住可自由拖动，拖动时放大到 1.1 倍并加深阴影；
 * 松手后若超出容器边缘，180ms 内弹回边界内；双击气泡回到中心
 */
export default function DraggableBubble() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, baseX: 0, baseY: 0 });

  const clamp = (x: number, y: number) => {
    const box = boxRef.current?.getBoundingClientRect();
    if (!box) return { x, y };
    const maxX = box.width / 2 - 28;
    const maxY = box.height / 2 - 28;
    return { x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)) };
  };

  const onDown = (e: PointerEvent<HTMLButtonElement>) => {
    dragRef.current = { startX: e.clientX, startY: e.clientY, baseX: pos.x, baseY: pos.y };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    setPos(
      clamp(dragRef.current.baseX + (e.clientX - dragRef.current.startX), dragRef.current.baseY + (e.clientY - dragRef.current.startY)),
    );
  };

  return (
    <div ref={boxRef} className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <p className="text-xs text-neutral-400">拖动气泡，双击回到中心</p>
      <button
        type="button"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => setDragging(false)}
        onDoubleClick={() => setPos({ x: 0, y: 0 })}
        style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${dragging ? 1.1 : 1})` }}
        className={`absolute left-1/2 top-1/2 z-10 -ml-7 -mt-7 flex h-14 w-14 cursor-grab touch-none items-center justify-center rounded-full bg-sky-500 text-xl text-white shadow-lg active:cursor-grabbing ${dragging ? 'shadow-2xl transition-shadow duration-150' : 'transition-all duration-[180ms] [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)]'}`}
      >
        💬
      </button>
    </div>
  );
}
