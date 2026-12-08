import { useRef, useState } from 'react';

/**
 * 拖拽橡皮筋回弹：拉出边界时按对数阻尼越拉越慢，松手 300ms 弹簧回弹
 */
export default function RubberBandDrag() {
  const [offset, setOffset] = useState(0);
  const [snapping, setSnapping] = useState(false);
  const start = useRef({ y: 0, off: 0 });
  const dragging = useRef(false);

  const rubber = (x: number, d: number) => {
    if (x <= 0) return x;
    return d * (1 - 1 / (0.55 * (x / d) + 1));
  };

  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    setSnapping(false);
    start.current = { y: e.clientY, off: offset };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const raw = start.current.off + (e.clientY - start.current.y);
    setOffset(raw > 0 ? rubber(raw, 96) : raw);
  };
  const onUp = () => {
    dragging.current = false;
    setSnapping(true);
    setOffset(0);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          className="absolute inset-x-0 top-0 flex h-24 cursor-grab touch-none flex-col items-center justify-center gap-1 bg-white shadow-md active:cursor-grabbing"
          style={{
            transform: `translateY(${offset}px)`,
            transition: snapping ? 'transform 300ms cubic-bezier(.34,1.56,.64,1)' : 'none',
          }}
        >
          <span className="text-sm font-bold text-neutral-800">下拉刷新卡片</span>
          <span className="text-[11px] text-neutral-400">越过边界后阻力递增 · 拉了 {Math.round(offset)}px</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 grid h-20 place-items-center text-[11px] text-neutral-400">下方内容区</div>
      </div>
      <p className="text-xs text-neutral-500">向下拉卡片 · 超出边界橡皮筋阻尼 · 松手 300ms 回弹</p>
    </div>
  );
}
