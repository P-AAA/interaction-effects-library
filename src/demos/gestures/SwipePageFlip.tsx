import { useRef, useState } from 'react';

/**
 * 滑动翻页书：横向拖动页面跟随手指弯曲，超过 80px 松手翻页
 */
export default function SwipePageFlip() {
  const pages = ['第一页\n从前有一座山', '第二页\n山里有座庙', '第三页\n庙里有个老和尚', '第四页\n在讲故事'];
  const [page, setPage] = useState(0);
  const [dragX, setDragX] = useState(0);
  const start = useRef(0);
  const dragging = useRef(false);

  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    start.current = e.clientX;
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    setDragX(Math.max(-160, Math.min(160, e.clientX - start.current)));
  };
  const onUp = () => {
    dragging.current = false;
    if (dragX < -80 && page < pages.length - 1) setPage((p) => p + 1);
    else if (dragX > 80 && page > 0) setPage((p) => p - 1);
    setDragX(0);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        className="relative h-44 w-56 cursor-grab touch-none select-none overflow-hidden rounded-r-2xl rounded-l-md bg-amber-50 shadow-lg ring-1 ring-amber-200 active:cursor-grabbing"
        style={{
          transform: `perspective(700px) rotateY(${dragX * 0.12}deg)`,
          transition: dragging.current ? 'none' : 'transform 300ms cubic-bezier(.34,1.56,.64,1)',
        }}
      >
        <div className="absolute inset-y-0 left-0 w-2 bg-amber-200/70" />
        <div className="flex h-full flex-col items-center justify-center whitespace-pre-line px-6 text-center text-sm font-medium leading-8 text-amber-900">
          {pages[page]}
        </div>
        <div className="absolute bottom-2 right-3 text-[11px] text-amber-400">{page + 1} / {pages.length}</div>
      </div>
      <p className="text-xs text-neutral-500">左右滑动翻页 · 拖动超过 80px 松手翻页 · 300ms 回弹曲线</p>
    </div>
  );
}
