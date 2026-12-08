import { useRef, useState } from 'react';

/**
 * 拖拽放大镜：拖动放大镜在图片上移动，镜内显示 2 倍放大的局部
 */
export default function DragZoomLens() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 140, y: 80 });
  const dragging = useRef(false);

  const move = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const r = boxRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos({
      x: Math.max(30, Math.min(r.width - 30, e.clientX - r.left)),
      y: Math.max(30, Math.min(r.height - 30, e.clientY - r.top)),
    });
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        ref={boxRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragging.current = true;
          move(e);
        }}
        onPointerMove={move}
        onPointerUp={() => {
          dragging.current = false;
        }}
        className="relative h-40 w-80 cursor-crosshair touch-none select-none overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-300 via-teal-200 to-sky-300 ring-1 ring-neutral-200"
      >
        <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent 0 14px, rgba(255,255,255,.5) 14px 16px), radial-gradient(circle at 70% 30%, #f59e0b 0 20px, transparent 21px)' }} />
        <span className="absolute left-3 top-2 text-[11px] font-bold text-teal-900/70">拖动放大镜查看细节</span>
        <div
          className="pointer-events-none absolute z-10 h-[60px] w-[60px] overflow-hidden rounded-full border-4 border-white shadow-xl"
          style={{ left: pos.x - 30, top: pos.y - 30 }}
        >
          <div
            className="absolute bg-gradient-to-br from-emerald-300 via-teal-200 to-sky-300"
            style={{
              width: 640,
              height: 320,
              left: -pos.x * 2 + 30,
              top: -pos.y * 2 + 30,
              backgroundImage: 'repeating-linear-gradient(45deg, transparent 0 28px, rgba(255,255,255,.5) 28px 32px), radial-gradient(circle at 70% 30%, #f59e0b 0 40px, transparent 41px)',
            }}
          />
        </div>
      </div>
      <p className="text-xs text-neutral-500">拖动放大镜 · 镜内 2 倍放大 · 跟随手指实时移动</p>
    </div>
  );
}
